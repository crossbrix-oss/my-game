"""Nano Banana sprite sheets -> real pixel-art frames.
usage: python3 tools/pixelize_nb.py <cell> <body_height>
"""
import sys, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
CELL=int(sys.argv[1]); BODY=int(sys.argv[2]); GROUND=CELL-4
NCOL=int(sys.argv[3]) if len(sys.argv)>3 else 31
SHARP=float(sys.argv[4]) if len(sys.argv)>4 else 0
root=Path(__file__).resolve().parents[1]/'art/sprites/doyun_warm'
out=root/(f'px{CELL}' if len(sys.argv)<4 else f'px{CELL}_c{NCOL}'); out.mkdir(exist_ok=True)
PICK={'idle':('idle_a',4),'slash':('slash_b',5),'parry':('parry_a',4),'hit':('hit_b',3)}

def load(name):
    a=np.array(Image.open(root/'raw'/f'{name}.png').convert('RGB')).astype(int)
    r,g,b=a[...,0],a[...,1],a[...,2]
    bg=(r**2+(255-g)**2+b**2)<110**2
    m=~bg
    # remove frame borders / divider lines: long thin straight runs
    H,W=m.shape
    col=m.sum(0); m[:,col>0.97*H]=False
    row=m.sum(1); m[row>0.97*W,:]=False
    # thin frame-border lines: a long run with almost nothing 4px to each side
    dark=(r+g+b)<200
    col=(m&dark).sum(0); side=np.minimum(np.roll(col,4),np.roll(col,-4))
    for c in np.where((col>0.3*H)&(side<0.35*col))[0]: m[:,max(0,c-2):c+3]&=~dark[:,max(0,c-2):c+3]
    row=(m&dark).sum(1); side=np.minimum(np.roll(row,4),np.roll(row,-4))
    for y in np.where((row>0.3*W)&(side<0.35*row))[0]: m[max(0,y-2):y+3]&=~dark[max(0,y-2):y+3]
    # erode 1px to drop magenta fringe
    e=m.copy(); e[1:]&=m[:-1]; e[:-1]&=m[1:]; e[:,1:]&=m[:,:-1]; e[:,:-1]&=m[:,1:]
    # thin outline boxes (hit_a style) : drop components that are 1-3px wide lines handled by col/row test mostly
    fx=((g>190)&(b>190)&(r<140))|((r>200)&(b>120)&(g<120)&~bg)   # neon effects
    return a,e,fx

def label(mask):
    from collections import deque
    sm=mask[::2,::2]; H,W=sm.shape; lab=np.zeros((H,W),int); n=0
    for y0,x0 in zip(*np.where(sm)):
        if lab[y0,x0]: continue
        n+=1; lab[y0,x0]=n; dq=deque([(y0,x0)])
        while dq:
            y,x=dq.popleft()
            for yy in range(y-1,y+2):
                for xx in range(x-1,x+2):
                    if 0<=yy<H and 0<=xx<W and sm[yy,xx] and not lab[yy,xx]:
                        lab[yy,xx]=n; dq.append((yy,xx))
    full=np.repeat(np.repeat(lab,2,0),2,1)[:mask.shape[0],:mask.shape[1]]
    return full*mask,n

def frames(name,n):
    a,m,fx=load(name)
    lab,k=label(m&~fx)
    flab,fk=label(m&fx); flab=np.where(flab>0,flab+k,0); lab=lab+flab
    comps=[]
    for i in range(1,k+fk+1):
        ys,xs=np.where(lab==i)
        if len(xs)<12: continue
        if ys.max()-ys.min()<10 and xs.max()-xs.min()>60: lab[lab==i]=0; continue
        comps.append(dict(i=i,area=len(xs),cx=xs.mean(),body=i<=k))
    bodies=sorted([c for c in comps if c['body']],key=lambda c:-c['area'])[:n]
    bodies.sort(key=lambda c:c['cx'])
    groups=[[b['i']] for b in bodies]
    bid={b['i']:j for j,b in enumerate(bodies)}
    def touch(i):
        mm=lab==i; d=mm.copy()
        for _ in range(4):
            e=d.copy(); e[1:]|=d[:-1]; e[:-1]|=d[1:]; e[:,1:]|=d[:,:-1]; e[:,:-1]|=d[:,1:]; d=e
        cnt=np.zeros(len(bodies))
        for bi,j in bid.items(): cnt[j]=(d&(lab==bi)).sum()
        return int(cnt.argmax()) if cnt.max()>0 else None
    box={}
    for i in range(1,k+fk+1): pass
    def bbox(i):
        ys,xs=np.where(lab==i); return [xs.min(),xs.max(),ys.min(),ys.max()]
    gb=[bbox(b['i']) for b in bodies]
    for c in sorted(comps,key=lambda c:-c['area']):
        if c['i'] in bid: continue
        j=touch(c['i']) if c['area']>200 else None
        cb=bbox(c['i'])
        if j is None:
            d=[max(0,g[0]-cb[1],cb[0]-g[1])+0.3*max(0,g[2]-cb[3],cb[2]-g[3]) for g in gb]
            j=int(np.argmin(d))
        groups[j].append(c['i'])
        g=gb[j]; gb[j]=[min(g[0],cb[0]),max(g[1],cb[1]),min(g[2],cb[2]),max(g[3],cb[3])]
    res=[]
    for g in groups:
        sub=np.isin(lab,g)&m
        ys,xs=np.where(sub&~fx)
        res.append((sub,ys.max(),xs,ys))
    return a,fx,res,None

def scale_of(res):
    sub,bot,xs,ys=res[-1]          # last frame is upright stance
    return BODY/(ys.max()-ys.min()+1)

rows={}
allpix=[]
for act,(name,n) in PICK.items():
    a,fx,res,b=frames(name,n)
    s=scale_of(res)
    fr=[]
    for sub,bot,xs,ys in res:
        h=ys.max()
        feet=xs[ys>h-(ys.max()-ys.min())*0.08].mean()
        Hs,Ws=a.shape[0],a.shape[1]
        # map raw -> cell coords: feet center -> CELL*0.42, ground -> GROUND
        ox=CELL*0.36-feet*s; oy=GROUND-h*s
        # crop region of raw that lands in the cell
        x0=int(np.floor(-ox/s)); y0=int(np.floor(-oy/s)); x1=int(np.ceil((CELL-ox)/s)); y1=int(np.ceil((CELL-oy)/s))
        pad=lambda v,lo,hi:(max(lo,v))
        canvas=np.zeros((y1-y0,x1-x0,4))
        sx0,sy0=max(0,x0),max(0,y0); sx1,sy1=min(Ws,x1),min(Hs,y1)
        canvas[sy0-y0:sy1-y0,sx0-x0:sx1-x0,:3]=a[sy0:sy1,sx0:sx1]
        canvas[sy0-y0:sy1-y0,sx0-x0:sx1-x0,3]=sub[sy0:sy1,sx0:sx1]
        rgbm=canvas[...,:3]*canvas[...,3:4]
        def box(arr):
            im=[Image.fromarray(arr[...,c].astype(np.float32),'F').resize((CELL,CELL),Image.Resampling.BOX) for c in range(arr.shape[2])]
            return np.dstack([np.array(i) for i in im])
        A=box(canvas[...,3:4])[...,0]; C=box(rgbm)
        rgb=C/np.maximum(A,1e-6)[...,None]
        alpha=A>0.45
        r_,g_,b_=rgb[...,0],rgb[...,1],rgb[...,2]
        rgb=np.dstack([r_,np.minimum(g_,np.maximum(r_,b_)+18),b_])
        if SHARP:
            from PIL import ImageFilter
            im_=Image.fromarray(np.clip(rgb,0,255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(radius=1.2,percent=int(SHARP*100),threshold=2))
            rgb=np.array(im_).astype(float)
        rgb=255*(np.clip(rgb,0,255)/255)**0.85
        lum=rgb.mean(2,keepdims=True); rgb=np.clip(lum+(rgb-lum)*1.2,0,255)
        fr.append((np.clip(rgb,0,255).astype(np.uint8),alpha))
        allpix.append(rgb[alpha])
    rows[act]=fr

# one shared palette for the whole character
pix=np.concatenate(allpix).astype(np.uint8)
sample=Image.fromarray(pix.reshape(1,-1,3))
palimg=sample.quantize(colors=NCOL,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE)
def q(rgb,alpha):
    im=Image.fromarray(rgb).quantize(palette=palimg,dither=Image.Dither.NONE).convert('RGBA')
    arr=np.array(im); arr[...,3]=np.where(alpha,255,0); arr[~alpha]=0
    # 1px dark warm-brown outline outside the silhouette (bold line)
    o=np.zeros_like(alpha); o[1:]|=alpha[:-1]; o[:-1]|=alpha[1:]; o[:,1:]|=alpha[:,:-1]; o[:,:-1]|=alpha[:,1:]
    rim=o&~alpha; arr[rim]=(40,22,18,255)
    return Image.fromarray(arr)

def enlarge(im,k=6):
    bg=Image.new('RGBA',im.size,(17,17,17,255)); bg.alpha_composite(im)
    return bg.convert('RGB').resize((im.width*k,im.height*k),Image.Resampling.NEAREST)
maxn=max(len(v) for v in rows.values())
sheet=Image.new('RGBA',(CELL*maxn,CELL*len(rows)))
for j,(act,fr) in enumerate(rows.items()):
    imgs=[q(*f) for f in fr]
    strip=Image.new('RGBA',(CELL*len(imgs),CELL))
    for k,im in enumerate(imgs): strip.paste(im,(CELL*k,0))
    strip.save(out/f'doyun_{act}.png'); sheet.paste(strip,(0,CELL*j))
    K=max(2,384//CELL)
    g=[enlarge(im,K) for im in imgs]
    g[0].save(out/f'preview_{act}.gif',save_all=True,append_images=g[1:],duration=110,loop=0,disposal=2)
sheet.save(out/'doyun_sheet.png')
K=max(2,384//CELL); pv=enlarge(sheet,K); d=ImageDraw.Draw(pv)
for i in range(maxn+1): d.line((CELL*K*i,0,CELL*K*i,pv.height),'#343434')
for i in range(len(rows)+1): d.line((0,CELL*K*i,pv.width,CELL*K*i),'#343434')
pv.save(out/'preview_sheet.png')
print('colors',len(sheet.getcolors(4096)),'size',sheet.size)
