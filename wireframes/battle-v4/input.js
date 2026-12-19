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
 hint.textContent=!drag.ok?'':id===3?'패링 대기':resultText(id,1)+(id?' · 완벽 '+resultText(id,0):'')
 place(hint,{x:Math.min(p.x+20,C.width-440),y:p.y-66})
}
document.addEventListener('pointerdown',e=>{
 if(e.button===2)return cancelDrag()
 let el=e.target.closest('.card:not(.off)')
 if(!el||s.busy||e.button||drag)return
 e.preventDefault();$('panel').open=false
 let j=+el.dataset.j,id=s.hand[j]
 let valid=units.filter(i=>hp(i)&&(attacks(id)?i>=2:ally(id)||id===8?i<2:i===source(id)))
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
function sequence(mode,title,dest,hit,e,attacker){
 return new Promise(resolve=>rhythm(mode,title,resolve,hit,dest,e,attacker))
}
function rhythm(mode,title,done,hit,dest=null,e=null,attacker=null){
 if(window.AudioContext){audio??=new AudioContext();audio.resume()}
 let par=mode==='패링',heart=mode==='심장',fake=par&&!e&&pat()===2,feints=fake?C.fake.slice(0,pick([1,2])):[],
 beats=C.heart.map((x,i)=>x+(i?C.jitter*(2*Math.random()-1):0)),hits=par?pattern(e)[1]:mode==='방울'?3:mode==='연속'?2:1,
 gaps=heart?[beats.reduce((a,b)=>a+b)]:fake?[feints.at(-1)+pick(C.late)]:par?[C.lead,...(pat()===0?C.quick:Array(hits-1).fill(C.flurry))]:mode==='방울'?[C.ring,C.chime,C.chime]:[C.ring,C.double],
 times=gaps.map((v,i)=>gaps.slice(0,i+1).reduce((a,b)=>a+b)/C.speed),
 scale=(s.bell?C.bell:1)*(par?1:C.normal),great=C.perfect*scale,good=C.good*scale,
 sounded=0,startAt=performance.now(),grades=[],closed=false,idx=0
 $('veil').className='timing'
 modal(`<div id="prompt">${title}　 /　${heart?'세 번째 박동에 한 번':fake?'멈칫할 때는 기다리세요':par?'원이 겹칠 때마다 패링':'원이 겹칠 때 누르세요'}　·　Space 또는 클릭　 <span id="progress"></span></div>
 <div id="dial"><div id="beat"></div><div id="moving"></div><span id="icon"></span></div>
 <div id="grade">완벽 ±${Math.round(great)}ms　 /　 좋음 ±${Math.round(good)}ms</div>`)
 place($('dial'),center(dest==null?par?$('group'):$('field'):bodyOf(dest)))
 let pending=null
 function judge(g){
 tone(g===0?C.tones.bell:C.tones.hit);grades.push(g);idx++
 if(!g){gain(C.spirit);$('ki').textContent=s.ki+' / '+C.need;document.querySelector('.bar div').style.width=100*s.ki/C.need+'%'}
 let stop=hit?.(g,idx-1)
 $('grade').innerHTML=grades.map(x=>['<span class="perfect">완벽</span>','<b>좋음</b>','놓침'][x]).join('　')
 if(idx===hits||stop){
 closed=true;tap=null;if(attacker!=null)bodyOf(attacker).style.translate=""
 if(heart){
 $('progress').textContent='박동　'+sounded+' / '+beats.length
 $('moving').style.visibility='hidden';$('icon').textContent='♥'
 $('beat').animate([{opacity:.7,transform:"scale(1.4)"},{opacity:0,transform:"scale(.6)"}],C.pulse)
 setTimeout(()=>$('dial').style.visibility='hidden',C.pulse)
 }else $('dial').style.visibility='hidden';setTimeout(()=>{$('veil').className='';modal('');done(grades)},C.result)
 }
 }
 tap=()=>{
 if(pending!==null)return
 let now=performance.now()-startAt
 if(now>times[idx]+good){judge(2);return}
 let dt=Math.abs(now-times[idx])
 let g=dt<=great?0:dt<=good?1:2
 if(now<times[idx])pending=g;else judge(g)
 }
 function frame(){
 if(closed)return
 let t=performance.now()-startAt,left=times[idx]-t
 if(pending!==null&&left<=0){
 if(heart&&sounded<beats.length){tone(C.tones.heart);sounded=beats.length}
 let g=pending;pending=null;judge(g);if(!closed)requestAnimationFrame(frame);return
 }
 if(attacker!=null)bodyOf(attacker).style.translate=(attacker<2?1:-1)*C.push*Math.max(0,1-Math.abs(left)/C.lunge)+'px'
 if(left< -good){judge(2);if(!closed)requestAnimationFrame(frame);return}
 let span=gaps[idx]/C.speed,ratio=Math.max(0,left/span),pulse=0
 if(fake){
 let u=t*C.speed,last=feints.at(-1)
 if(u<=last){
 let j=feints.findIndex(x=>x>=u),p=(feints[j]-u)/(feints[j]-(feints[j-1]||0))
 ratio=C.feintMin+(1-C.feintMin)*p;pulse=p<C.stall
 }else ratio=left*C.speed/(gaps[0]-last)
 }
 let num=idx+1
 if(heart){
 let u=t*C.speed,marks=[beats[0],beats[0]+beats[1],gaps[0]]
 num=marks.filter(x=>x<=u).length
 let prev=marks[num-1]||0,next=marks[num]||prev
 ratio=Math.max(0,(next-u)/(next-prev||1));pulse=num&&u-prev<C.pulse
 if(num>sounded){tone(C.tones.heart);$('beat').animate([{opacity:.25,transform:"scale(.5)"},{opacity:.65,transform:"scale(1.45)"},{opacity:0,transform:"scale(.6)"}],C.pulse*2);sounded=num}
 }
 if(!heart&&left<=0&&sounded<=idx){tone(mode==='방울'?C.tones.bell:C.tones.hit);sounded=idx+1}
 if(left<0)ratio=left/span
 $('icon').textContent=heart?'♥':par?'패링':mode==='방울'?'방울':'입력'
 $('icon').style.transform='scale('+(pulse?1.45:.82)+')'
 $('moving').style.transform='scale('+(1+ratio*C.zoom)+')'
 $('moving').style.borderColor=pulse?'white':'#6afaff'
 $('progress').textContent=heart?'박동　'+num+' / '+beats.length:'입력　'+num+' / '+hits
 requestAnimationFrame(frame)
 }
 frame()
}
$('veil').onpointerdown=e=>{if(e.button===0)tap?.()}
onkeydown=e=>{if(e.key==='Escape')cancelDrag()
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)tap?.()}if(e.key==='Escape'&&document.querySelector('.pick'))modal('')}
for(let [k,[label,min,max,step]] of Object.entries(C.controls)){
 let l=document.createElement('label')
 l.innerHTML=label+'　<b>'+C[k]+'</b><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+C[k]+'">'
 l.lastChild.oninput=event=>{
 let v=Number(event.target.value)
 let e=['enemy','second'].indexOf(k);if(e>=0&&s.foe[e])s.foe[e]=Math.max(1,s.foe[e]+v-C[k])
 C[k]=v;gain(0);l.querySelector('b').textContent=v;render()
 }
 $('options').append(l)
}
start()



