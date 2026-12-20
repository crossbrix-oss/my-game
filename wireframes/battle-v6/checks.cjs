// node checks.cjs  — 화면 없이 동일한 카드와 턴 규칙 시험
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(require('node:path').join(__dirname,f),'utf8')
const config=read('index.html').split('<script>')[1].split('</script>')[0]
const noop=()=>{},el={remove:noop,style:{},classList:{add:noop,remove:noop},firstElementChild:{},querySelector:()=>({}),lastElementChild:{},replaceChildren:noop}
const ctx={poses:{block:[]},motion:[],spot:null,performance:{now:()=>0},addEventListener:noop,showBreak:noop,assert,console,innerWidth:1920,innerHeight:1080,document:{getElementById:()=>el},
 setTimeout:fn=>fn(),render:noop,impact:noop,runTo:noop,home:noop,sweep:noop,unit:()=>el,
 charge:noop,flash:noop,bodyOf:noop,center:noop,fx:noop,window:{},grade:0}
const refs=['stage.js','input.js','dev.js','rules.js','figure.js','parry.js','challenge.js'].flatMap(f=>Array.from(read(f).matchAll(/\bC\.(\w+)/g),m=>m[1]))
ctx.refs=refs
for(const f of ['stage.js','input.js','dev.js','figure.js','parry.js','challenge.js'])new vm.Script(read(f))
vm.runInNewContext(config+read('cards.js')+read('rules.js')+read('parry.js')+read('challenge.js')+`
C.qte=false
async function assault(e){
 let i=target(e)
 for(let k=0;k<pattern(e)[1]&&s.hp[i];k++)resolveStrike(e,i,2,i===0||s.guard,false)
 s.peek[e]=false
}
function animatePose(){}
function showBreak(){}

async function sequence(m,t,hit,e,actor,id){
 let r=[],n=m==='◇'?pattern(e)[1]:id===4?2:id===18?8:1
 Object.assign(r,{total:n,count:18,ratio:.82})
 for(let k=0;k<n;k++){r.push(grade);if(hit(grade,k,r))break}
 return r
}
function types(){
 for(let v of [...s.breaks,s.chain,...s.plans.flatMap(turn=>turn.flatMap(row=>Object.values(row)))])assert(Number.isFinite(v)&&v>=0)
 for(let val of [...s.hp,...s.foe,...s.weak,...s.armor,...s.debuff,...s.bleed,s.energy,s.ki,s.eye])assert(Number.isFinite(val)&&val>=0)
 for(let x of [...s.hand,...s.bin,...s.deck])assert(Number.isInteger(x)&&A[x])
 assert(s.hand.length<=C.limit)
}
async function test(){
 for(const k of refs)assert(k in C,k)
 for(const key of ['strict','greed','qte','defend'])assert.equal(typeof C[key],'boolean')
 for(let [k,[label,min,max,step]] of Object.entries(C.controls))assert(typeof label==='string'&&Number.isFinite(C[k])&&min<=C[k]&&max>=C[k]&&step>0,k)
 assert.equal(new Set(A.map(x=>x[0])).size,A.length)
 for(let [id,[t,q,c,n,h,m,d,a,b]] of A.entries()){
 assert([t,m,d,a,b].every(x=>typeof x==='string'&&x.length))
 assert(n.every(Number.isInteger)&&Number.isInteger(q)&&[-1,0,1].includes(h))
 assert('●━≡⇄♥◇–'.includes(m))
 if(bad(id)){assert.equal(c,null);continue}
 assert(Number.isInteger(c))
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
 start();s.hand=[5];s.eye=3;await play(0,0);assert.equal(s.eye,1);assert.equal(s.foe[0],C.enemy-32)
 start();s.turn=3;s.hand=[16,3];await play(0,0);await play(0);assert(s.peek[0]);await end();assert(!s.peek[0]);assert.equal(s.turn,4)
 start();s.enemyTurn=true;block(0)
 assert.deepEqual([0,59,60,149,150,499].map(t=>gradeAt(t,true,false)).join(), '0,0,1,1,2,2')
 block(300);assert.equal(s.until,150);block(500);assert.equal(s.until,650)
 assert.equal(gradeAt(501,true,true),2);assert.equal(gradeAt(501,false,false),2)
 s.guard=true;s.wide=true;block(1000);assert(!s.wide);assert.equal(s.until,1315)
 start();s.hand=[2];s.breaks[0]=C.maxBreak;s.chain=2;await play(0,0)
 assert.equal(s.foe[0],C.enemy-16);assert.equal(s.breaks[0],0);assert.equal(s.chain,3)
 for(let i=0;i<100;i++){let z=gamble();assert(z[0][1]<z[1][0]&&z[1][1]<1);assert.equal(zoneGrade(z[1][0],z),1)}
 console.log('PASS',A.length,'cards, data types, three grades, turn and status checks')
}
test()`,ctx).catch(e=>{console.error(e);process.exitCode=1})
