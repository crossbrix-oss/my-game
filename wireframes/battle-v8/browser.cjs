const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
 try{
 const p=await browser.newPage({viewport:{width:1920,height:1080}})
 const gpu=await p.evaluate(()=>{let gl=document.createElement('canvas').getContext('webgl');return gl?.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)})
 console.log(gpu);assert(gpu&&!/swiftshader|software|llvmpipe|basic render/i.test(gpu))
 const errors=[]
 p.on('pageerror',e=>{console.log(e.message,e.stack);errors.push(e.message)})
 p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.log(e.text())}})
 const ev=(f,arg)=>p.evaluate(f,arg),sleep=t=>p.waitForTimeout(t),shot=name=>p.screenshot(process.env.REVIEW_ONLY?{}:{path:'screenshots/'+name+'.png'}),until=f=>p.waitForFunction(f,null,{timeout:6000})
 await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
 await sleep(250);assert.deepEqual(errors,[])
 await shot('opening')
 const setup=(hand,props={})=>ev(([hand,props])=>{
 Object.assign(C,{practice:1,aimAt:0,injury:0,free:false,tips:false},props)
 start();s.hand=hand;s.foe[1]=0;render()
 },[hand,props])
 const dragCard=async(z=3,i=2,snap='')=>{
 let [a,b]=await ev(([i,z])=>[center(document.querySelector('.card')),locationOf(i,z)],[i,z])
 await p.mouse.move(a.x,a.y);await p.mouse.down();await p.mouse.move(b.x,b.y,{steps:5})
 if(snap)await shot(snap)
 await p.mouse.up()
 }
 const idle=()=>until(()=>!s.busy)
 await p.locator('.card').first().hover();await shot('keywords')
 await p.locator('.gauge').first().hover();await shot('gauge')
 await p.locator('.posture').first().hover();await shot('posture')
 assert(await ev(()=>window.evenShuffle===undefined&&window.deal===undefined))
 // 숨 고르기를 끌다가 Enter로 다시 시작하면 같은 칸에 베기가 온다.
 const fixed=await ev(()=>C.fixedOpening)
 await setup([3,29,13,14,4],{practice:4,fixedOpening:true})
 await p.locator('header button').focus()
 await p.locator('.card[data-j="1"]').hover()
 await p.mouse.down();await p.mouse.move(900,350,{steps:5})
 assert(await ev(()=>drag?.ok&&A[drag.id][0]==='숨 고르기'))
 await p.keyboard.press('Enter')
 const handState=()=>ev(()=>[s.energy,s.hand,s.turn])
 const fresh=await handState()
 assert.equal(fresh[1][1],2)
 assert(await ev(()=>!drag))
 await p.mouse.up()
 assert.deepEqual(await handState(),fresh)
 assert(await ev(()=>!s.busy&&!$('ui').inert&&!$('panel').inert))
 await p.locator('.turn button').click()
 await until(()=>s.turn===2&&!s.busy)
 await ev(v=>{C.fixedOpening=v},fixed)
 assert.deepEqual(errors,[]);console.log('restart during drag PASS')
 await setup([2,2],{practice:4})
 await dragCard(1);await idle()
 assert.deepEqual(await ev(()=>[capOf(0,1),s.parts[0][1],s.foe[0]]),[30,3,114])
 await dragCard(1);await idle();await p.locator('.turn button').click();await idle()
 assert.equal(await ev(()=>s.parts[0][1]),3)
 const slide=(k,v)=>p.locator('[data-setting="'+k+'"] input').evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))},v)
 await slide('scalePart',2);await slide('portion',1);await slide('restore',.2)
 assert.deepEqual(await ev(()=>[capOf(0,1),s.parts[0][1],C.portion,C.restore]),[60,6,1,.2])
 await slide('scalePart',1);await slide('portion',.5);await slide('restore',.1)
 for(let z of [0,1,2]){
 await setup([2],{practice:1})
 await ev(z=>{s.parts[0][z]=capOf(0,z)-3;render()},z)
 await dragCard(z,2,z?'':'target')
 await until(()=>!!document.querySelector('.shatter'));await shot('shatter'+z);await idle()
 assert(await ev(z=>broken(0,z)&&s.ki===2,z))
 await p.locator('.gauge.full').hover();await shot('broken'+z)
 await p.locator('.turn button').click()
 if(z===1){
 await until(()=>motion[2]?.to==='raise')
 let blade=()=>ev(()=>bodyOf(2).querySelector('.weapon').getAttribute('d'))
 let before=await blade();await sleep(120);assert.notEqual(await blade(),before)
 }
 if(z===2){await until(()=>motion[2]?.running);await shot('limp')}
 await idle();if(!z)assert(await ev(()=>document.querySelector(".gauge.full").dataset.tip==="기절 해제"));assert(await ev(z=>broken(0,z)&&!s.stun[0],z))
 }
 for(let z of [1,2]){
 await setup([2],{injury:1})
 await ev(z=>{s.aimed=z;render()},z);await shot('warning'+z)
 await p.locator('.turn button').click();await idle()
 assert(await ev(z=>s.wounds[0][z]>s.turn,z))
 await p.locator('[data-tip="다침"]').hover();await shot('wound'+z)
 if(z===1){
 await ev(()=>{s.hand=[2];render()});await dragCard();await idle();assert(await ev(()=>s.foe[0]===116))
 }else assert(await ev(()=>{s.enemyTurn=true;block(0);s.enemyTurn=false;return s.until===105}))
 await ev(()=>{s.hand=[25];render()});await dragCard(3,0);await idle()
 assert(await ev(()=>!s.wounds[0].some(Boolean)));await shot('healed')
 }
 console.log('wounds pass')
 // 한/영 전환은 현재 화살표를 유지하고 조합 중 물리 방향 키는 정답으로 받는다.
 await setup([14]);await dragCard(0);await until(()=>!!answer)
 assert(await ev(()=>{
 const current=answer,arrow=$('reaction')
 const send=init=>dispatchEvent(new KeyboardEvent('keydown',{isComposing:true,...init}))
 for(const init of [{code:'HangulMode',key:'Process'},{key:'HangulMode'},{code:'HangulMode',key:'Unidentified'}]){
 send(init)
 if(!current||answer!==current||$('reaction')!==arrow)return false
 }
 send({code:arrow.dataset.code,key:'Process'})
 return !answer
 }))
 await until(()=>!!answer&&$('prompt').textContent.startsWith('2 /'))
 assert.equal(await ev(()=>s.foe[0]),118)
 await p.keyboard.press('KeyX');await idle()
 assert.deepEqual(errors,[]);console.log('Hangul toggle during chain PASS')
 for(let mode of ['clear','wrong','late']){
 await setup([14]);await dragCard(0)
 for(let k=0;k<(mode==='clear'?6:2);k++){
 await until(()=>!!answer)
 if(!k&&mode==='clear'){await shot('chain');await sleep(420);await shot('ring')}
 assert(await ev(k=>Math.abs(+$('reaction').dataset.span-1300*.85**k)<.001&&s.rate===C.rates[k],k))
 let key=await ev(k=>C.arrows.find(a=>a[2]===$('reaction').dataset.code)[1+k%2],k)
 if(!k||mode==='clear')await p.keyboard.press(key)
 else if(mode==='wrong')await p.keyboard.press('KeyX')
 await until(()=>!answer)
 }
 await idle();await shot(mode);assert.equal(await ev(()=>s.ki),mode==='clear'?2:0);console.log(mode,await ev(()=>s.log))
 assert(await ev(mode=>s.foe[0]===(mode==='clear'?108:118),mode))
 }
 for(let miss of [false,true]){
 await setup([13]);await dragCard(1);await until(()=>!!release)
 await p.keyboard.down('Space')
 if(miss){await sleep(1850);await until(()=>$('prompt').textContent.includes('빗나감'))}
 else await sleep(60)
 await shot(miss?'aim-out':'aim');if(miss)await until(()=>$('prompt').textContent.includes('빗나감'));await p.keyboard.up('Space');await idle()
 console.log(await ev(()=>s.log));assert(await ev(m=>m?s.foe[0]===116:s.parts[0][1]>=4&&s.ki===1,miss))
 await shot(miss?'miss':'hit')
 }
 assert.deepEqual(errors,[])
 for(let id=32;id<=37;id++){
 await setup([id,10])
 await ev(()=>{s.bin=[2,3];s.deck=[1,4,5];render()})
 await dragCard()
 if(id>=36){
 await p.locator('.choices button').first().waitFor()
 await shot('choice'+id);await p.locator('.choices button').first().click()
 }
 await idle()
 let result=await ev(()=>[s.exile,s.hand,s.energy,s.nextEnergy,s.nextDraw])
 console.log(id,result);assert(result[0].includes(id))
 assert.deepEqual(result[1],[[10,5,4],[5],[10],[10],[10,5],[10,2]][id-32])
 if(id===34)assert.deepEqual(result.slice(2),[5,-1,0])
 if(id===35)assert.deepEqual(result.slice(2),[2,1,1])
 await shot('relic'+id)
 }
 for(let good of [true,false]){
 await setup([2],{practice:4})
 await p.locator('.turn button').click()
 await until(()=>motion[2]?.to==='cut')
 await p.waitForFunction(g=>motion[2]?.to==='cut'&&motion[2].begin+motion[2].time-performance.now()<(g?125:49),good,{timeout:2000})
 await p.keyboard.press('Space')
 await until(()=>s.breaks[0]>0||s.hp[0]<48)
 await shot(good?'good':'perfect')
 if(!good){assert.equal(await ev(()=>s.ki),2);await sleep(150);await shot('rebound')}
 console.log(await ev(()=>[s.log,s.breaks[0],audio.state]))
 assert.equal(await ev(()=>s.breaks[0]),good?18:50)
 await idle()
 }
 await setup([20]);await dragCard();await until(()=>!!release)
 await p.mouse.down();await until(()=>$('prompt').textContent.includes('강화'))
 await shot('stable');await p.mouse.up();await idle()
 await p.locator('summary').click();await shot('panel')
 assert.deepEqual(errors,[]);console.log('Chrome PASS')
 await setup([2],{practice:4,aimAt:1,injury:1})
 await ev(()=>{s.aimed=2;s.breaks[0]=C.maxBreak;render()})
 await p.locator('.turn button').click();await idle()
 assert(await ev(()=>s.hp[1]===28&&s.wounds[1][1]>s.turn&&s.breaks[0]===C.maxBreak))
 await shot('rasputin')
 for(let [id,total] of [[4,2],[5,3],[18,8],[21,4],[24,8]]){
 await setup([id,10]);await ev(()=>{s.hp[1]=15;render()});await dragCard(0)
 for(let k=0;k<total;k++){
 await until(()=>!!answer)
 await p.keyboard.press(await ev(()=>$('reaction').dataset.code))
 await until(()=>!answer)
 }
 await idle();assert(await ev(()=>s.chain===1));console.log(id,await ev(()=>s.log))
 }
 await setup([26],{practice:4})
 await dragCard()
 await until(()=>$('prompt')?.textContent.startsWith('♥'))
 await p.keyboard.press('Space');await idle()
 await p.locator('#unit1 .tag').hover()
 assert(await ev(()=>$('hint').textContent.includes('최면')))
 await setup([2],{practice:0,tips:true})
 await p.locator('.turn button').click()
 for(let n of [1,2]){
 await p.waitForFunction(()=>motion[2]?.to==='cut'&&motion[2].begin+motion[2].time-performance.now()<48,null,{timeout:2500})
 await p.keyboard.press('Space')
 await until(()=>s.clashing);await until(()=>!s.clashing)
 }
 await idle();assert(await ev(()=>s.streak===2&&s.breaks[0]===100&&s.hp[0]===48))
 await shot('double');assert.deepEqual(errors,[])
 console.log('Full GPU suite PASS')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
