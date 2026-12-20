function clang(g){
 if(!audio)return
 let scale=g?1:C.intensity,span=g?C.thudTime:C.fade
 if(!scale)return
 for(let hz of g?[C.thud]:C.metal)for(let [k,delay] of (g?[0]:C.echo).entries()){
 let t=audio.currentTime+delay,osc=audio.createOscillator(),amp=audio.createGain()
 osc.type=g?'triangle':'sine';osc.frequency.value=hz*(g?1:C.pitch**(s.streak-1))
 amp.gain.setValueAtTime(C.volume*scale/(1+k)**C.fxStyle.echoDecay,t)
 amp.gain.exponentialRampToValueAtTime(C.quiet,t+span)
 osc.connect(amp);amp.connect(audio.destination);osc.start(t);osc.stop(t+span)
 }
}
async function clash(actor,i,g){
 clang(g)
 let q=g?1:C.intensity,F=C.fxStyle
 if(!q)return
 let el=bodyOf(actor),hero=bodyOf(i),p=center(hero)
 p.x+=F.sparkOffset;p.y-=F.sparkOffset
 let count=g?C.smallSparks:C.sparks,range=(g?C.smallRange:C.sparkRange)*q
 for(let k=0;k<count;k++){
 let a=k*F.turn/count
 fx('spark',p,[{transform:'rotate('+a+'deg) scaleX('+q+')'},{transform:'rotate('+a+'deg) translateX('+range+'px) scaleX(0)',opacity:0}],C.slide)
 }
 if(g){
 el.animate([{translate:C.smallPush+'px'},{translate:'0px'}],C.flash)
 fx('guardText',p,[{opacity:1},{translate:'0 -'+F.guardRise+'px',opacity:0}],C.wave).textContent='막음'
 await wait(C.goodStop);return
 }
 s.clashing=true
 let stop=C.freeze*q,slow=C.slowTime*q
 motion[actor]={p:poses.cut};motion[i]={p:poses.block}
 $('ui').animate([{filter:'grayscale('+q+')'},{filter:'none'}],C.glare)
 fx('white',{x:0,y:0},[{opacity:q},{opacity:0}],C.glare)
 let blade=fx('blade',p,[{scale:'0 1',opacity:q},{scale:'1 1',offset:F.bladePeak},{scale:'1 0',opacity:0}],C.streak)
 blade.style.width=F.bladeLength+'px';blade.style.rotate=F.bladeAngle+'deg'
 let wave=fx('wave',p,[{scale:F.initialWave,opacity:q},{scale:C.shock*q,opacity:0}],C.wave,stop)
 wave.style.width=wave.style.height=F.waveSize+'px'
 $('ui').style.transformOrigin=p.x+'px '+p.y+'px'
 $('ui').animate([{scale:1},{scale:1+C.focusZoom*q,offset:F.zoomPeak},{scale:1}],stop+slow)
 await wait(stop)
 let clone=hero.firstElementChild.cloneNode(true);clone.classList.add('ghost');hero.append(clone)
 clone.animate([{opacity:q},{opacity:0,translate:-F.ghostOffset+'px 0'}],C.ghost).onfinish=()=>clone.remove()
 el.animate([{translate:'0px'},{translate:C.knock*q+'px',rotate:F.tilt*q+'deg'},{translate:'0px',rotate:F.settle*q+'deg'},{rotate:'0deg'}],slow+C.recover)
 await Promise.all([animatePose(actor,'cut','rebound',slow),animatePose(i,'block','flick',slow)])
 s.clashing=false;animatePose(i,'flick','idle',C.recover)
}