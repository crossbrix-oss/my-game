
const unit=i=>$('unit'+i),bodyOf=i=>$('body'+i),hp=i=>i<2?s.hp[i]:s.foe[i-2]
const maxHp=i=>[...C.hp,C.enemy,C.second][i]
const pct=i=>100*hp(i)/maxHp(i)+'%'
const units=[0,1,2,3]
function resultText(id,g){
 if(bad(id))return '사용 불가'
 if(id===3)return ['반격 '+C.counter+' · 간파 +'+C.insight,'피해 절반','피해 ×'+C.parry[2]][g]
 let v=value(id,g)
 return (attacks(id)?'피해 ':id===0||id===7?'방어도 +':'회복 ')+v+
 (id===4?' + '+value(id,g,1):id===2&&!g?' · 간파 +'+C.insight:'')
}
function card(id,j){
 let [title,,fee,n,h,mode]=A[id],k=dirt(),sick=s.hand.filter(bad).length
 let desc=[`동료 한 명<br>방어도 +${n}`,`원귀에게<br>피해 ${n}`,`피해 ${n}<br>완벽 시 간파 +${C.insight}`,'이번 적 턴 패링<br>동료 대신 출전',`피해 ${n} × 2회<br>간파 보유 시 각 ${n*C.critical}`,`간파 전부 소모<br>${s.eye} × ${n} = ${s.eye*n} 피해`,`동료 회복 ${n}<br>덱에 부정 +1`,`도발 · 부정 × ${n}<br>방어도 +${k*n}`,`전체 회복 ${k*n}<br>부정 × ${n}`,`손의 부정 모두 버림<br>${sick} × ${n} 피해`,'사용 불가<br>손패 한 칸 차지',`턴 끝에 대상에게<br>피해 ${C.thirst}`,`손에 있는 동안<br>카드 비용 +${C.tax}`][id]
 let off=bad(id)||cost(id)>s.energy||s.hp[h]===0||id===3&&ready()||id===5&&!s.eye||id===9&&!sick||id===8&&!k

 let guide=bad(id)?'손에 남는 부정':id===0?'아군에게 놓으면 즉시 적용':id===3?'필드에 놓고 적의 타격마다 패링':
 h===1?'세 번째 박동에 한 번 누르기':id===4?'두 원이 겹칠 때마다 한 번씩':'두 원이 겹칠 때 한 번 누르기'
 let owner=bad(id)?'부정':h<0?'공용':h?'라스푸틴':'무사시'
 return `<div data-j="${j}" class="card ${bad(id)?'bad':h<0?'paper':h?'purple':'ink'} ${off?'off':''}">
 <div class="row"><i>${fee===null?'–':cost(id)}</i>${owner}</div>
 <strong>${title}</strong><p>${desc}</p><div>◇　${mode}</div>
 <aside style="${j>=s.hand.length/2?'right':'left'}:103%">
 <b>${mode}　·　${guide}</b>
 ${attacks(id)?'<p>'+name(source(id))+' · 첫 타 약화 −'+s.weak[source(id)]+'</p>':''}
 ${bad(id)||!id?desc:['완벽','좋음','놓침'].map((t,g)=>'<div class="row">'+t+'<span>'+resultText(id,g)+'</span></div>').join('')}
 <hr>간파　패링 성공 또는 완벽 베기로 축적<br>부정　손패를 차지하는 불이익 카드<br>방어도　피해를 먼저 흡수하고 다음 턴 소멸<br>약화　다음 공격의 첫 타 피해 −${C.weak}
 </aside></div>`
}
function statusOf(i){
 if(!hp(i))return '쓰러짐'
 if(i>=2)return i===2?'미룬 분노　'+s.rage:'공격 시 약화　−'+C.weak
 return '방어 '+s.armor[i]+(s.weak[i]?'　약화 −'+s.weak[i]:'')+(s.aw[i]?'　각성 '+s.aw[i]+'턴':'')
}
function actor(i){
 let e=i-2,[n,h]=pattern(e),enemy=i>=2
 let tag=enemy?intent(e)+'　'+(h?n+' × '+h+'　'+(area(e)?'전체':name(target(e))):'분노 +'+C.delay+' · 부정 +1'):
 i?(s.taunt?'도발':'부정 '+dirt()):'간파 '+s.eye+' / '+C.cap+(ready()?' · 패링 대기':'')
 return `<article id="unit${i}" class="${hp(i)?'':'dead'}">
 <div class="tag">${hp(i)?tag:'전투 불능'}</div>
 <div class="space"><div class="body" id="body${i}"><div class="shape"></div></div></div>
 <section><div class="row">${enemy?C.foes[e]:name(i)}<b id="num${i}">${hp(i)} / ${maxHp(i)}</b></div>
 <div class="life"><div class="trail" style="width:${pct(i)}"></div><div class="fill" style="width:${pct(i)}"></div><div class="armor" style="width:${enemy?0:100*s.armor[i]/maxHp(i)}%"></div></div>
 <small id="state${i}">${statusOf(i)}</small></section></article>`
}
function render(){
 $('ui').innerHTML=`<header><strong>새벽닭이 울기 전에</strong><span>제 ${s.turn} 턴　 /　 <b>${s.enemyTurn?'원귀의 차례':'나의 차례'}</b></span>
 <span>뽑을 덱　${s.deck.length}　　 버린 카드　${s.bin.length}　　 부정　${dirt()}</span><button onclick="start()">↻ 다시 시작</button></header>
 <div id="field">${units.map(actor).join('')}<div class="empty">＋　빈자리</div>
 ${area(0)&&s.foe[0]?'<div id="group"></div>':''}</div>
 <div id="msg"><span>${s.log}</span><b>${s.bell?'방울 × '+C.bell+'　':''}카드 드래그　 /　 타이밍은 Space 또는 클릭</b></div>
 <footer><div class="tools"><div class="row">무구　·　신기 <b id="ki">${s.ki} / ${C.need}</b><button ${s.ki<C.need?'disabled':''} onclick="choose('빙의할 동료',possess)">빙의</button></div>${bar(s.ki,C.need)}
 ${['방울 흔들기','소금 뿌리기'].map((v,i)=>`<button class="skill" onclick="skill(${i})" ${s.used[i]||i&&!s.hand.some(bad)?'disabled':''}>${v}　<b>${s.used[i]?'사용함':i?'원':'3박'}</b><br><small>${i?'손의 부정 제거 · 완벽 시 추가 제거':'판정 × '+C.bell+' · 모두 완벽 시 신기 +'+C.gift}</small></button>`).join('')}</div>
 <div id="hand">${s.hand.map(card).join('')}</div>
 <div class="turn">에너지　<b>${s.energy} / ${C.energy}</b><p>${'◆ '.repeat(s.energy)+'◇ '.repeat(C.energy-s.energy)}</p><button onclick="end()">턴 종료　›</button></div></footer>`
 $('ui').inert=!!s.busy;$('panel').inert=!!s.busy
 $('lines').innerHTML=s.foe.map((v,e)=>{
 if(!v||!pattern(e)[1])return ''
 let a=center(unit(e+2).querySelector('.tag')),b=center(area(e)?$('group'):bodyOf(target(e)))
 return `<path stroke="${e?'#ffb79a':'#ffd96b'}" d="M${a.x-110} ${a.y-22} Q${a.x-138} ${a.y-(e?88:58)} ${a.x-218} ${a.y-(e?88:58)} H${b.x+(area(e)?320:e?32:-32)} V${b.y-94}"/>`
 }).join('')
}

function point(x,y){
 let r=$('stage').getBoundingClientRect(),scale=r.width/C.width
 return {x:(x-r.left)/scale,y:(y-r.top)/scale}
}
function center(el){
 let r=el.getBoundingClientRect()
 return point(r.x+r.width/2,r.y+r.height/2)
}
function place(el,p){el.style.left=p.x+'px';el.style.top=p.y+'px';return el}
function fx(cls,p,frames,time,delay=0){
 let el=document.createElement('div');el.className=cls;$('effects').append(el);place(el,p)
 el.animate(frames,{duration:time,delay,fill:'both',easing:'ease-out'}).onfinish=()=>el.remove()
 return el
}
async function runTo(i,d){
 let el=bodyOf(i),x=center(bodyOf(d)).x-center(el).x
 el.style.zIndex='4'
 let to='translateX('+(x-Math.sign(x)*C.reach)+'px)'
 await el.animate([{transform:'none'},{transform:to}],{duration:C.run,easing:'ease-in-out'}).finished
 el.style.transform=to
}
async function home(i){
 let el=bodyOf(i)
 await el.animate([{transform:el.style.transform},{transform:'none'}],C.back).finished
 el.style.transform='';el.style.zIndex=''
}
function charge(i){
 fx('',center(bodyOf(i)),[{transform:'scale(.2)'},{transform:'scale(2)',opacity:.25}],(ready()?C.lead:C.charge)/C.speed).id='charge'
}
function sweep(){fx('band',{x:0,y:C.height/4},[{transform:'translateX(100%)'},{transform:'translateX(-100%)'}],C.sweep)}
function shake(el){
 el.animate([0,1,-1,1,0].map(x=>({translate:x*C.shake+'px'})),{duration:C.flash,delay:C.stop})
}
function impact(i,n,type,perfect=false,from=null){
 let p=center(bodyOf(i)),heal=type==='회복',hit=type==='피해',dir=i<2?-1:1
 let el=unit(i),fill=el.querySelector('.fill'),trail=el.querySelector('.trail')
 $('num'+i).textContent=hp(i)+' / '+maxHp(i);$('state'+i).textContent=statusOf(i)
 if(i<2)el.querySelector('.armor').style.width=100*s.armor[i]/maxHp(i)+'%'
 if(type!=='방어'){
 let first=heal?trail:fill,last=heal?fill:trail
 trail.style.background=heal?'#59ff88':'white'
 first.style.transition='none';first.style.width=pct(i)
 last.style.transition='width '+C.slide+'ms ease '+C.trail+'ms';last.style.width=pct(i)
 if(hit)shake(el.querySelector('.life'))
 }
 if(hit){
 let shape=bodyOf(i).firstElementChild
 shape.animate([{filter:'brightness(5)'},{filter:'none'}],{duration:C.flash,delay:C.stop,fill:'backwards'})
 shape.animate([{translate:dir*C.push+'px'},{translate:'0px'}],{duration:C.slide,delay:C.stop,fill:'backwards'})
 shake(bodyOf(i))
 if(from!=null)bodyOf(from).firstElementChild.animate([{translate:dir*C.push+'px'},{translate:'0px'}],{duration:C.lunge,delay:C.stop,fill:'backwards'})
 fx('burst',p,[{transform:'scale(.6)'},{transform:'scale(1.45)',opacity:0}],C.slide,C.stop)
 }
 if(perfect)shake($('ui'))
 let label=fx('float'+(perfect?' perfect':''),p,[{transform:'translateY(-25px)'},{transform:'translateY(-145px)',offset:.45},{transform:'translateY(-118px)',opacity:0}],C.float,C.stop)
 label.textContent=(hit?'−':'+')+n
 if(!hit)label.style.color=heal?'#63ff9f':'#7bc5ff'
}




