const {chromium}=require('playwright');
const N=+process.argv[2]||10, profiles=(process.argv[3]||'novice,average,expert').split(','), FILE=process.argv[4]||''+require("path").resolve(__dirname,"../index.html")+'';
const PROF={novice:{p:.25,g:.35,red:.25},average:{p:.45,g:.35,red:.1},expert:{p:.7,g:.25,red:.03}};
(async()=>{const b=await chromium.launch();const out={};
for(const prof of profiles){const runs=[];
 for(let r=0;r<N;r++){
  const p=await b.newPage({viewport:{width:1200,height:760}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(pf=>{window.__simLog=[];window.__sim={log:x=>window.__simLog.push(x),
    hit:({it,dmg,foc,mul,perfX,upcoming,must})=>{
      if(foc<=0)return'none';
      if(it.red)return Math.random()<pf.red?'perfect':'none';
      if(!must){const sorted=[...upcoming].sort((a,b)=>b-a);const thr=sorted[Math.min(foc,sorted.length)-1]??0;if(dmg<thr)return'none'}
      const pp=Math.min(.95,pf.p*mul*Math.sqrt(perfX)),pg=Math.min(1-pp,pf.g*mul);const x=Math.random();return x<pp?'perfect':x<pp+pg?'good':'fail'}}},PROF[prof]);
  await p.goto('file://'+FILE);await p.waitForTimeout(200);
  const res=await p.evaluate(async(pf)=>{
   const Y=window.__Y,q=s=>document.querySelector(s),sleep=ms=>new Promise(r=>setTimeout(r,ms));
   const BLOCKY=c=>{const d=Y.CARDS[c.id];return d.ty==='결계'||/방어도/.test(typeof d.ds==='string'?d.ds:'')};
   const ATK=c=>{const d=Y.CARDS[c.id];return d.ty==='검술'||(/피해/.test(typeof d.ds==='function'?d.ds():d.ds)&&!/잃고/.test(String(d.ds)))};
   q('#tNoPro').click();await sleep(50);q('#sd [data-d]')?.click();
   for(let step=0;step<6000;step++){
    await sleep(0);
    if(q('#again')&&q('#again').offsetParent)break;
    const C=Y.C,G=Y.G;
    if(q('#modal').classList.contains('on')){for(const s of ['#mIn:not([disabled])','#mBox:not([disabled])','#mDrop','#mClose:not([disabled])','#fClose','#dkC']){const el=q(s);if(el){el.click();break}}continue}
    if(C&&q('#combat').classList.contains('on')){
     if(C.busy||C.phase!=='player')continue;
     if(C.gauge>=100&&G.body.length){await Y.useUlt(G.body[G.body.length-1]);continue}
     // target: lowest hp, prefer charging/growing
     const live=C.es.filter(e=>e.hp>0);
     const pri=e=>(Y.intentOf(e).t==='charge'?-100:0)+(e.grow?-20:0)+e.hp;
     const tg=live.slice().sort((a,b)=>pri(a)-pri(b))[0];C.ti=C.es.indexOf(tg);
     // expected incoming
     const m=pf.p*0+pf.g*.5+(1-pf.p-pf.g)*1.5;let hits=[],red=0;
     for(const e of live){if(C.skip||e.skip||e.frozen>=3)continue;const it=Y.intentOf(e);if(it.t!=='atk')continue;const d=Y.dmgOf(e,it.d);for(let k=0;k<it.n;k++){if(it.red)red+=d;else hits.push(d)}}
     hits.sort((a,b)=>b-a);const foc=Y.focusNext();let exp=red;hits.forEach((d,i)=>exp+=i<foc?d*m:d);
     const need=exp-C.blk;
     const hand=C.hand.map((c,i)=>({c,i,d:Y.CARDS[c.id]})).filter(x=>x.d.cost>=0);
     const cost=x=>x.c.free||C.t.allFree?0:Math.max(0,x.d.cost+(x.c.mod||0));
     const ok=hand.filter(x=>cost(x)<=C.en&&!(x.c.id==='jinjeon'&&C.ki<2&&C.en>1)&&!(x.c.id==='naeryak'&&!C.ki)&&!((x.c.id==='c_deal'||x.c.id==='d_burn'||x.c.id==='d_sake')&&G.hp<25));
     let ch=ok.find(x=>cost(x)===0&&!ATK(x.c)&&!BLOCKY(x.c));
     const lethal=tg&&ok.find(x=>ATK(x.c)&&tg.hp+tg.block<=8);
     if(!ch&&need>0&&!lethal)ch=ok.find(x=>BLOCKY(x.c));
     if(!ch)ch=ok.find(x=>x.c.id==='jinjeon'&&C.ki>=2)||ok.find(x=>ATK(x.c));
     if(!ch)ch=ok.find(x=>true);
     if(ch){await Y.play(ch.i);continue}
     await Y.endTurn();continue}
    const h2=(q('#screen h2')||{}).textContent||'';
    const click=s=>{const el=q(s);if(el){el.click();return true}return false};
    if(click('#rpick .card'))continue;if(click('#rsoul'))continue;if(click('#bdem [data-c]'))continue;if(click('#brel [data-r]'))continue;if(click('#bend'))continue;
    if(q('#restGo')){const low=G.hp<G.max*.6;if(low&&click('[data-a="heal"]:not([disabled])'));else if(q('[data-a="fuse"]:not([disabled])')){q('[data-a="fuse"]').click();await sleep(0);const bs=document.querySelectorAll('#modal [data-k]');if(bs.length>=2){bs[0].click();await sleep(0);const bs2=document.querySelectorAll('#modal [data-k]');bs2[1]?.click();await sleep(0);if(!click('#fGo'))click('#fClose')}else click('#fClose');if(q('[data-a="fuse"]:not([disabled])'))click('[data-a="heal"]:not([disabled])')}else if(!click('[data-a="heal"]:not([disabled])'));click('#restGo');continue}
    if(q('#sGo')){for(const bb of [...document.querySelectorAll('#screen [data-b]')].slice(0,2)){bb.click();await sleep(0);if(q('#modal').classList.contains('on'))break}if(q('#modal').classList.contains('on'))continue;click('#sGo');continue}
    if(click('#tGo'))continue;if(click('#evo [data-o]:not([disabled])'))continue;if(click('#eGo:not([hidden])'))continue;if(click('#rnext'))continue;
    const av=[...document.querySelectorAll('.node.av')];if(av.length){const low=G.hp<G.max*.5;const pref=low?['rest','shop','event','treasure','fight','elite']:['elite','fight','event','treasure','shop','rest'];const score=b=>pref.findIndex(t=>b.classList.contains('t-'+t));av.sort((a,b)=>score(a)-score(b));if(G.hp<G.max*.7&&av[0].classList.contains('t-elite')&&av.length>1)av.shift();av[0].click();continue}
    await sleep(5);
   }
   const G=Y.G;return{log:window.__simLog,hp:G?.hp,max:G?.max,end:(q('#screen h2')||{}).textContent,floor:G?.floor,zone:G?.zone,deck:G?.deck.length,body:G?.body,relics:G?.relics};
  },PROF[prof]);
  res.errs=errs;runs.push(res);await p.close();process.stderr.write('.');
 }
 out[prof]=runs;}
require('fs').writeFileSync('/tmp/claude-0/s/554926556236/scratchpad/simres_'+profiles.join('_')+'.json',JSON.stringify(out));
// summary
for(const [prof,runs] of Object.entries(out)){
 const wins=runs.filter(r=>r.log.some(l=>l.keys.includes('amagasa')&&l.result==='win')).length;
 const deaths=runs.filter(r=>r.log.some(l=>l.result==='lose'));
 const fights=runs.flatMap(r=>r.log);
 const byType={};fights.forEach(f=>{const t=f.keys.includes('amagasa')?'boss':['oni','jorogumo'].some(k=>f.keys.includes(k))?'elite':f.keys.length>1||['ittan','chochin'].includes(f.keys[0])?'hard':'easy';(byType[t]=byType[t]||[]).push(f)});
 console.log(`\n== ${prof}: runs ${runs.length}, boss clear ${wins}, deaths ${deaths.length}, errors ${runs.reduce((a,r)=>a+r.errs.length,0)}`);
 console.log(' death at:',deaths.map(r=>{const l=r.log.find(x=>x.result==='lose');return l.keys.join('+')+'@'+l.floor}).join(', '));
 for(const [t,fs] of Object.entries(byType)){const loss=fs.map(f=>f.hpStart-f.hpEnd);const avg=a=>(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1);console.log(` ${t}: n=${fs.length} avgHPloss=${avg(loss)} max=${Math.max(...loss)} avgTurns=${avg(fs.map(f=>f.turns))} focUsed/fight=${avg(fs.map(f=>f.focUsed))} loseRate=${(fs.filter(f=>f.result==='lose').length/fs.length*100).toFixed(0)}%`)}
 console.log(' end hp ratio(survivors):',runs.filter(r=>!r.log.some(l=>l.result==='lose')).map(r=>r.hp+'/'+r.max).join(' '));
 const errs=[...new Set(runs.flatMap(r=>r.errs))];if(errs.length)console.log(' ERR:',errs.slice(0,5));
}
await b.close()})();
