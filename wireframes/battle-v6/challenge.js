let answer=null
function reaction(target){
 return new Promise(resolve=>{
 let code=pick(C.keys),p=center(bodyOf(target)),el=document.createElement('kbd')
 el.id='reaction';el.textContent=code.slice(-1)
 $('effects').append(el);place(el,{x:p.x,y:p.y-C.caption})
 let end=performance.now()+C.deadline
 let timer=setTimeout(()=>answer(null),C.deadline)
 tone(C.tones.tick)
 answer=input=>{
 clearTimeout(timer);answer=null;el.remove()
 let ok=input===code&&performance.now()<=end
 tone(ok?C.tones.bell:C.tones.hit);resolve(ok)
 }
 })
}
function gamble(){
 return C.zones.map(([lo,hi,a,b])=>{let x=randomBetween(lo,hi);return [x,x+randomBetween(a,b)]})
}
function zoneGrade(u,z){
 return z.findLastIndex(([a,b])=>u>=a&&u<=b)
}
function opposition(id){
 let targets=id==null?[]:A[id][6]==='적 전체'?enemies().map(e=>e+2):
 attacks(id)&&![16,26].includes(id)?[spot[1]]:[]
 let guards=C.defend?targets.filter(i=>s.breaks[i-2]<C.maxBreak&&Math.random()<C.chance):[]
 let meter=id!=null&&['━','≡'].includes(A[id][5])
 let active=false
 function update(t){
 let next=meter?t>=C.meterGuardStart&&t<C.meterGuardEnd:t>=C.guardStart&&t<C.guardEnd
 if(active===next)return
 active=next
 for(let i of guards){
 motion[i]=next?{p:poses.block}:null
 bodyOf(i).classList.toggle('defending',next)
 }
 }
 return {update,blocked:()=>active&&guards.length>0}
}
