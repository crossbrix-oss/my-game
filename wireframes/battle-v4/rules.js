const $=id=>document.getElementById(id), A=C.cards, pick=a=>a[Math.floor(Math.random()*a.length)]
function fit(){let k=Math.min(innerWidth/C.width,innerHeight/C.height);$('stage').style.cssText='transform:scale('+k+');left:'+(innerWidth-C.width*k)/2+'px;top:'+(innerHeight-C.height*k)/2+'px'}
onresize=fit;fit()
let s,tap,audio
function tone(hz){
 if(!window.AudioContext)return
 audio??=new AudioContext()
 let osc=audio.createOscillator(),amp=audio.createGain(),t=audio.currentTime
 osc.frequency.value=hz;amp.gain.setValueAtTime(C.volume,t);amp.gain.exponentialRampToValueAtTime(C.quiet,t+C.decay)
 osc.connect(amp).connect(audio.destination);osc.start();osc.stop(t+C.sound)
}
const living=()=>[0,1].filter(i=>s.hp[i]>0),bad=id=>C.curses.includes(id),count=id=>s.hand.filter(x=>x===id).length,
dirt=()=>[...s.hand,...s.deck,...s.bin].filter(bad).length,cost=id=>A[id][2]+count(12)*C.tax,
pat=()=>(s.turn-1)%C.patterns.length, ready=()=>s.hp[0]&&(s.guard||s.aw[0]), target=(e=0)=>s.taunt&&s.hp[1]?1:s.targets[e],
name=i=>C.names[i],bar=(n,m)=>`<div class="bar"><div style="width:${100*n/m}%"></div></div>`,
shuffle=a=>{let b=[];while(a.length)b.push(...a.splice(Math.floor(Math.random()*a.length),1));return b}
function start(){
 $("effects").replaceChildren()
 tap=null;$('veil').innerHTML='';$('panel').open=false
 let deck=A.flatMap((a,id)=>Array(a[1]).fill(id))
 for(let id of C.opening)deck.splice(deck.indexOf(id),1)
 s={hp:[...C.hp],aw:[0,0],armor:[0,0],deck:shuffle(deck).concat([...C.opening].reverse()),hand:[],bin:[],foe:[C.enemy,C.second],weak:[0,0],turn:1,ki:0,eye:0,rage:0,used:[],log:'간파의 자세를 내면 적의 공격에 맞춰 패링할 수 있습니다.'}
 draw()
}
function heal(i,n){if(s.hp[i])s.hp[i]=Math.min(C.hp[i],s.hp[i]+n)}
function draw(){
 s.energy=C.energy;s.targets=s.foe.map(()=>pick(living()));s.guard=s.taunt=s.bell=false;s.armor=[0,0]
 while(s.hand.length<C.draw){
 if(!s.deck.length)s.deck=shuffle(s.bin)
 let id=s.deck.pop();s.hand.push(id)
 if(bad(id)&&s.aw[1]&&s.hp[1]){living().forEach(i=>heal(i,C.regen));s.log+=' · 부정 발동 전체 +'+C.regen}
 }
 render()
}
function attack(){return [[C.swift,C.hits],[0,0],[C.heavy,1],[C.rush,C.base+s.rage]][pat()]}
function modal(html){$('panel').inert=!!html||!!s.busy;$('panel').open=false;$('veil').innerHTML=html;$('ui').inert=!!html||!!s.busy}
function choose(title,cb,ids=living()){
 modal('<h2>'+title+' 선택</h2>'+ids.map(i=>'<button class="pick">'+(title==='제거할 부정'?A[s.hand[i]][0]:name(i)+'　'+s.hp[i]+' / '+C.hp[i])+'</button>').join('')+'<button onclick="modal(\'\')">취소</button>')
 document.querySelectorAll('.pick').forEach((b,j)=>b.onclick=()=>{modal('');cb(ids[j])})
}
function gain(n){s.ki=Math.min(C.need,s.ki+n)}
function see(){s.eye=Math.min(C.cap,s.eye+C.insight)}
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
 let block=Math.min(n,s.armor[i]);s.armor[i]-=block;s.hp[i]=Math.max(0,s.hp[i]-n+block);return n-block
}

const attacks=id=>[1,2,4,5,9].includes(id)
const ally=id=>[0,6].includes(id)
const source=id=>A[id][4]<0?living()[0]:A[id][4]
const pattern=e=>e?[C.bite,1]:attack()
const area=e=>!e&&pat()===3
const intent=e=>e?'체념':C.patterns[pat()]
const wait=t=>new Promise(resolve=>setTimeout(resolve,t))
function value(id,g,hit=0){
 let n=A[id][3], boost=x=>Math.round(x*(g===0?C.bonus:1))
 let v=[n,boost(n),boost(n),0,boost(n*(s.eye?C.critical:1)),boost(n)*s.eye,
 boost(n),boost(n*dirt()),boost(n*dirt()),boost(n)*s.hand.filter(bad).length][id]
 return Math.max(0,v-(attacks(id)&&!hit?s.weak[source(id)]:0))
}
function damage(e,v){s.foe[e]=Math.max(0,s.foe[e]-v)}
async function play(j,i){
 let id=s.hand[j],[title,,,n,h]=A[id],actor=source(id),offense=attacks(id)
 s.busy=true;s.log=title;s.energy-=cost(id);s.bin.push(...s.hand.splice(j,1));render()
 if(id===0){s.armor[i]+=n;s.log+=' · '+name(i)+' 방어 +'+n;impact(i,n,'방어')}
 else if(id===3){s.guard=true;s.log+=' · 완벽 반격 / 좋음 절반 / 놓침 ×'+C.parry[2]}
 else {
 let dest=offense?i+2:id===6?i:actor
 if(offense)await runTo(actor,dest)
 await sequence(h===1?'심장':id===4?'연속':'원',title,dest,(g,k)=>{
 let v=value(id,g,k)
 if(offense){
 damage(i,v);s.weak[actor]=0
 if(id===2&&!g)see()
 if(id===5)s.eye=0
 if(id===9){s.bin.push(...s.hand.filter(bad));s.hand=s.hand.filter(x=>!bad(x))}
 s.log+=' · 피해 '+v
 impact(dest,v,'피해',!g,actor)
 }else if(id===7){
 s.taunt=true;s.armor[1]+=v;s.log+=' · 도발 / 방어 +'+v;impact(1,v,'방어',!g)
 }else{
 for(let x of id===6?[i]:living()){
 let old=s.hp[x];heal(x,v);impact(x,s.hp[x]-old,'회복',!g)
 }
 s.log+=' · 회복 '+v+(id===6?curse():'')
 }
 return offense&&!s.foe[i]
 },null,offense?actor:null)
 if(offense)await home(actor)
 }
 s.busy=false;finish()
}
async function end(){
 if(s.busy)return
 s.busy=s.enemyTurn=true;$('panel').open=false
 let pain=count(11)*C.thirst
 s.bin.push(...s.hand.splice(0))
 if(pain){let x=target();impact(x,hurt(x,pain),'피해');await wait(C.result)}
 for(let e of [0,1]){
 if(!s.foe[e]||!living().length)continue
 if(!s.hp[s.targets[e]])s.targets[e]=pick(living())
 let [n,h]=pattern(e),i=target(e),all=area(e),actor=e+2
 s.log=intent(e);render()
 if(!h){s.rage+=C.delay;s.log+=curse();render();await wait(C.result);continue}
 if(all)charge(actor)
 else await runTo(actor,i)
 function strike(g){
 if(all)sweep()
 if(g===0){
 see();let v=Math.max(0,C.counter*(s.aw[0]?C.awakeCounter:1)-s.weak[0])
 s.weak[0]=0;damage(e,v);impact(actor,v,'피해',true,0);s.log+=' · 반격 '+v
 }else{
 for(let x of all?living():[i]){
 let v=hurt(x,g==null?n:Math.round(n*C.parry[g]))
 if(e&&s.hp[x])s.weak[x]=C.weak
 impact(x,v,'피해',false,all?null:actor);s.log+=' · 피해 '+v
 }}
 return !s.foe[e]||!(all?living().length:s.hp[i])
 }
 if(ready())await sequence('패링',intent(e),all?null:i,strike,e,all?null:actor)
 else {
 for(let k=0;k<h;k++){
 let delay=(k?(all?C.flurry:C.between):all?C.charge:C.between)/C.speed
 if(!all)fx('cue',center(bodyOf(i)),[{transform:'scale(2)'},{transform:'scale(1)'}],delay)
 await wait(delay);tone(C.tones.hit)
 if(strike(null))break
 }
 await wait(C.trail+C.slide)
 }
 if(all){s.rage=0;$('charge')?.remove()}else await home(actor)
 }
 if(finish())return
 s.aw=s.aw.map(x=>Math.max(0,x-1));s.turn++;s.busy=s.enemyTurn=false;draw()
}


