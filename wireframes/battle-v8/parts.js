function partState(){
 return {parts:[[0,0,0],[0,0,0]],stun:[],wounds:[[0,0,0],[0,0,0]]}
}
const capOf=(e,z)=>Math.round((e?C.second:C.enemy)*C.limits[z]*C.scalePart*100)/100
const broken=(e,z)=>z<C.limits.length&&s.parts[e][z]>=capOf(e,z)
const partCaps=()=>s.parts.map((row,e)=>row.map((_,z)=>capOf(e,z)))
function resizeParts(old){
 s.parts.forEach((row,e)=>row.forEach((v,z)=>row[z]=v/old[e][z]*capOf(e,z)))
}
function restoreParts(){
 for(let e of enemies())s.parts[e].forEach((v,z)=>{
 if(!broken(e,z))s.parts[e][z]=Math.max(0,v-capOf(e,z)*C.restore)
 })
}
const actualPattern=(e,k)=>e>=0&&broken(e,2)&&[1,2].includes(k)?C.ordinary:k
const armDamage=(i,n)=>Math.round(n*(s.wounds[i][1]>s.turn?C.reduced:1))
function rollTarget(){s.aimed=Math.random()<C.injury?pick([1,2]):0}
function aimedPart(i){
 return i===1&&s.aimed?1:s.aimed
}
function wound(i,z){
 let expiry=s.turn+1+pick(C.turns)
 s.wounds[i][z]=Math.max(s.wounds[i][z],expiry)
 breakEffect(i,z);announce('다침')
}
function mend(i){
 if(s.wounds[i].some(x=>x>s.turn))s.log+=' · '+name(i)+' 치료'
 s.wounds[i].fill(0)
}
function zoneAt(x,y){
 return C.boxes.findIndex(([a,b,w,h])=>Math.abs(x-a)<=w/2&&Math.abs(y-b)<=h/2)
}
function locationOf(i,z){
 let p=center(bodyOf(i)),[x,y]=C.boxes[z]
 return {x:p.x+x,y:p.y+y}
}
function zones(e){
 return C.boxes.map(([x,y,w,h],z)=>`<div data-z="${z}" style="left:calc(50% + ${x}px);top:calc(50% + ${y}px);width:${w}px;height:${h}px" class="zone ${broken(e,z)?'broken':''}">${C.parts[z]}</div>`).join('')
}
function meters(e){
 return C.limits.map((_,z)=>{
 let max=capOf(e,z),v=s.parts[e][z],label=C.parts[z]
 let effect=!z&&!s.stun[e]?"기절 해제":C.conditions[z]
 if(broken(e,z))return `<div data-tip="${effect}" class="gauge full">${label}<strong>파괴</strong>${effect}</div>`
 return `<div data-tip="${label}" class="gauge">${label}<div><i style="width:${100*v/max}%"></i></div>${+v.toFixed(2)}/${max}</div>`
 }).join('')
}
function buildPart(e,z,n,last=false,mult=0){
 if(!n)return
 s.breaks[e]=Math.min(C.maxBreak,s.breaks[e]+Math.round(n*(z===3?C.torso:1)))
 showBreak(e)
 if(z===3||broken(e,z))return
 let cap=capOf(e,z),factor=mult||C.portion*(last&&C.lastBoost?C.lastFactor:1)
 s.parts[e][z]=mult&&last?cap:Math.min(cap,s.parts[e][z]+n*factor)
 if(!z&&broken(e,z))s.stun[e]=true
 $('parts'+e).innerHTML=meters(e)
 if(!broken(e,z))return
 if(z===2)s.plans[e]=makePlan(e)
 bodyOf(e+2).querySelector('[data-z="'+z+'"]').classList.add('broken')
 breakEffect(e+2,z);gain('break');announce(C.conditions[z]);showBreak(e)
}