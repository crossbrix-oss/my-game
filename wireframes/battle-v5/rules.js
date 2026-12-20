const $=id=>document.getElementById(id), A=C.cards, pick=a=>a[Math.floor(Math.random()*a.length)]
function fit(){let k=Math.min(innerWidth/C.width,innerHeight/C.height);$('stage').style.cssText='transform:scale('+k+');left:'+(innerWidth-C.width*k)/2+'px;top:'+(innerHeight-C.height*k)/2+'px'}
onresize=fit;fit()
let s,tap,audio
function tone(hz){
 if(!window.AudioContext)return
 audio??=new AudioContext();if(audio.state!=='running')audio.resume()
 let t=audio.currentTime,amp=audio.createGain()
 amp.gain.setValueAtTime(C.volume,t);amp.gain.exponentialRampToValueAtTime(C.quiet,t+C.decay);amp.connect(audio.destination)
 for(let [k,type] of C.voices){
  let osc=audio.createOscillator();osc.type=type;osc.frequency.value=hz*k
  osc.connect(amp);osc.start(t);osc.stop(t+C.sound)
 }
}
for(let ev of ['pointerdown','keydown'])addEventListener(ev,()=>{if(!window.AudioContext)return;audio??=new AudioContext();if(audio.state!=='running')audio.resume()},true)
const living=()=>[0,1].filter(i=>s.hp[i]>0),bad=id=>C.curses.includes(id),count=id=>s.hand.filter(x=>x===id).length,
dirt=()=>[...s.hand,...s.deck,...s.bin].filter(bad).length,cost=id=>C.free?0:A[id][2]+count(12)*C.tax,
pat=()=>(s.turn-1)%C.patterns.length, ready=()=>s.hp[0]&&(s.guard||s.aw[0]), target=(e=0)=>s.taunt[e]&&s.hp[1]?1:s.targets[e],
name=i=>C.names[i],bar=(n,m)=>`<div class="bar"><div style="width:${100*n/m}%"></div></div>`,
shuffle=a=>{let b=[];while(a.length)b.push(...a.splice(Math.floor(Math.random()*a.length),1));return b}
function start(){
 $("effects").replaceChildren()
 tap=null;$('veil').innerHTML='';$('panel').open=false
 let deck=A.flatMap((a,id)=>Array(a[1]).fill(id))
 for(let id of C.opening)deck.splice(deck.indexOf(id),1)
 s={mark:[false,false],bleed:[0,0],debuff:[0,0],peek:[],taunt:[],hp:[...C.hp],aw:[0,0],armor:[0,0],deck:shuffle(deck).concat([...C.opening].reverse()),hand:[],bin:[],foe:[C.enemy,C.second],weak:[0,0],turn:1,ki:0,eye:0,rage:0,used:[],log:'간파의 자세를 내면 적의 공격에 맞춰 패링할 수 있습니다.'}
 draw()
}
function heal(i,n){if(s.hp[i])s.hp[i]=Math.min(C.hp[i],s.hp[i]+n)}
function add(id){
 if(s.hand.length>=C.limit){s.bin.push(id);s.log='손이 가득 참 · '+A[id][0]+' 버림';return}
 s.hand.push(id)
 if(bad(id)&&s.aw[1]&&s.hp[1]){living().forEach(i=>heal(i,C.regen));s.log+=' · 전체 회복'}
}
function take(n){
 while(n--){
 if(!s.deck.length)s.deck=shuffle(s.bin)
 if(!s.deck.length)break
 add(s.deck.pop())
 }
}
function draw(){
 s.energy=C.energy;s.targets=s.foe.map(()=>pick(living()))
 if(!s.feint){s.feint=C.fake.slice(0,pick([1,2]));s.late=pick(C.late)}
 s.guard=s.bell=s.link=s.safe=false;s.last=-1;s.armor=[0,0];s.immortal=[]
 take(C.draw);render()
}
function attack(){return [[C.swift,C.hits],[0,0],[C.heavy,1],[C.rush,C.base+s.rage]][pat()]}
function modal(html){$('panel').inert=!!html||!!s.busy;$('panel').open=false;$('veil').innerHTML=html;$('ui').inert=!!html||!!s.busy}
function choose(title,cb,ids=living()){
 modal('<h2>'+title+' 선택</h2>'+ids.map(i=>'<button class="pick">'+(title==='제거할 부정'?A[s.hand[i]][0]:name(i)+'　'+s.hp[i]+' / '+C.hp[i])+'</button>').join('')+'<button onclick="modal(\'\')">취소</button>')
 document.querySelectorAll('.pick').forEach((b,j)=>b.onclick=()=>{modal('');cb(ids[j])})
}
function gain(n){s.ki=Math.min(C.need,s.ki+n)}
function see(){s.eye=Math.min(C.cap,s.eye+A[3][3][0])}
function finish(){
 render()
 if(s.foe.some(Boolean)&&living().length)return false
 modal('<h2>'+(s.foe.some(Boolean)?'새벽닭이 울었다… 굿 실패':'한이 풀렸다')+'</h2><button class="go" onclick="start()">다시 시작</button>');return true
}
function curse(){let id=pick(C.curses);s.deck=shuffle([...s.deck,id]);return ' · '+A[id][0]+' 추가'}
function skill(i){
 function run(j){
 s.used[i]=true
 rhythm(i?'원':'방울',i?'소금 뿌리기':'방울 흔들기',gr=>{
 let all=gr.every(g=>g===0)
 if(i){
 let removed=s.hand.splice(j,C.salt)
 if(all&&s.hand.some(bad))removed.push(...s.hand.splice(s.hand.findIndex(bad),C.extra))
 s.log='정화 · '+removed.map(x=>A[x][0]).join(', ')
 }else{s.bell=true;if(all)gain(C.gift);s.log='이번 턴 판정 범위 × '+C.bell+(all?' · 추가 신기 +'+C.gift:'')}
 render()
 })
 }
 if(i)choose('제거할 부정',run,s.hand.map((x,j)=>j).filter(j=>bad(s.hand[j])));else run()
}
function possess(i){
 tone(C.tones.spirit);s.ki=0;s.aw[i]=C.duration
 modal(`<b>빙의 · ${C.duration}턴 각성</b><h2>${C.past[i]}</h2><p>${C.quotes[i]}</p>`)
 s.log=i?'부정을 뽑으면 동료 전체 회복 '+C.regen:'자동 패링 대기 · 완벽 반격 × '+C.awakeCounter
 setTimeout(()=>{modal('');render()},C.cut)
}
function hurt(i,n){
 let block=Math.min(n,s.armor[i]),old=s.hp[i]
 s.armor[i]-=block;s.hp[i]=Math.max(s.immortal[i]?C.floor:0,old-n+block);return old-s.hp[i]
}
const attacks=id=>A[id][6]==='적 1',ally=id=>A[id][6]==='아군 1'
const source=id=>A[id][4]<0?living()[0]:A[id][4]
const pattern=e=>e?[C.bite,1]:attack()
const area=e=>!e&&pat()===3
const intent=e=>e?'체념':C.patterns[pat()]
const wait=t=>new Promise(resolve=>setTimeout(resolve,t))
function damage(e,n){
 if(n>0&&s.mark[e]){n+=C.mark;s.mark[e]=false}
 s.foe[e]=Math.max(0,s.foe[e]-n);return n
}
const linked=h=>s.link||h>=0&&s.last>=0&&s.last!==h
function blocked(id){
 if(bad(id))return '사용 불가'
 if(!s.hp[source(id)])return '전투 불능'
 if(cost(id)>s.energy)return '에너지 부족'
 if(id===3&&ready())return '패링 대기 중'
 if([21,28].includes(id)&&!s.hand.some(bad))return '손에 부정 필요'
 return ''
}
function cleanse(remove=false){
 for(let pile of remove?[s.hand]:[s.hand,s.deck]){
 let j=pile.findIndex(bad)
 if(j<0)continue
 let [id]=pile.splice(j,1)
 if(!remove)s.bin.push(id)
 s.log+=' · '+A[id][0]+(remove?' 제거':' 버림');return
 }
}
async function play(j,i){
 let id=s.hand[j], [title,,,[a,b,c,d,f],h,m,t]=A[id],actor=source(id)
 if(s.busy||blocked(id))return
 let combo=linked(h),paid=cost(id),single=attacks(id)&&![16,26].includes(id)
 s.last=h;s.link=id===30
 s.busy=true;s.log=title;s.energy-=paid;s.bin.push(...s.hand.splice(j,1));render()
 function hit(e,n,p){
 if(!s.foe[e])return
 let v=damage(e,Math.max(0,n-s.weak[actor]));s.weak[actor]=0
 impact(e+2,v,'피해',p,actor);s.log+=' · 피해 '+v
 }
 function help(x,n,armor=false){
 let old=s.hp[x]
 if(armor)s.armor[x]+=n;else heal(x,n)
 impact(x,armor?n:s.hp[x]-old,armor?'방어':'회복',perfect)
 }
 if(single)await runTo(actor,i+2)
 let grades=[],perfect=false
 if(!['–','◇'].includes(m)){
 grades=await sequence(m,title,(g,k,r)=>{
 if(id===4||id===18){hit(i,id===4?a:b,!g);return !s.foe[i]}
 if(m==='♥'&&k<r.total-1)return
 perfect=g===0&&gradesSoFar(r)
 if(t==='적 전체')sweep()
 switch(id){
 case 1:hit(i,a,perfect);if(perfect)s.mark[i]=true;break
 case 2:hit(i,a,perfect);if(perfect)see();break
 case 5:hit(i,a+s.eye*b,perfect);s.eye=perfect&&s.eye?c:0;break
 case 6:help(i,a+(perfect?c:0));s.log+=curse();break
 case 8:case 23:
 for(let e of enemies()){
 hit(e,id===8?a*dirt():a,perfect)
 if(id===23)weaken(e,perfect?c:b)
 }
 if(id===8&&perfect)cleanse();break
 case 9:hit(i,b,perfect);cleanse();if(perfect)weaken(i,d);break
 case 13:{
 let crit=perfect&&s.eye>0
 hit(i,r.overflow?c:Math.round(a+(b-a)*r.ratio)*(crit?C.critical:1),perfect)
 if(crit)s.eye=0;break}
 case 14:
 r.strikes=Math.min(d,Math.floor(r.count/b))
 if(perfect)s.bleed[i]+=f
 break
 case 17:hit(i,a+b*dirt(),perfect);if(perfect)cleanse();break
 case 20:living().forEach(x=>help(x,a));if(!perfect)s.log+=curse();break
 case 21:cleanse(true);help(actor,r.count);if(perfect)s.energy+=paid;break
 case 22:hit(i,b+dirt(),perfect);s.bleed[i]+=c+(perfect?d:0);break
 case 24:hit(i,Math.min(b,r.count)*(s.hp[actor]*c<=C.hp[actor]?c:1),perfect);if(perfect)cleanse();break
 case 26:s.taunt[i]=true;if(perfect)weaken(i,b);break
 case 27:living().forEach(x=>help(x,b*dirt()));for(let n=perfect?d:c;n--;)s.log+=curse();break
 case 31:living().forEach(x=>help(x,a+(perfect?b:0),true));break
 }
 },null,single?actor:null,id,actor)
 if(id===14)for(let k=0;k<grades.strikes&&s.foe[i];k++){hit(i,c,perfect);await wait(C.flash)}
 if(id===4&&grades.length===b&&grades.every(x=>!x))s.mark[i]=true
 if(id===18&&grades.length===a&&grades.every(x=>!x))s.eye=C.cap
 }
 switch(id){
 case 0:help(i,a,true);break
 case 3:s.guard=true;s.log+=' · 적 턴에 SPACE';break
 case 7:help(i,a,true);s.immortal[i]=true;break
 case 15:help(actor,a,true);s.wide=true;break
 case 16:s.peek[i]=true;see();s.log+=' · '+forecast(i);break
 case 19:s.immortal[i]=true;if(combo){s.safe=true;s.log+=' · 연계 성공 · 패링 실패 피해 0'}break
 case 25:help(i,a);s.log+=curse();break
 case 28:cleanse(true);break
 case 29:take(a);break
 case 30:s.log+=' · 다음 카드 연계';break
 }
 if(single)await home(actor)
 if([0,7,15,25,14].includes(id))await wait(C.trail+C.slide)
 s.busy=false;finish()
}
const enemies=()=>[0,1].filter(e=>s.foe[e])
const weaken=(e,n)=>s.debuff[e]=Math.max(n,s.debuff[e])
const gradesSoFar=r=>r.every(g=>!g)
const power=e=>Math.max(0,pattern(e)[0]-(s.debuff[e]?C.weak:0))
function forecast(e){
 if(!e&&[1,2].includes(pat()))return '페이크 ×'+s.feint.length+' → '+Math.round(s.late/C.speed)+' ms 후 타격'
 return [C.lead,...(e?[]:area(e)?Array(pattern(e)[1]-1).fill(C.flurry):C.quick)].map(x=>Math.round(x/C.speed)).join(' → ')+' ms'
}
async function end(){
 if(s.busy)return
 s.busy=s.enemyTurn=true;render();$('panel').open=false
 let pain=count(11)*C.thirst
 let keep=id=>A[id][7].includes('보존')
 s.bin.push(...s.hand.filter(id=>!keep(id)));s.hand=s.hand.filter(keep)
 for(let e of enemies())if(s.bleed[e]){
 impact(e+2,damage(e,s.bleed[e]--),'피해');await wait(C.trail+C.slide)
 }
 if(pain){let x=target();impact(x,hurt(x,pain),'피해');await wait(C.result)}
 for(let e of [0,1]){
 if(!s.foe[e]||!living().length)continue
 if(!s.hp[s.targets[e]])s.targets[e]=pick(living())
 let n=power(e),h=pattern(e)[1],i=target(e),all=area(e),actor=e+2
 s.log=intent(e);render()
 if(!h){s.rage+=C.delay;s.log+=curse();render();await wait(C.result);continue}
 if(ready()){
 unit(actor).classList.add('warn');modal('<h2>◇ 패링 준비　<kbd>SPACE</kbd></h2>')
 $('veil').className='warning';await wait(C.warning);modal('');$('veil').className=''
 unit(actor).classList.remove('warn')
 }
 if(all)charge(actor)
 else await runTo(actor,i,ready()?[0]:[])
 function strike(g){
 if(all)sweep()
 let penalty=s.weak[0]
 if(g!==0){
 for(let x of all?living():[i]){
 let v=hurt(x,g==null?n:g===2&&s.safe?0:Math.round(n*C.parry[g]))
 if(e&&s.hp[x])s.weak[x]=C.weak
 impact(x,v,'피해',false,all?null:actor);s.log+=' · 피해 '+v
 }}
 if(g!=null&&g<2){
 let [,base,mult]=A[3][3];see()
 let v=damage(e,Math.max(0,base*(g?1:mult*(s.aw[0]?C.awakeCounter:1))-penalty))
 s.weak[0]=e&&g===1&&(all||i===0)?C.weak:0;impact(actor,v,'피해',!g,0);s.log+=' · 반격 '+v
 }
 return !s.foe[e]||!(all?living().length:s.hp[i])
 }
 let played=0
 if(ready()){
 let grades=await sequence('◇',intent(e),g=>strike(g)||!ready(),e,actor)
 played=grades.length
 }
 if(played<h&&s.foe[e]&&(all?living().length:s.hp[i])){
 $('msg').lastElementChild.textContent='이번 턴 패링 없음 · 입력 없음'
 for(let k=played;k<h;k++){
 let delay=(k?(all?C.flurry:C.between):all?C.charge:C.between)/C.speed
 if(!all)fx('cue',center(bodyOf(i)),[{transform:'scale(2)'},{transform:'scale(1)'}],delay)
 await wait(Math.max(0,delay-C.pre));flash(actor,false);await wait(Math.min(delay,C.pre));tone(C.tones.hit)
 if(strike(null))break
 }
 await wait(C.trail+C.slide)
 }
 if(!e&&pat()===2)s.feint=null
 s.peek[e]=s.taunt[e]=false
 if(all){s.rage=0;$('charge')?.remove()}else await home(actor)
 }
 if(finish())return
 s.debuff=s.debuff.map(x=>Math.max(0,x-1));s.aw=s.aw.map(x=>Math.max(0,x-1));s.turn++;s.busy=s.enemyTurn=false;draw()
}


