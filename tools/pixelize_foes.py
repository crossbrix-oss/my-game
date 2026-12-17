"""Enemy sheets (2 frames: idle, attack) + backgrounds -> game assets.
usage: python3 tools/pixelize_foes.py <out_dir>
Enemy pixel density matches the hero sheet (human height = 174px)."""
import sys, numpy as np
from pathlib import Path
from collections import deque
from PIL import Image, ImageFilter
root=Path(__file__).resolve().parents[1]/'art'
OUT=Path(sys.argv[1]); OUT.mkdir(parents=True,exist_ok=True)
HUMAN=174
# key: (raw file, height relative to a human, flip frame1, flip frame2)
FOES={'fox':('fox_b',.62,1,0),'kappa':('kappa_a',.72,1,1),'weasel':('weasel_a',.58,1,1),'oni':('oni_b',1.25,1,1),
 'umbrella':('umbrella_a',1.15,0,0),'chochin':('chochin_b',.62,0,0),'ittan':('ittan_a',.95,1,1),'spider':('spider_a',1.15,0,0)}
BGS={'alley':'alley_a','shrine':'shrine_b','plaza':'plaza_a'}

def label(mask):
    sm=mask[::2,::2]; H,W=sm.shape; lab=np.zeros((H,W),int); n=0
    for y0,x0 in zip(*np.where(sm)):
        if lab[y0,x0]: continue
        n+=1; lab[y0,x0]=n; dq=deque([(y0,x0)])
        while dq:
            y,x=dq.popleft()
            for yy in (y-1,y,y+1):
                for xx in (x-1,x,x+1):
                    if 0<=yy<H and 0<=xx<W and sm[yy,xx] and not lab[yy,xx]: lab[yy,xx]=n; dq.append((yy,xx))
    return np.repeat(np.repeat(lab,2,0),2,1)[:mask.shape[0],:mask.shape[1]]*mask,n

def frames(path):
    a=np.array(Image.open(path).convert('RGB')).astype(float); r,g,b=a[...,0],a[...,1],a[...,2]
    m=~((r**2+(255-g)**2+b**2)<110**2)
    e=m.copy(); e[1:]&=m[:-1]; e[:-1]&=m[1:]; e[:,1:]&=m[:,:-1]; e[:,:-1]&=m[:,1:]; m=e
    lab,k=label(m); comps=[]
    for i in range(1,k+1):
        ys,xs=np.where(lab==i)
        if len(xs)<30: continue
        if ys.max()-ys.min()<10 and xs.max()-xs.min()>60: continue   # stray ground line
        comps.append(dict(i=i,area=len(xs),bb=[xs.min(),xs.max(),ys.min(),ys.max()]))
    bodies=sorted(comps,key=lambda c:-c['area'])[:2]; bodies.sort(key=lambda c:c['bb'][0])
    groups=[[c['i']] for c in bodies]; gb=[list(c['bb']) for c in bodies]
    for c in sorted(comps,key=lambda c:-c['area']):
        if any(c is b_ for b_ in bodies): continue
        cb=c['bb']; d=[max(0,g_[0]-cb[1],cb[0]-g_[1])+0.3*max(0,g_[2]-cb[3],cb[2]-g_[3]) for g_ in gb]
        j=int(np.argmin(d)); groups[j].append(c['i']); g_=gb[j]; gb[j]=[min(g_[0],cb[0]),max(g_[1],cb[1]),min(g_[2],cb[2]),max(g_[3],cb[3])]
    out=[]
    for grp,bb in zip(groups,gb):
        sub=np.isin(lab,grp)&m; x0,x1,y0,y1=bb
        rgb=a[y0:y1+1,x0:x1+1].copy(); al=sub[y0:y1+1,x0:x1+1].astype(float)
        R,G,B=rgb[...,0],rgb[...,1],rgb[...,2]; rgb=np.dstack([R,np.minimum(G,np.maximum(R,B)+18),B])   # green despill
        out.append((rgb,al))
    return out

def shrink(rgb,al,s):
    h,w=al.shape; W,H=max(1,round(w*s)),max(1,round(h*s))
    f=lambda arr:np.array(Image.fromarray(arr.astype(np.float32),'F').resize((W,H),Image.Resampling.BOX))
    A=f(al); C=np.dstack([f(rgb[...,c]*al) for c in range(3)])/np.maximum(A,1e-6)[...,None]
    im=Image.fromarray(np.clip(C,0,255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(radius=1.2,percent=80,threshold=2))
    C=np.array(im).astype(float); C=255*(C/255)**0.88; L=C.mean(2,keepdims=True); C=np.clip(L+(C-L)*1.15,0,255)
    return C,A>0.45

def outline(arr):
    al=arr[...,3]>0; o=np.zeros_like(al); o[1:]|=al[:-1]; o[:-1]|=al[1:]; o[:,1:]|=al[:,:-1]; o[:,:-1]|=al[:,1:]
    arr[o&~al]=(40,22,18,255); return arr

for key,(raw,rel,f1,f2) in FOES.items():
    fr=frames(root/'sprites/foes/raw'/f'{raw}.png')
    s=HUMAN*rel/(fr[0][1].shape[0])           # frame 1 height -> target height
    sm=[shrink(rgb,al,s) for rgb,al in fr]
    W=max(c.shape[1] for c,_ in sm)+6; H=max(c.shape[0] for c,_ in sm)+4
    cells=[]
    allpix=np.concatenate([c[a] for c,a in sm]).astype(np.uint8)
    pal=Image.fromarray(allpix.reshape(1,-1,3)).quantize(colors=63,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE)
    for (c,a),fl in zip(sm,(f1,f2)):
        q=np.array(Image.fromarray(c.astype(np.uint8)).quantize(palette=pal,dither=Image.Dither.NONE).convert('RGB'))
        arr=np.zeros((H,W,4),np.uint8); h,w=a.shape; ox=(W-w)//2; oy=H-2-h
        arr[oy:oy+h,ox:ox+w,:3]=q; arr[oy:oy+h,ox:ox+w,3]=np.where(a,255,0); arr[arr[...,3]==0]=0
        arr=outline(arr)
        if fl: arr=arr[:,::-1]
        cells.append(arr)
    strip=np.concatenate(cells,1); Image.fromarray(strip).save(OUT/f'foe_{key}.png'); print(key,W,H)

for key,raw in BGS.items():
    im=Image.open(root/'bg/raw'/f'{raw}.png').convert('RGB').resize((480,270),Image.Resampling.BOX).filter(ImageFilter.UnsharpMask(radius=1,percent=60,threshold=2))
    im.quantize(colors=96,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB').save(OUT/f'bg_{key}.png'); print('bg',key)
