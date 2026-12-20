function partState(){
 return {parts:[[0,0,0],[0,0,0]],stun:[],wounds:[[0,0,0],[0,0,0]]}
}
const broken=(e,z)=>s.parts[e][z]>=C.limits[z]
const actualPattern=(e,k)=>e>=0&&broken(e,2)&&[1,2].includes(k)?C.ordinary:k
const armDamage=(i,n)=>Math.round(n*(s.wounds[i][1]>s.turn?C.reduced:1))
function rollTarget(){s.aimed=Math.random()<C.injury?pick([1,2]):0}
function aimedPart(i){
 return i===1&&s.aimed?1:s.aimed
}
function wound(i,z){
 let expiry=s.turn+1+pick(C.turns)
 s.wounds[i][z]=Math.max(s.wounds[i][z],expiry)
 announce('다침')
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
 return C.limits.map((max,z)=>`<div data-tip="${C.parts[z]}" class="gauge ${broken(e,z)?'full':''}">${C.parts[z]} <div><i style="width:${100*s.parts[e][z]/max}%"></i></div>${broken(e,z)?'파괴':s.parts[e][z]+'/'+max}</div>`).join('')
}
function buildPart(e,z,n){
 if(!n)return
 s.breaks[e]=Math.min(C.maxBreak,s.breaks[e]+Math.round(n*(z===3?C.torso:1)))
 showBreak(e)
 if(z===3||broken(e,z))return
 s.parts[e][z]=Math.min(C.limits[z],s.parts[e][z]+n)
 $('parts'+e).innerHTML=meters(e)
 if(!broken(e,z))return
 if(!z)s.stun[e]=true
 if(z===2)s.plans[e]=makePlan(e)
 bodyOf(e+2).querySelector('[data-z="'+z+'"]').classList.add('broken')
 let p=locationOf(e+2,z)
 fx('shatter',p,[{transform:'scale(.6)'},{transform:'scale(1.2)',offset:.24},{transform:'translateY(-55px)',opacity:0}],C.shatter).textContent=C.parts[z]+' 파괴 · '+C.conditions[z]
 tone(C.tones.steel);announce(C.conditions[z]);showBreak(e)
}