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
 
 const setup=(hand,props={})=>ev(([hand,props])=>{
 Object.assign(C,{practice:1,aimAt:0,injury:0,free:false,tips:false},props)
 start();s.hand=hand;s.foe[1]=0;render()
 },[hand,props])
 const dragCard=async(z=3,i=2,snap='')=>{
 let [a,b]=await ev(([i,z])=>[center(document.querySelector('.ultimate.ready')),locationOf(i,z)],[i,z])
 await p.mouse.move(a.x,a.y);await p.mouse.down();await p.mouse.move(b.x,b.y,{steps:5})
 if(snap)await shot(snap)
 await p.mouse.up()
 }
 const idle=()=>until(()=>!s.busy)
 const fill=async()=>{await p.locator('summary').click();await p.locator('#fillKi').click()}
 await setup([14],{keys:true})
 const sequence=async(mode,n)=>{
 await ev(()=>{window.savedRandom=Math.random;let k=0;Math.random=()=>((k++%4)+.1)/4})
 await dragNormal()
 for(let k=0;k<n;k++){
 await until(()=>!!answer)
 const r=await ev(()=>C.arrows.find(r=>r[2]===$('reaction').dataset.code))
 console.log(mode,r[2])
 if(mode==='physical'||mode==='arrow')await p.keyboard.press(r[mode==='physical'?2:1])
 else await ev(key=>window.dispatchEvent(new KeyboardEvent('keydown',{key})),mode==='upper'?r[4].toUpperCase():r[mode==='jamo'?5:4])
 await until(()=>!answer)
 }
 if(n===3){await until(()=>!!answer);await p.keyboard.press('x')}
 await idle();await ev(()=>{Math.random=window.savedRandom})
 assert.equal(await ev(()=>s.ki),n===3?1:2)
 }
 const dragNormal=async()=>{
 let [a,b]=await ev(()=>[center(document.querySelector('.card')),locationOf(2,0)])
 await p.mouse.move(a.x,a.y);await p.mouse.down();await p.mouse.move(b.x,b.y,{steps:5});await p.mouse.up()
 }
 for(let mode of ['jamo','physical','arrow','upper','lower']){
 await setup([14]);await sequence(mode,6)
 if(mode==='jamo')await shot('jamo')
 }
 await setup([14]);await sequence('partial',3)
 await setup([2,4],{keys:false});await ev(()=>{$('keyLog').textContent=''})
 await ev(()=>{s.energy=0;render()})
 await fill();await shot('ready')
 await dragCard(0)
 await until(()=>!!document.querySelector('.fusion'));assert(await ev(()=>!!document.querySelector('.fusion .weapon').getAttribute('d')));await sleep(360);await shot('cutin')
 for(let k=0;k<8;k++){
 await until(()=>!!answer)
 assert(await ev(k=>s.rate===.09&&Math.abs(+$('reaction').dataset.span-Math.max(400,1300*.85**k))<.01,k))
 if(!k)await shot('musashi')
 await p.keyboard.press(await ev(()=>$('reaction').dataset.code));await until(()=>!answer)
 }
 await idle();await shot('eight')
 assert.deepEqual(await ev(()=>[s.foe[0],broken(0,0),s.energy,s.ki]),[66,true,0,0])
 for(let ok of [true,false]){
 await setup([10,2],{cut:ok?1000:0,practice:4})
 await ev(()=>{s.hp=[10,10];s.foe[1]=60;s.deck=[11,3];s.bin=[12,4];s.energy=0;render()})
 await fill()
 let [a,b]=await ev(()=>[center(document.querySelectorAll('.ultimate')[1]),center(bodyOf(0))])
 await p.mouse.move(a.x,a.y);await p.mouse.down();await p.mouse.move(b.x,b.y,{steps:5});await p.mouse.up()
 if(ok){await until(()=>!!document.querySelector('.fusion'));await sleep(400);await shot('saint-cut')}
 await until(()=>$('prompt')?.textContent.startsWith('♥'))
 if(ok)await p.keyboard.press('Space')
 await shot('heart');await idle();await shot(ok?'saint':'saint-base')
 assert.deepEqual(await ev(()=>[s.hp,s.foe,s.ki,s.energy,dirt(),s.exile,s.immortal]),[[24,23],ok?[93,33]:[102,42],0,0,0,[10,11,12],[true,true]])
 await ev(()=>{s.hp[0]=1;s.foe[1]=0;render()})
 await p.locator('.turn button').click();await idle()
 assert(await ev(()=>s.hp[0]===1&&!s.immortal[0]))
 }
 await setup([2],{practice:4})
 await p.locator('.turn button').click()
 await until(()=>motion[2]?.to==='cut'&&motion[2].begin+motion[2].time-performance.now()<50)
 await ev(()=>dispatchEvent(new KeyboardEvent('keydown',{code:'Space',key:'Process',isComposing:true})))
 await idle();assert.equal(await ev(()=>s.ki),2)
 assert.deepEqual(errors,[]);console.log('special PASS')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
