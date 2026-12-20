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
 drag.part=z<0?3:z
 bodyOf(i).querySelector('[data-z="'+drag.part+'"]').classList.add('hot')
 }
 let hint=$('preview')
 hint.textContent=!drag.ok?'':partCard(id)?C.foes[drag.dest]+' · '+C.parts[drag.part]:A[id][6]+' · '+A[id][0]
 place(hint,{x:Math.min(p.x+20,C.width-440),y:p.y-66})
}
document.addEventListener('pointerdown',e=>{
 if(e.button===2)return cancelDrag()
 let el=e.target.closest('.card:not(.off)')
 if(!el||s.busy||e.button||drag)return
 e.preventDefault();$('panel').open=false
 let j=+el.dataset.j,id=s.hand[j]
 let valid=units.filter(i=>hp(i)&&(attacks(id)?i>=2:A[id][6].startsWith('적')?i>=2:A[id][6].startsWith('아군')?i<2:i===source(id)))
 $('stage').classList.add('drag');el.classList.add('held')
 drag={el,j,id,valid,start:center(el)}
 for(let i of units)unit(i).classList.add(valid.includes(i)?'valid':'dim')
 if(partCard(id))for(let i of valid)bodyOf(i).classList.add('targeting')
 el.setPointerCapture(e.pointerId);aim(e)
})
onpointermove=e=>{if(drag)aim(e)}
onpointerup=e=>{
 if(!drag)return
 aim(e);let {ok,j,dest,part}=drag;cancelDrag();if(ok)play(j,dest,part)
}
onpointercancel=onblur=()=>{cancelDrag();release?.()}
oncontextmenu=e=>{e.preventDefault();cancelDrag()}

let release
async function heartbeat(id){
 let beats=id===27?A[id][3][0]:C.heart.length,ok=false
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
 if(!pressed)tap=()=>{ok=true}
 await wait(C.heartGrace);tap=null;modal('');$('veil').className='';return ok
}
$('veil').onpointerdown=e=>{if(!e.button){if(answer)answer(null);else tap?.('Space')}}
document.addEventListener('pointerup',e=>{if(!e.button)release?.()})
onkeydown=e=>{
 if(e.key==='Escape'){cancelDrag();if(document.querySelector('.pick'))modal('')}
 if(answer){e.preventDefault();if(!e.repeat)answer(e.code);return}
 if(s.enemyTurn&&e.code==='Space'){e.preventDefault();if(!e.repeat)block(performance.now());return}
 if(tap&&e.code==='Space'){e.preventDefault();if(!e.repeat)tap(e.code)}
}
onkeyup=e=>{if(e.code==='Space')release?.()}
