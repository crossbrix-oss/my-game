const partCard=id=>attacks(id)&&![16,26].includes(id)
let drag
function cancelDrag(){
 if(!drag)return
 document.querySelectorAll('.targeting,.hot').forEach(el=>el.classList.remove('targeting','hot'))
 drag.el.classList.remove('held');drag=null;$('stage').classList.remove('drag')
 $('arrow').removeAttribute('d');$('preview').textContent=''
 units.forEach(i=>unit(i).classList.remove('dim','valid','over'))
}
function aim(e){
 let {id,start,valid}=drag,p=point(e.clientX,e.clientY)
 $('arrow').setAttribute('d',`M${start.x} ${start.y} Q${start.x} ${p.y-C.arc} ${p.x} ${p.y}`)
 let el=document.elementFromPoint(e.clientX,e.clientY),free=!attacks(id)&&!ally(id)
 let field=el?.closest('#field'),i=units.find(x=>unit(x)===el?.closest('article'))
 drag.ok=!!field&&(free||valid.includes(i));drag.dest=attacks(id)?i-2:i
 for(let x of units)unit(x).classList.toggle('over',drag.ok&&valid.includes(x)&&(free||i===x))
 drag.part=3
 document.querySelectorAll('.zone.hot').forEach(el=>el.classList.remove('hot'))
 if(drag.ok&&partCard(id)){
 let c=center(bodyOf(i)),z=zoneAt(p.x-c.x,p.y-c.y)
 if(id===C.finishers[0]&&(z<0||z===3||broken(i-2,z))){drag.ok=false;$('preview').textContent="남아 있는 머리 · 팔 · 다리를 선택하세요";place($('preview'),p);return}
 drag.part=z<0?3:z
 bodyOf(i).querySelector('[data-z="'+drag.part+'"]').classList.add('hot')
 }
 let hint=$('preview')
 hint.textContent=!drag.ok?'':partCard(id)?C.foes[drag.dest]+' · '+C.parts[drag.part]:A[id][6]+' · '+A[id][0]
 place(hint,{x:Math.min(p.x+20,C.width-440),y:p.y-66})
}
document.addEventListener('pointerdown',e=>{
 if(e.button===2)return cancelDrag()
 let el=e.target.closest('.card:not(.off),.ultimate.ready')
 if(!el||s.busy||e.button||drag)return
 e.preventDefault();$('panel').open=false
 let j=+el.dataset.j,id=el.dataset.id?+el.dataset.id:s.hand[j]
 let valid=units.filter(i=>hp(i)&&(id===C.finishers[1]|| (attacks(id)?i>=2:A[id][6].startsWith('적')?i>=2:A[id][6].startsWith('아군')?i<2:i===source(id))))
 $('stage').classList.add('drag');el.classList.add('held')
 drag={el,j,id,valid,start:center(el)}
 for(let i of units)unit(i).classList.add(valid.includes(i)?'valid':'dim')
 if(partCard(id))for(let i of valid)bodyOf(i).classList.add('targeting')
 el.setPointerCapture(e.pointerId);aim(e)
})
onpointermove=e=>{if(drag)aim(e)}
onpointerup=e=>{
 if(!drag)return
 aim(e);let {ok,id,j,dest,part,el}=drag;cancelDrag()
 // 끄는 사이 손패가 바뀌었거나(다시 시작 등) 대상이 사라졌으면 쓰지 않는다
 if(!ok||!el.isConnected)return
 if(C.finishers.includes(id))specialMove(id,dest,part)
 else if(s.hand[j]===id&&(!attacks(id)||s.foe[dest]))play(j,dest,part)
}
onpointercancel=onblur=()=>{cancelDrag();release?.()}
oncontextmenu=e=>{e.preventDefault();cancelDrag()}

let release
async function heartbeat(id){
 let beats=id===C.finishers[1]?A[id][3][3]:id===27?A[id][3][0]:C.heart.length,ok=false
 $('veil').className='timing cue-ring'
 modal('<div id="prompt"></div><div id="dial"><div id="beat"></div><span id="icon">♥</span></div><div id="guide">마지막 박동에 Space 또는 클릭</div>')
 let pressed=false
 tap=()=>{pressed=true}
 for(let k=0;k<beats;k++){
 $('prompt').textContent='박동　'+k+' / '+beats
 await wait((C.heart[k%C.heart.length]+randomBetween(-C.jitter,C.jitter))/C.speed)
 tone(C.tones.heart);$('beat').animate([{opacity:1,scale:1.3},{opacity:0,scale:.6}],C.pulse*2)
 }
 $('prompt').textContent='♥　'+beats+' / '+beats
 if(!pressed||id===C.finishers[1])tap=()=>{ok=true}
 await wait(C.heartGrace);tap=null;modal('');$('veil').className='';return ok
}
$('veil').onpointerdown=e=>{if(!e.button){if(answer)answer(null);else tap?.('Space')}}
document.addEventListener('pointerup',e=>{if(!e.button)release?.()})
