// node checks.cjs  — 화면 없이 동일한 카드와 턴 규칙 시험
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(require('node:path').join(__dirname,f),'utf8')
const config=read('index.html').split('<script>')[1].split('</script>')[0]
const noop=()=>{},el={remove:noop,style:{},classList:{add:noop,remove:noop},firstElementChild:{},querySelectorAll:()=>[],querySelector:()=>({}),lastElementChild:{},replaceChildren:noop}
const ctx={thaw:noop,breakEffect:noop,guides:{},keywordList:noop,poses:{block:[]},motion:[],spot:null,performance:{now:()=>0},addEventListener:noop,showBreak:noop,assert,console,innerWidth:1920,innerHeight:1080,document:{getElementById:()=>el},
 setTimeout:fn=>fn(),render:noop,impact:noop,runTo:noop,home:noop,sweep:noop,unit:()=>el,
 charge:noop,flash:noop,bodyOf:noop,center:()=>({x:0,y:0}),fx:noop,window:{},grade:0}
const sources=Array.from(read('index.html').matchAll(/script src="(.*?)"/g),m=>m[1])
ctx.refs=sources.flatMap(f=>Array.from(read(f).matchAll(/\bC\.(\w+)/g),m=>m[1]))
for(const f of sources)new vm.Script(read(f))
Object.assign(ctx,{resetHints:noop,announce:noop,animatePose:noop,locationOf:()=>({}),fx:()=>({}),bodyOf:()=>el})
el.querySelector=()=>({classList:el.classList})
vm.runInNewContext(config+['cards','rules','parts','parry','aim','relics','finisher'].map(f=>read(f+'.js')).join('\n')+`
async function assault(e){
 let i=target(e)
 for(let k=0;k<pattern(e)[1]&&s.hp[i];k++)resolveStrike(e,i,2,i===0||s.guard,false)
 s.peek[e]=false
}
function showBreak(){}
async function heartbeat(){return grade===0}
async function focusAim(){return {ratio:1,zone:grade===2?-1:1,perfect:!grade}}
async function chainAttack(e,actor,start,n,hit){
 if(grade)return false
 for(let k=0;k<n;k++)if(hit(k,k%3))break
 return true
}
function types(){
 for(let v of [...s.parts.flat(),...s.wounds.flat(),...s.breaks,s.chain,...s.plans.flatMap(turn=>turn.flatMap(row=>Object.values(row)))])assert(Number.isFinite(v)&&v>=0)
 for(let val of [...s.hp,...s.foe,...s.weak,...s.armor,...s.debuff,...s.bleed,s.energy,s.ki,s.eye])assert(Number.isFinite(val)&&val>=0)
 for(let x of [...s.hand,...s.bin,...s.deck,...s.exile])assert(Number.isInteger(x)&&A[x])
 assert(s.hand.length<=C.limit)
}
async function test(){
 for(const k of refs)assert(k in C,k)
 C.fixedOpening=true // 아래 기존 검사는 고정 첫 손패 기준
 for(const key of ['tips','free'])assert.equal(typeof C[key],'boolean')
 for(let [k,[label,min,max,step]] of Object.entries(C.controls))assert(typeof label==='string'&&Number.isFinite(C[k])&&min<=C[k]&&max>=C[k]&&step>0,k)
 assert.equal(new Set(A.map(x=>x[0])).size,A.length)
 for(let [id,[t,q,c,n,h,m,d,a,b]] of A.entries()){
 assert([t,m,d,a,b].every(x=>typeof x==='string'&&x.length))
 assert(n.every(Number.isFinite)&&Number.isInteger(q)&&[-1,0,1].includes(h))
 assert('━↯♥◇–'.includes(m))
 if(bad(id)){assert.equal(c,null);continue}
 assert(Number.isInteger(c))
 if(id>=36)continue
 for(grade of [0,1,2]){
 start();s.hand=[id,10];s.hp=[20,20];s.eye=2;s.deck=[12,11]
 await play(0,0);assert(!s.hand.includes(id),t);types()
 }
 }
 start();assert.equal(s.hand.length,C.draw)
 add(24);add(11);s.foe=[0,1];s.targets=[0,1]
 await end();assert.equal(s.hp[0],C.hp[0]-C.thirst)
 assert.equal(s.hand.length,C.draw+2);assert(s.hand.includes(13)&&s.hand.includes(24))
 while(s.hand.length<C.limit)add(2)
 let n=s.bin.length;take(1);assert.equal(s.bin.length,n+1);types()
 start();s.mark[0]=true;assert.equal(damage(0,4),8);assert.equal(damage(0,4),4)
 start();s.hand=[3,19];s.targets=[1,1];grade=2
 await play(0,0);await play(0,1);assert(s.safe);await end()
 assert.equal(s.hp[1],C.hp[1]);assert(!s.safe)
 start();s.hand=[30,19];await play(0,0);await play(0,0);assert(s.safe)
 start();s.hand=[3];s.turn=4;s.targets=[0,1];s.hp[0]=1;s.foe[1]=0
 await play(0,0);await end();assert.equal(s.hp[0],0);assert.equal(s.hp[1],C.hp[1])
 start();s.hand=[11,12,10];assert.equal(cost(2),2);s.immortal[0]=true;hurt(0,100);assert.equal(s.hp[0],1)
 start();s.hand=[15,16,3];await play(0);await play(0,0);assert(s.wide&&s.peek[0]&&s.eye===1)
 start();grade=0;s.hand=[4];await play(0,0);assert(s.mark[0]&&s.foe[0]===C.enemy-8)
 start();s.hand=[23];await play(0);assert.equal(power(0),C.swift-C.weak);assert.equal(s.debuff[1],2)
 start();s.hand=[14];await play(0,0);assert.equal(s.bleed[0],2);await end();assert.equal(s.bleed[0],1);assert.equal(s.foe[0],C.enemy-14)
 start();s.hand=[5];s.eye=3;await play(0,0);assert.equal(s.eye,1);assert.equal(s.foe[0],C.enemy-48)
 start();s.turn=3;s.hand=[16,3];await play(0,0);await play(0);assert(s.peek[0]);await end();assert(!s.peek[0]);assert.equal(s.turn,4)
 start();s.enemyTurn=true;block(0)
 assert.deepEqual([0,59,60,149,150,499].map(t=>gradeAt(t,true,false)).join(), '0,0,1,1,2,2')
 block(300);assert.equal(s.until,150);block(500);assert.equal(s.until,650)
 assert.equal(gradeAt(501,true,true),2);assert.equal(gradeAt(501,false,false),2)
 s.guard=true;s.wide=true;block(1000);assert(!s.wide);assert.equal(s.until,1315)
 start();s.hand=[2];s.breaks[0]=C.maxBreak;s.chain=2;await play(0,0)
 assert.equal(s.foe[0],C.enemy-16);assert.equal(s.breaks[0],24);assert.equal(s.chain,2)
 start();s.hand=[34,35];await play(0);assert.equal(s.energy,5);await play(0);draw()
 assert.equal(s.energy,3);assert.equal(s.hand.length,C.draw+1);assert.equal(s.exile.length,2)
 start();s.hand=[2];await play(0,0,3);assert.equal(s.breaks[0],9)
 start();s.hand=[2];s.aimed=1;resolveStrike(1,0,2,true,false);assert.equal(s.wounds[0][1],0)
 start();s.aimed=1;resolveStrike(0,0,1,true,false);assert.equal(s.wounds[0][1],0)
 resolveStrike(0,0,2,true,false);assert(armDamage(0,10)===7);s.turn+=3;assert.equal(armDamage(0,10),10)
 start();s.parts[0][2]=capOf(0,2);assert.equal(actualPattern(0,2),4)
 start();s.aimed=2;assert.equal(aimedPart(1),1);assert.equal(aimedPart(0),2)
 start();s.breaks[0]=C.maxBreak;s.mark[0]=true;s.hand=[13];grade=2;await play(0,0)
 assert.equal(s.foe[0],C.enemy-4);assert.equal(s.breaks[0],C.maxBreak);assert(s.mark[0])
 for(let [k,[x,y]] of C.boxes.entries())assert.equal(zoneAt(x,y),k)
 assert.equal(zoneAt(200,200),-1)
 for(let row of C.arrows)assert.equal(row.length,6)
 for(let row of C.boxes)assert(row.length===4&&row.every(Number.isFinite))
 start();assert.equal(capOf(0,1),30);assert.equal(capOf(1,0),24)
 buildPart(0,1,10);assert.equal(s.parts[0][1],5);restoreParts();assert.equal(s.parts[0][1],2)
 buildPart(0,1,8,true);assert.equal(s.parts[0][1],8)
 C.lastBoost=false;buildPart(0,1,8,true);assert.equal(s.parts[0][1],12)
 buildPart(0,1,50);restoreParts();assert.equal(s.parts[0][1],30);assert.equal(s.ki,2)
 start();s.hand=[10];s.bin=[11];s.deck=[12];saint(39,false);assert.equal(dirt(),0);assert.equal(s.foe[1],42)
 s.ki=9;gain('parry');assert.equal(s.ki,10);s.foe=[0,0];finish();assert.equal(s.ki,0)
 // 재현 (2026-12-21 "덱들이 너무 몰려서 나오는거 같아"): 고르게 섞으면 첫 손패에 두 영웅 카드가 함께 나온다
 C.fixedOpening=false;C.evenShuffle=true;let lopsided=0
 for(let n=0;n<500;n++){start();let who=s.hand.map(i=>A[i][4]);if(!who.includes(0)||!who.includes(1))lopsided++}
 assert(lopsided<25,'한 영웅만 나온 첫 손패 '+lopsided+'/500')
 let pile=[2,2,6,10,30],dealt=deal(pile);assert.equal(pile.length,0);assert.deepEqual([...dealt].sort(),[10,2,2,30,6].sort())
 console.log('PASS',A.length,'card schemas, state types, turn and status checks')
}
test()`,ctx).catch(e=>{console.error(e);process.exitCode=1})
