
const unit=i=>$('unit'+i),bodyOf=i=>$('body'+i),hp=i=>i<2?s.hp[i]:s.foe[i-2]
const maxHp=i=>[...C.hp,C.enemy,C.second][i]
const pct=i=>100*hp(i)/maxHp(i)+'%'
const units=[0,1,2,3]
let spot=null
function focus(ids){spot=ids;for(let i of units)unit(i).classList.toggle('rest',!!ids&&!ids.includes(i));$('field').classList.toggle('spot',!!ids)}
function actor(i){
 let e=i-2,[n,h]=pattern(e),enemy=i>=2
 let tag=enemy?intent(e)+'　'+power(e)+' × '+h+'　'+name(target(e)):
 i?(s.taunt.some(Boolean)?'최면':'부정 '+dirt()):'간파 '+s.eye+' / '+C.cap+(ready()?' · 패링 대기':'')
 return `<article id="unit${i}" class="${hp(i)?'':'dead'} ${spot&&!spot.includes(i)?'rest':''}">
 <div class="tag">${hp(i)?tag:'전투 불능'}</div>
 <div class="space"><div class="body" id="body${i}">${figure(i)}</div></div>
 <section><div class="row">${enemy?C.foes[e]:name(i)}<b id="num${i}">${hp(i)} / ${maxHp(i)}</b></div>
 <div class="life"><div class="trail" style="width:${pct(i)}"></div><div class="fill" style="width:${pct(i)}"></div><div class="armor" style="width:${enemy?0:100*s.armor[i]/maxHp(i)}%"></div></div>
 ${enemy?`<div class="balance"><div id="balance${e}" style="width:${100*s.breaks[e]/C.maxBreak}%"></div></div>`:'<div class="spacer"></div>'}
 <small id="state${i}">${statusOf(i)}</small></section></article>`
}
function render(){
 $('ui').innerHTML=`<header><strong>새벽닭이 울기 전에</strong><span>제 ${s.turn} 턴　 /　 <b>${s.enemyTurn?'원귀의 차례':'나의 차례'}</b></span>
 <span>뽑을 덱　${s.deck.length}　　 버린 카드　${s.bin.length}　　 부정　${dirt()}</span><button onclick="start()">↻ 다시 시작</button></header>
 <div id="field" class="${spot?'spot':''}">${units.map(actor).join('')}<div class="empty">＋　빈자리</div>
 ${area(0)&&s.foe[0]?'<div id="group"></div>':''}</div>
 <div id="msg"><span>${s.log}</span><b>${s.enemyTurn?'적 턴 · Space = 막기':`기세 ${s.chain}　 ·　${s.bell?'방울 × '+C.bell+'　':''}카드 드래그　 /　 ${s.link?'다음 카드 연계':'카드 기호에 맞춰 입력'}`}</b></div>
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
async function runTo(i,d,more=[]){
 focus([i,d,...more])
 let el=bodyOf(i),x=center(bodyOf(d)).x-center(el).x
 motion[i]={running:true};el.style.zIndex='4'
 let to='translateX('+(x-Math.sign(x)*C.reach)+'px)'
 await el.animate([{transform:'none'},{transform:to}],{duration:C.run,easing:'ease-in-out'}).finished
 el.style.transform=to;motion[i]=null
}
async function home(i){
 motion[i]={running:true}
 let el=bodyOf(i)
 await el.animate([{transform:el.style.transform},{transform:'none'}],C.back).finished
 el.style.transform='';el.style.zIndex=''
 motion[i]=null;focus(null)
}

function sweep(){fx('band',{x:0,y:C.height/4},[{transform:'translateX(100%)'},{transform:'translateX(-100%)'}],C.sweep)}
function shake(el){
 el.animate([0,1,-1,1,0].map(x=>({translate:x*C.shake+'px'})),{duration:C.flash,delay:C.stop})
}
function impact(i,n,type,perfect=false,from=null){
 let p=center(bodyOf(i)),heal=type==='회복',hit=type==='피해',dir=i<2?-1:1
 let el=unit(i),fill=el.querySelector('.fill'),trail=el.querySelector('.trail')
 $('num'+i).textContent=hp(i)+' / '+maxHp(i);$('state'+i).innerHTML=statusOf(i)
 if(i<2)el.querySelector('.armor').style.width=100*s.armor[i]/maxHp(i)+'%'
 if(type!=='방어'){
 let first=heal?trail:fill,last=heal?fill:trail
 trail.style.background=heal?'#59ff88':'white'
 first.style.transition='none';first.style.width=pct(i)
 last.style.transition='width '+C.slide+'ms ease '+C.trail+'ms';last.style.width=pct(i)
 if(hit)shake(el.querySelector('.life'))
 }
 if(hit){
 if(n>0)motion[i]={hit:performance.now()+rig.hit}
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




const guides={'●':'원이 겹칠 때 한 번','━':'길게 눌렀다가 목표 칸에서 떼기','≡':'빠르게 연타!','⇄':'원이 겹칠 때 빛나는 키 누르기','♥':'세 번째 박동에 한 번','◇':'적 턴에 Space 또는 클릭 · 잡기 제외','–':'필드에 놓으면 즉시 발동'}
function card(id,j){
 let [title,,fee,,h,m,t,desc,reward]=A[id],off=blocked(id)
 if(id===13&&C.greed)desc='보존. 초록 '+A[id][3][0]+' · 노랑 '+A[id][3][1]+' · 넘침 '+A[id][3][2]
 if(id===20&&C.greed)desc=desc.replace('박동이 멎는 순간','목표 칸에서')
 if(id===11)desc+=' '+C.thirst
 if(id===12)desc+=' +'+C.tax
 let owner=bad(id)?'부정':h<0?'공용':h?'라스푸틴':'무사시'
 let hand=s.hand.length,pos=j-(hand-1)/2,dx=Math.min(225,900/Math.max(1,hand-1))
 let fan=hand>C.draw?pos:0
 return `<div data-j="${j}" style="left:${455+pos*dx}px;--tilt:${fan*1.45}deg;top:${fan*fan}px" class="card ${hand>C.draw?'crowded':''} ${bad(id)?'bad':h<0?'paper':h?'purple':'ink'} ${off?'off':''}">
 <div class="row"><em>${m}</em><i>${fee===null?'–':cost(id)}</i>${owner}</div>
 <strong>${title}</strong><p>${desc}</p><small>${off||(id===19&&linked(h)?'연계 가능':t)}</small>
 <aside style="${pos>=0?'right':'left'}:103%">
 <b>${m}　${bad(id)?off:id===27?'다섯 번째 박동에 한 번':ally(id)&&m==='–'?'아군에게 놓으면 즉시 적용':guides[m]}</b>
 <p>${t} · ${desc}</p>${reward==='–'?'':'완벽　'+reward}
 <hr>간파 ${s.eye} / ${C.cap}　·　부정 ${dirt()}장<br>보존은 다음 턴에도 남습니다.<br>연계는 다른 영웅 직후 또는 잇는 부적 직후 발동합니다.
 </aside></div>`
}
function statusOf(i){
 if(!hp(i))return '쓰러짐'
 let e=i-2,tags=[]
 function tag(v,k,msg){if(v)tags.push(`<span title="${msg}">${k}</span>`)}
 if(i<2){
 tag(s.armor[i],'방어 '+s.armor[i],'다음 턴 전까지 피해를 먼저 흡수')
 tag(s.immortal[i],'불사','이번 턴 체력 1 유지')
 tag(s.weak[i],'약화','다음 첫 타 −'+C.weak)
 tag(s.aw[i],'각성 '+s.aw[i],'남은 빙의 턴')
 tag(!i&&s.safe,'연계','패링 실패 피해 0')
 tag(!i&&s.wide,'확장','다음 패링 판정 확대')
 }else{
 tag(s.breaks[e],s.breaks[e]>=C.maxBreak?'무너짐 · 피해 ×2':'흐트러짐 '+s.breaks[e],'가득 차면 다음 공격 치명타')
 tag(s.debuff[e],'약화 '+s.debuff[e],'주는 피해 −'+C.weak+' · 남은 턴')
 tag(s.mark[e],'표식','다음 피해 +'+C.mark+' 후 소멸')
 tag(s.bleed[e],'출혈 '+s.bleed[e],'턴 끝에 수치만큼 피해 후 1 감소')
 tag(s.taunt[e],'최면','다음 단일 공격은 라스푸틴')
 if(s.peek[e])tag(true,forecast(e),'다음 공격까지의 간격')
 }
 return tags.join(' ')||(i<2?'방어 0':e?'공격 시 약화':'흐트러짐 '+s.breaks[e])
}
