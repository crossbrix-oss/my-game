let drag
function cancelDrag(){
 if(!drag)return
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
 let hint=$('preview')
 hint.textContent=!drag.ok?'':A[id][6]+' · '+A[id][0]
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
 el.setPointerCapture(e.pointerId);aim(e)
})
onpointermove=e=>{if(drag)aim(e)}
onpointerup=e=>{
 if(!drag)return
 aim(e);let {ok,j,dest}=drag;cancelDrag();if(ok)play(j,dest)
}
onpointercancel=onblur=cancelDrag
oncontextmenu=e=>{e.preventDefault();cancelDrag()}
$('stage').style.setProperty('--blink',C.blink+'ms')
let release
function sequence(m,title,hit,e,actor,id,who){
 return new Promise(done=>rhythm(m,title,done,hit,e,actor,id,who))
}
function rhythm(mode,title,done,hit,e,actor,id,who){
 if(window.AudioContext){audio??=new AudioContext();audio.resume()}
 let duration=A[14][3][0]*C.secondMs
 let bell=mode==='방울',m=bell||mode==='원'?'●':mode
 let par=m==='◇',heart=m==='♥',alt=m==='⇄',rapid=m==='≡',hold=m==='━',meter=rapid||hold
 let fake=par&&!e&&pat()===2,feints=fake?s.feint:[]
 let beats=Array.from({length:id===27?A[id][3][0]:C.heart.length},(_,k)=>C.heart[k%C.heart.length]+(k?C.jitter*(2*Math.random()-1):0))
 let gaps=heart?beats:fake?[feints.at(-1)+s.late]:par?[C.lead,...(e?[]:pat()===0?C.quick:Array(pattern(e)[1]-1).fill(C.flurry))]:
 bell?[C.ring,C.chime,C.chime]:alt?[C.ring,...Array((id===4?A[id][3][1]:A[id][3][0])-1).fill(C.double)]:[C.ring]
 let times=gaps.map((_,k)=>gaps.slice(0,k+1).reduce((a,b)=>a+b)/C.speed)
 if(heart)times=[times.at(-1)]
 let r=[],idx=0,pending=null,closed=false,startAt=performance.now(),down=null,sounded=0,begun=null
 Object.assign(r,{count:0,total:times.length,ratio:0})
 let scale=()=>(s.bell?C.bell:1)*(par?s.wide?C.wide:1:C.normal)
 let good=()=>C.good*scale(),great=()=>C.perfect*scale()
 let key=()=>alt?idx%2?'KeyJ':'KeyF':'Space'
 let cue=meter?'ring':C.cue,poser=who??actor
 let guide=id===27?'다섯 번째 박동에 한 번':cue!=='ring'&&!heart?C.cueHints[cue]+(alt?' · 표시된 키':''):guides[m]
 $('veil').className='timing'
 modal(`<div id="prompt">${m}　${title}　·　<span id="progress"></span></div>
 ${meter?'<div id="meter"><div id="fill"></div><div id="zone"></div><div id="gold"></div></div>':'<div id="dial"><div id="beat"></div><div id="moving"></div><span id="icon"></span></div>'}
 <div id="guide"><div>${guide}</div><div id="keys">${alt?'<kbd id="KeyF">F</kbd><kbd id="KeyJ">J</kbd>':'<kbd id="Space">SPACE</kbd><i id="mouse"></i>'}</div></div>
 <div id="grade">${rapid?'좋음 '+C.enough+'회　·　완벽 '+C.excellent+'회':'완벽 ±'+Math.round(great())+' ms　 /　 좋음 ±'+Math.round(good())+' ms'}</div>`)
 $('veil').classList.add('cue-'+cue)
 let mark=null,ticked=-1
 if(cue==='target'){
  let p=spot?center(bodyOf(spot[1])):poser!=null?center(bodyOf(poser)):{x:C.width/2,y:C.markUp*2}
  mark=fx('mark',{x:p.x,y:p.y-C.markUp},[{opacity:1},{opacity:1}],1e7);mark.innerHTML='<i></i>'
 }
 function pose(w){if(poser==null)return;let b=bodyOf(poser);b.style.scale=String(1+C.swell*w);if(poser!==actor)b.style.translate='0px '+(-C.rise*w)+'px'}
 if(hold)for(let [k,n] of [['zone',good()],['gold',great()]]){
 $(k).style.left=100*(C.goal-n*C.speed/C.hold)+'%'
 $(k).style.width=200*n*C.speed/C.hold+'%'
 }
 function judge(g){
 tone(!g?C.tones.bell:C.tones.hit);r.push(g)
 if(!g){gain(C.spirit);$('ki').textContent=s.ki+' / '+C.need;document.querySelector('.bar div').style.width=100*s.ki/C.need+'%'}
 if(par)s.wide=false
 let stop=hit?.(g,idx,r)
 idx++
 $('grade').innerHTML=r.map(x=>['<span class="perfect">완벽</span>','<b>좋음</b>','놓침'][x]).join('　')
 if(idx===r.total||stop){
 closed=true;tap=release=null
 if(actor!=null)bodyOf(actor).style.translate=''
 pose(0);if(poser!=null)bodyOf(poser).style.translate='';mark?.remove()
 $('guide').remove();$(meter?'meter':'dial').remove()
 setTimeout(()=>{$('veil').className='';modal('');done(r)},C.result)
 }
 }
 function finishHold(){
 if(down==null||closed)return
 r.ratio=(performance.now()-down)*C.speed/C.hold
 r.overflow=r.ratio>=1
 let dt=Math.abs(r.ratio-C.goal)*C.hold/C.speed
 judge(r.overflow?2:dt<=great()?0:dt<=good()?1:2)
 }
 release=finishHold
 tap=code=>{
 if(pending!==null||alt&&!['KeyF','KeyJ'].includes(code)||!alt&&code!=='Space')return
 $(code).animate([{transform:'translateY(7px)',background:'#ffe375'},{transform:'none'}],C.pulse)
 let now=performance.now()
 if(hold){down??=now;return}
 if(rapid){begun??=now;if(now-begun<duration)r.count++;return}
 let left=times[idx]-now+startAt,dt=Math.abs(left)
 let g=key()!==code?2:dt<=great()?0:dt<=good()?1:2
 if(left>0||heart&&sounded<beats.length)pending=g;else judge(g)
 }
 function frame(){
 if(closed)return
 let t=performance.now()-startAt,left=times[idx]-t
 if(meter){
 let u=rapid?1-(begun==null?0:performance.now()-begun)/duration:down==null?0:(performance.now()-down)*C.speed/C.hold
 $('fill').style.width=100*Math.max(0,u)+'%'
 $('Space').classList.toggle('lit',rapid||down==null||Math.abs(u-C.goal)*C.hold/C.speed<=good())
 $('Space').classList.toggle('pressed',down!=null)
 $('progress').textContent=rapid?(begun==null?'첫 입력부터 시작':r.count+'회　'+(Math.max(0,duration-(performance.now()-begun))/C.secondMs).toFixed(1)+'초'):down==null?'길게 누르세요':Math.round(u*100)+'%'
 if(rapid&&begun==null&&t>C.waitHold){r.overflow=true;return judge(2)}
 if(rapid&&u<=0)return judge(r.count>=C.excellent?0:r.count>=C.enough?1:2)
 if(hold&&u>=1)return finishHold()
 if(hold&&down==null&&t>C.waitHold){r.overflow=true;return judge(2)}
 if(id===20&&down!=null&&u<C.goal&&u*C.hold>=sounded*C.heart[0]){tone(C.tones.heart);sounded++;$('meter').animate([{opacity:.45},{opacity:1}],C.pulse)}
 requestAnimationFrame(frame);return
 }
 let span=gaps[idx]/C.speed,ratio=left/span,u=t*C.speed
 if(fake&&u<=feints.at(-1)){
 let j=feints.findIndex(x=>x>=u),p=(feints[j]-u)/(feints[j]-(feints[j-1]||0))
 ratio=C.feintMin+(1-C.feintMin)*Math.max(0,(p-C.stall)/(1-C.stall))
 if(p<C.stall&&sounded<=j){flash(actor,true);sounded=j+1}
 }else if(fake)ratio=left*C.speed/(gaps[0]-feints.at(-1))
 if(heart){
 let prev=beats.slice(0,sounded).reduce((a,b)=>a+b,0)
 if(sounded<beats.length&&u>=prev+beats[sounded]){
 tone(C.tones.heart);$('beat').animate([{opacity:.8,transform:'scale(1.4)'},{opacity:0,transform:'scale(.6)'}],C.pulse*2)
 prev+=beats[sounded++]
 }
 ratio=sounded===beats.length?left/span:1-(u-prev)/beats[sounded]
 }
 let wind=left>0?Math.max(0,Math.min(1,1-ratio)):0
 if(actor!=null)bodyOf(actor).style.translate=(actor<2?1:-1)*C.push*Math.max(0,1-Math.abs(left)/C.lunge)+'px '+(cue==='pose'&&poser===actor?-C.rise*wind:0)+'px'
 if(cue==='pose')pose(wind)
 if((par||cue==='pose')&&left<C.pre&&r.flash!==idx&&(poser!=null||par)){flash(par?actor:poser,false);r.flash=idx}
 if(mark){mark.firstChild.style.transform='scale('+wind+')';mark.classList.toggle('hot',left<=C.pre&&left>-good())}
 if(cue==='sound'&&!heart)C.ticks.forEach((v,k)=>{if(left<=v&&left>0&&ticked<idx*9+k){ticked=idx*9+k;tone(C.tones.tick);$('field').animate([0,1,-1,0].map(x=>({translate:x*C.tickShake+'px'})),C.pulse)}})
 if(!heart&&left<=0&&r.sound!==idx){tone(bell?C.tones.bell:C.tones.hit);r.sound=idx}
 if(pending!==null&&left<=0||left< -good()){
 let g=pending??2;pending=null;judge(g);if(!closed)requestAnimationFrame(frame);return
 }
 $('icon').textContent=alt?key().slice(-1):m
 $('moving').style.transform='scale('+Math.max(0,1+ratio*C.zoom)+')'
 $('moving').style.borderColor=C.aid&&Math.abs(left)<=great()?'#ffda47':'#6afaff'
 for(let k of document.querySelectorAll('#keys kbd')){
 k.classList.toggle('active',k.id===key());k.classList.toggle('lit',cue==='ring'&&k.id===key()&&Math.abs(left)<=good()+C.pre)
 }
 $('progress').textContent=heart?'박동 '+sounded+' / '+beats.length:'입력 '+(idx+1)+' / '+r.total
 requestAnimationFrame(frame)
 }
 frame()
}
function flash(i,fake){
 bodyOf(i).firstElementChild.animate([{background:fake?'#ac49ff':'white'},{background:fake?'#ac49ff':'white'}],C.flash)
}
$('veil').onpointerdown=e=>{if(!e.button)tap?.('Space')}
document.addEventListener('pointerup',e=>{if(!e.button)release?.()})
onkeydown=e=>{
 if(e.key==='Escape'){cancelDrag();if(document.querySelector('.pick'))modal('')}
 if(tap&&['Space','KeyF','KeyJ'].includes(e.code)){e.preventDefault();if(!e.repeat)tap(e.code)}
}
onkeyup=e=>{if(e.code==='Space')release?.()}
