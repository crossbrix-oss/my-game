function sampleAim(ms,part,single){
 let ratio=Math.min(1,ms/C.hold),u=Math.sin(ms/C.cycleX),v=Math.sin(ms/C.cycleY)
 let [a,b]=C.boxes[part]
 let x=single?a+u*C.shakeX*ratio:u*C.shakeX,y=single?b+v*C.shakeY*ratio:0
 let zone=single?zoneAt(x,y):-1,stable=single?zone>=0:Math.abs(u)<=C.stable
 return {x,y,ratio,zone,stable,perfect:ratio>=C.full&&stable}
}
function focusAim(id,e,part,actor){
 return new Promise(resolve=>{
 let single=id===13,body=bodyOf(single?e+2:actor),p=center(body),down=null,shot,closed=false
 $('veil').className='timing'
 modal('<div id="prompt"></div><div id="guide">Space 또는 마우스를 누른 채 힘을 모으고 '+(single?'원하는 부위':'청록색 원 안')+'에서 떼기</div>')
 body.classList.toggle('aiming',single)
 let dot=document.createElement('div');dot.id='reticle';$('effects').append(dot)
 if(!single){p={x:C.width/2,y:C.height/3};$('veil').insertAdjacentHTML('beforeend','<div id="safe"></div>');place($('safe'),p);$('safe').style.width=C.shakeX*C.stable*2+'px'}
 function update(){
 let elapsed=down===null?0:(performance.now()-down)*C.speed
 shot=sampleAim(elapsed,part,single)
 place(dot,{x:p.x+shot.x,y:p.y+shot.y})
 dot.classList.toggle('steady',shot.stable)
 motion[actor]={p:mix(poses.idle,poses.raise,shot.ratio)}
 $('prompt').textContent=A[id][0]+'　·　힘 '+Math.round(shot.ratio*100)+'%　'+(single?C.parts[shot.zone]??'빗나감':shot.stable?'안정':'흔들림')+(shot.perfect?'　◆ 강화':'')
 }
 function frame(){if(!closed){update();requestAnimationFrame(frame)}}
 tap=()=>{down??=performance.now()}
 release=()=>{
 if(down===null)return
 closed=true;tap=release=null;dot.remove();body.classList.remove('aiming');motion[actor]=null
 s.log+=' · '+(single?C.parts[shot.zone]??'빗나감':shot.perfect?'안정 강화':'기본')
 tone(shot.perfect?C.tones.bell:C.tones.hit);modal('');$('veil').className='';resolve(shot)
 }
 frame()
 })
}