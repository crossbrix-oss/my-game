from PIL import Image,ImageDraw
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[1]/'art/sprites/doyun'
src=np.array(Image.open(root/'raw/actions.png').convert('RGB')).astype(int)
colors='19181c 292629 383332 49413e 5d5049 706055 908074 b3a697 eaddcb fff3dc 936451 c88f72 e4b893 f9d6ae 621525 a32336 e04649 b18b51 eac782 3ff0e0 ff3fa0'.split()
pal=np.array([list(bytes.fromhex(c)) for c in colors])
N=Image.Resampling.NEAREST
def pose(i,w,h,x):
 a=src[round([0,145,282][i//3]*1672/768):round([145,282,433][i//3]*1672/768),i%3*557:(i%3+1)*557]
 r,g,b=a.transpose(2,0,1)
 mask=(g<np.maximum(r,b)+28)|(b>130)
 y,u=np.where(mask)
 box=np.dstack([a,255*mask])[y.min():y.max()+1,u.min():u.max()+1]
 print(i,box.shape)
 im=Image.fromarray(box.astype('uint8')).resize((w,h),N)
 rgb=np.array(im)[:,:,:3].astype(int)
 rgb=np.minimum(255,rgb+10)
 idx=((rgb[:,:,None]-pal)**2).sum(3).argmin(2)
 out=Image.fromarray(pal[idx].astype('uint8'))
 out.putalpha(im.getchannel('A'))
 out.paste((0,0,0,0),mask=Image.fromarray(np.where(np.array(im)[:,:,3],0,255).astype('uint8')))
 f=Image.new('RGBA',(64,64))
 f.paste(out,(x,60-h))
 return f
def move(f,x,y,cut=36):
 t=f.copy()
 for j in range(cut):
  t.paste((0,0,0,0),(0,j,64,j+1))
 for j in range(cut):
  s=max(0,min(1,(cut-j)/12))
  t.paste(f.crop((0,j-round(y*s),64,j-round(y*s)+1)),(round(x*s),j))
 return t
idle=pose(5,28,56,11)
prep=pose(1,38,46,9)
draw=pose(2,44,46,9)
strike=pose(3,63,45,0)
end=pose(4,63,43,0)
guard=pose(6,41,54,10)
block=pose(7,44,59,10)
hurt=pose(8,31,53,11)
def line(f,points,c):
 ImageDraw.Draw(f).line(points,'#'+colors[c])
for p in [[(46,10),(49,12)],[(48,7),(52,6)],[(43,5),(42,2)]]:line(block,p,20)
for p in [[(46,8),(51,8)],[(45,6),(47,2)]]:line(block,p,19)
sheath=move(idle,3,3,44)
line(sheath,[(36,32),(45,28),(51,24)],7)
line(sheath,[(41,30),(46,28),(51,24)],8)
rows=dict(idle=[idle,move(idle,0,1),move(idle,1,1),move(idle,1,0)],slash=[prep,draw,strike,end,sheath,idle],parry=[guard,block,move(guard,4,2,45),idle],hit=[hurt,move(idle,-4,4,44),idle])
sheet=Image.new('RGBA',(384,256))
def enlarge(im):
 bg=Image.new('RGB',im.size,'#111')
 bg.paste(im,mask=im)
 return bg.resize((im.width*6,im.height*6),N)
for j,(name,frames) in enumerate(rows.items()):
 strip=Image.new('RGBA',(64*len(frames),64))
 for k,f in enumerate(frames):
  print(name,k,f.getbbox())
  strip.paste(f,(64*k,0))
 strip.save(root/f'doyun_{name}.png')
 sheet.paste(strip,(0,j*64))
 gif=list(map(enlarge,frames))
 gif[0].save(root/f'preview_{name}.gif',save_all=True,append_images=gif[1:],duration=100,loop=0,disposal=2)
sheet.save(root/'doyun_sheet.png')
preview=enlarge(sheet)
d=ImageDraw.Draw(preview)
for i in range(7):
 d.line((384*i,0,384*i,1536),'#343434')
 d.line((0,384*i,2304,384*i),'#343434')
preview.save(root/'preview_x6.png')
assert len(sheet.getcolors())<=32
assert set(sheet.getchannel('A').getdata())=={0,255}
print(len(sheet.getcolors()))
for j,(name,frames) in enumerate(rows.items()):
 n=len(frames)
 im=Image.open(root/f'doyun_{name}.png')
 assert im.size==(64*n,64)
 assert all(im.crop((64*k,0,64*k+64,64)).getbbox()[3]==60 for k in range(n))
 if n<6: assert not sheet.crop((64*n,j*64,384,j*64+64)).getbbox()
 g=Image.open(root/f'preview_{name}.gif')
 assert (g.size,g.n_frames,g.info['duration'],g.info['loop'])==((384,384),n,100,0)
