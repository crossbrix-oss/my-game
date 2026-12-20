const randomBetween=(low,high)=>low+(high-low)*Math.random()
function plan(){s.plans=s.foe.map((_,e)=>makePlan(e))}
function makePlan(e){
 let k=pat(e),vary=n=>Math.round(randomBetween(n-C.variance,n+C.variance))
 return Array.from({length:pattern(e)[1]},()=>({
 lift:vary(C.lift[k])*(broken(e,2)?C.slow:1),swing:vary(C.swing[k]),pause:k===1?randomBetween(...C.pause):0,
 fake:k===2?vary(C.lower):0
 }))
}
function forecast(e){
 return s.plans[e].map(({lift,swing,pause,fake},k)=>
 Math.round((lift+swing+pause+(fake?lift+fake+C.retry:0)+(k?C.recover:0))/C.speed)).join(' → ')+' ms'
}
function block(now){
 if(s.clashing||!s.enemyTurn||!s.hp[0]||now<s.unlock)return
 let scale=(s.wounds[0][2]>s.turn?C.narrow:1)*(s.guard?C.stance:1)*(s.wide?C.wide:1)
 s.wide=false;s.until=now+C.window*scale;s.gold=now+C.prime*scale;s.unlock=s.until+C.gap
 motion[0]={p:poses.block,parrying:true}
}
addEventListener('pointerdown',e=>{if(!e.button)block(performance.now())})
function gradeAt(now,eligible,grab){
 return !eligible||grab||now>=s.until?2:now<s.gold?0:1
}
function showBreak(e){
 if(s.breaks[e])announce('흐트러짐')
 $('stagger'+e).textContent=s.breaks[e]
 $('balance'+e).style.width=100*s.breaks[e]/C.maxBreak+'%'
 $('state'+(e+2)).innerHTML=statusOf(e+2)
}
function resolveStrike(e,i,g,eligible,grab){
 let actor=e+2,n=power(e),v=0
 let result=grab?'잡힘':!eligible?'피격':g===2&&performance.now()<s.unlock?'실패 · 빈틈':['완벽','좋음','실패'][g]
 if(g!==0){
 v=hurt(i,g===2&&eligible&&!grab&&s.safe?0:Math.round(n*C.parry[g]))
 if(e&&s.hp[i])s.weak[i]=C.weak
 if(g===2&&e===0&&s.aimed&&s.hp[i])wound(i,aimedPart(i))
 impact(i,v,'피해',false,null,g===1)
 }
 if(g===2)tone(C.tones.hit)
 if(g)s.streak=0
 s.log=intent(e)+' · '+result+' · 피해 '+v
 if(g<2){
 if(!g||s.guard)see()
 if(!g){gain(C.spirit);s.streak++}
 s.breaks[e]=Math.min(C.maxBreak,s.breaks[e]+C.stagger[g]);showBreak(e)
 if(s.guard){
 let [,base,mult]=A[3][3],amount=damage(e,armDamage(0,Math.max(0,base*(g?1:mult*(s.aw[0]?C.awakeCounter:1))-s.weak[0])))
 s.weak[0]=0;impact(actor,amount,'피해',false,null,true);s.log+=' · 반격 '+amount
 }
 }
 $('msg').firstElementChild.textContent=s.log
 unit(0).querySelector('.tag').textContent='간파 '+s.eye+' / '+C.cap
}
function defenderFor(e){
 return target(e)===1&&ready()&&pat(e)!==3?0:target(e)
}
async function assault(e){
 let i=target(e),actor=e+2,grab=pat(e)===3
 let defender=defenderFor(e),cover=i!==defender
 let eligible=defender===0&&!grab
 s.log=intent(e);s.activeEnemy=e;render()
 if(cover){
 let el=bodyOf(0),x=center(bodyOf(1)).x-center(el).x+C.cover
 motion[0]={running:true}
 await el.animate([{translate:'0px'},{translate:x+'px'}],C.run).finished
 el.style.translate=x+'px';motion[0]=null
 }
 await runTo(actor,defender,cover?[1]:[])
 let el=bodyOf(actor)
 el.classList.toggle('grab',grab)
 let alreadyDown=s.breaks[e]>=C.maxBreak
 for(let {lift,swing,pause,fake} of s.plans[e]){
 if(!s.hp[defender]||!s.foe[e]||!alreadyDown&&s.breaks[e]>=C.maxBreak)break
 const move=(a,b,t)=>animatePose(actor,a,b,t/C.speed)
 tone(C.tones.lift);await move('watch','raise',lift)
 if(fake){
 await move('raise','watch',fake);await wait(C.retry/C.speed)
 tone(C.tones.lift);await move('watch','raise',lift)
 }
 if(pause)await wait(pause/C.speed)
 tone(C.tones.swish);await move('raise','cut',swing)
 let g=gradeAt(performance.now(),eligible,grab)
 resolveStrike(e,defender,g,eligible,grab)
 if(g<2)await clash(actor,defender,g)
 await move(!g&&C.intensity?'rebound':'cut','watch',C.recover)
 }
 el.classList.remove('grab')
 s.peek[e]=s.taunt[e]=false
 await home(actor);s.activeEnemy=null
 if(cover){
 let hero=bodyOf(0)
 motion[0]={running:true}
 await hero.animate([{translate:hero.style.translate},{translate:'0px'}],C.back).finished
 hero.style.translate='';motion[0]=null
 }
}
