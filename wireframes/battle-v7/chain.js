let answer=null
async function chainAttack(e,actor,start,total,hit){
 let targetId=e===null?actor:e+2
 $('veil').className='timing'
 modal('<div id="prompt"></div><div id="guide">방향키 또는 W A S D　·　화살표 방향으로 베기</div>')
 for(let k=0;k<total;k++){
 let z=e===null?k%C.limits.length:k===0?start:((start===3?-1:start)+k)%C.limits.length
 let p=locationOf(targetId,z),[glyph,key,letter,angle]=pick(C.arrows)
 let span=Math.max(C.minTime,C.deadline-k*C.shorten)
 $('prompt').textContent=(k+1)+' / '+total+'　·　'+(e===null?'피의 맹세':C.parts[z])
 await animatePose(actor,k?'cut':'idle','raise',C.wind-k*C.stepDown)
 let el=document.createElement('kbd');el.id='reaction';el.textContent=glyph
 $('effects').append(el);place(el,p)
 el.animate([{scale:1.25},{scale:.85}],span)
 animatePose(actor,'raise','near',span)
 tone(C.tones.tick)
 let reason=await new Promise(resolve=>{
 let until=performance.now()+span,timer=setTimeout(()=>answer(null),span)
 answer=input=>{
 clearTimeout(timer);answer=null
 resolve(!input||performance.now()>until?'시간 초과':[key,letter].includes(input)?'':'방향 오류')
 }
 })
 el.remove()
 if(reason){
 s.log+=' · '+reason+' ('+k+'타)';$('prompt').textContent=reason+' · '+k+'타'
 tone(C.tones.hit);await wait(C.result);motion[actor]=null;modal('');$('veil').className='';return false
 }
 let slash=fx('slash',p,[{transform:'translateX(-90px) scaleX(.1)'},{transform:'translateX(90px)',opacity:0}],C.follow)
 slash.style.rotate=angle+'deg'
 tone(C.tones.swish);motion[actor]={p:poses.cut}
 let killed=hit(k,z)
 await wait(C.follow-k*C.stepDown)
 if(killed&&k+1<total){modal('');$('veil').className='';return false}
 }
 motion[actor]=null;modal('');$('veil').className='';return true
}