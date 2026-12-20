const limps=i=>i<2?s.wounds[i][2]>s.turn:broken(i-2,2)
const thaw=()=>s.frozen||Promise.resolve()
function breakEffect(i,z){
 let p=locationOf(i,z)
 if(i<2)p.x-=C.boxes[z][0]*2
 tone(C.tones.steel)
 s.frozen=new Promise(resolve=>requestAnimationFrame(async()=>{
 let paused=document.getAnimations().filter(a=>a.playState==='running')
 for(let a of paused)a.pause()
 for(let k=0;k<C.sparks;k++){
 let r='rotate('+k*C.fxStyle.turn/C.sparks+'deg)'
 fx('spark chip',p,[{transform:r},{transform:r+' translateX('+C.sparkRange+'px) scaleX(0)',opacity:0}],C.chipTime)
 }
 fx('shatter',p,[{scale:.6},{scale:1.2,offset:C.fxStyle.zoomPeak},{translate:'-50% -'+C.breakRise+'px',opacity:0}],C.shatter).textContent=C.parts[z]+(i<2?' 다침!':' 파괴!')
 await wait(C.breakStop)
 for(let a of paused)if(a.playState==='paused')a.play()
 s.frozen=null;resolve()
 }))
}
