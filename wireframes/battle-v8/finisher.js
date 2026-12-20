const reasons={parry:'완벽 패링',complete:'연쇄 완료',partial:'연쇄',break:'부위 파괴',aim:'조준 명중'}
function gain(key){
 if(s.using)return
 let n=Math.min(C.need-s.ki,C.rewards[key])
 if(!n)return
 s.ki+=n
 $('special').innerHTML=slots()
 let [x,y]=C.kiPoint
 fx('earned',{x,y:y-$('effects').querySelectorAll('.earned').length*C.rise},[{translate:'0 0'},{translate:'0 -'+C.rise+'px',opacity:0}],C.kiLife).textContent=reasons[key]+'　신기 +'+n
}
function slots(){
 return `<div class="row"><span data-tip="필살 칸">필살 칸</span><b data-tip="신기">신기　${s.ki} / ${C.need}</b></div>
 <div class="pair">${C.finishers.map(id=>{
 let [title,,fee,,h,m,t,desc,reward]=A[id],ready=s.hp[h]&&s.ki===C.need
 return `<div class="ultimate ${ready?'ready':'off'}" data-id="${id}" style="--charge:${s.ki/C.need}turn">
 <div><small>${h?'라스푸틴':'무사시'}　·　${fee}</small><em>${m}</em><strong>${title}</strong>
 <small>${!s.hp[h]?'전투 불능':h?'전장 전체':'적 부위 선택'}</small></div>
 <aside><b>${title}</b><br>${desc}<br>${reward}<br>${guides[m]}${keywordList(desc)}</aside></div>`
 }).join('')}</div><small>↯ WASD　·　◇ Space　·　♥ 마지막 박동</small>`
}
async function cutIn(h,title){
 if(!C.cut)return
 paint(h,poses.idle)
 $('veil').className='inkwash'
 modal(`<div class="fusion"><svg viewBox="-90 -100 180 220"><path fill="#22292b" d="M-20 -71Q0 -99 20 -71L15 -44 25 -34 79 2 57 39 29 12 51 98H-51L-29 12 -57 39 -79 2 -25 -34 -15 -44Z"/><path stroke="#b53f30" stroke-width="7" d="M-24 6H24"/><path stroke="#3f858e" stroke-width="8" d="M-19 -36L14 5"/></svg>${bodyOf(h).firstElementChild.outerHTML}</div><h2>${title}</h2>`)
 tone(C.tones.bell)
 await Promise.all([...document.querySelectorAll('.fusion svg')].map((el,i)=>el.animate([{translate:(i?'':'-')+'100%',opacity:0},{translate:'0%',opacity:1},{translate:'0%',opacity:1}],C.cut).finished))
 modal('');$('veil').className=''
}
function saint(id,perfect){
 let [percent,power,mult]=A[id][3],n=dirt()
 for(let i of living()){
 let old=s.hp[i];heal(i,Math.round(C.hp[i]*percent/100));mend(i);s.immortal[i]=true
 impact(i,s.hp[i]-old,'회복',perfect)
 }
 for(let pile of ['hand','deck','bin']){
 s.exile.push(...s[pile].filter(bad));s[pile]=s[pile].filter(x=>!bad(x))
 }
 let v=n*power*(perfect?mult:1)
 sweep()
 for(let e of enemies())impact(e+2,damage(e,v,false),'피해',perfect)
 s.log+=' · 부정 '+n+'장 소멸 · 전체 피해 '+v+(perfect?' · 박동 성공':'')
}
async function specialMove(id,e,z){
 let [title,,,[base,total,partMult,finalMult],h]=A[id]
 if(s.busy||!s.hp[h]||s.ki<C.need)return
 s.using=s.busy=true;s.ki=0;s.log=title;render()
 await cutIn(h,title)
 if(h)saint(id,await heartbeat(id))
 else{
 await runTo(h,e+2)
 await chainAttack(e,h,z,total,(k,zone)=>{
 let last=k+1===total,v=damage(e,base*(last?finalMult:1),false)
 buildPart(e,zone,v,last,partMult)
 impact(e+2,v,'피해',last,h);s.log+=' · '+v
 return !s.foe[e]
 },true)
 await home(h)
 }
 await wait(C.slide)
 s.using=s.busy=false;finish()
}
