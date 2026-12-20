let answer=null
const deadline=k=>Math.max(C.minTime,C.deadline*C.ratio**k)
function slow(rate){
 s.rate=rate;s.rateSlow=true
 $('stage').classList.add('slow')
 let settled=document.getAnimations().filter(a=>a.playState==='running')
 for(let a of settled)a.updatePlaybackRate(rate)
 let osc
 if(audio){
 osc=audio.createOscillator()
 let amp=audio.createGain()
 osc.frequency.value=C.tones.bass
 amp.gain.value=C.volume*C.bassVolume
 osc.connect(amp);amp.connect(audio.destination);osc.start()
 }
 return ()=>{
 osc?.stop()
 for(let a of settled)a.updatePlaybackRate(1)
 s.rate=1;s.rateSlow=false;$('stage').classList.remove('slow')
 }
}
async function cue(row,p,span){
 let el=document.createElement('kbd')
 el.id='reaction';el.dataset.code=row[2];el.dataset.span=span
 el.innerHTML='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" pathLength="1"/></svg>'+row[4].toUpperCase()+'<small>'+row[0]+'</small>'
 $('effects').append(el);place(el,p)
 tone(C.tones.tick)
 let result=await new Promise(resolve=>{
 let timer,until
 answer=input=>{
 clearTimeout(timer);answer=null
 resolve(input===null||performance.now()>until?'시간 초과':input===row?'':'방향 오류')
 }
 until=performance.now()+span
 el.querySelector('circle').animate([{strokeDashoffset:0},{strokeDashoffset:1}],{duration:span,fill:'forwards'})
 timer=setTimeout(()=>answer?.(null),Math.ceil(span))
 })
 el.remove();return result
}
async function chainAttack(e,actor,start,total,hit,ultimate=false){
 let targetId=e===null?actor:e+2,hits=0
 $('veil').className='timing'
 modal('<div id="prompt"></div><div id="guide">W A S D　·　방향키도 가능</div>')
 for(let k=0;k<total;k++){
 let z=ultimate||!k?start:((start===3?-1:start)+k)%C.limits.length
 if(e===null)z=k%C.limits.length
 let row=pick(C.arrows),span=deadline(k)
 $('prompt').textContent=(k+1)+' / '+total+'　·　'+(e===null?'피의 맹세':C.parts[z])
 await animatePose(actor,k?'cut':'idle','poised',C.wind)
 let p=locationOf(targetId,z)
 let rate=ultimate?C.ultraRate:C.rates[Math.min(k,C.rates.length-1)]
 let resume=slow(rate)
 animatePose(actor,'poised','near',span/rate)
 let reason=await cue(row,p,span)
 resume()
 if(reason){
 motion[actor]=null;s.log+=' · '+reason+' ('+k+'타)'
 $('prompt').textContent=reason+' · '+k+'타'
 tone(C.tones.hit);await wait(C.result);break
 }
 let slash=fx('slash',p,[{transform:'translateX(-'+C.bladeTravel+'px) scaleX(.1)'},{transform:'translateX('+C.bladeTravel+'px)',opacity:0}],C.follow)
 slash.style.rotate=row[3]+'deg'
 tone(C.tones.swish)
 poses.contact=motion[actor].p
 await animatePose(actor,'contact','cut',C.stop)
 hits++
 let killed=hit(k,z)
 await thaw();await wait(Math.max(C.stop,C.follow-k*C.stepDown))
 if(killed)break
 }
 motion[actor]=null;modal('');$('veil').className=''
 if(hits===total)gain('complete')
 else if(hits>=C.partialHits)gain('partial')
 return hits===total
}
