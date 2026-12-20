// 허리 높이, 상체, 앞팔·아래팔·무기, 뒷팔, 양쪽 허벅지와 종아리 (도)
const poses={
 idle:[12,-79,55,-26,-38,130,63,56,102,133,99],
 watch:[18,-72,78,-2,-56,115,44,55,106,130,105],
 prowl:[21,-70,83,2,-48,120,49,52,108,132,104],
 breath:[15,-77,59,-22,-34,135,65,54,104,135,99],
 run:[18,-62,137,158,-12,12,-62,-5,77,126,169],
 stride:[16,-65,4,-45,-24,138,160,121,164,10,75],
 raise:[10,-99,-58,-128,-161,27,-78,54,95,132,107],
 cut:[18,-65,0,0,0,145,168,31,95,133,123],
 block:[15,-76,28,-72,-87,23,-48,48,98,132,111],
 hurt:[16,-119,87,51,42,156,112,67,107,148,86],
 near:[17,-70,-10,-32,-48,145,168,31,95,133,123],
 rebound:[17,-118,-80,-129,-145,164,98,59,102,140,87],
 flick:[15,-74,28,46,32,121,80,49,98,130,110],
 fall:[68,-141,61,22,9,120,51,1,163,12,162]
}
const rig={torso:56,head:23,upper:34,fore:34,long:46,thigh:46,shin:45,blade:88,
 claw:67,staff:102,radius:16,joint:4,breath:550,step:62,hit:260,tilt:18}
poses.kneel=[48,4,91,88,173]
poses.limp=[39,26,97,63,158]
poses.droop=[97,74,70]
poses.poised=mixPose(poses.raise,poses.near,C.approach)
function mixPose(a,b,t){return a.map((v,k)=>v+(b[k]-v)*t)}
Object.assign(rig,{fracture:63,orbit:35,starTime:270,starHeight:34})
const motion=[],mix=(a,b,t)=>a.map((x,k)=>x+(b[k]-x)*t)
function figure(i){
 return `<svg viewBox="-69 -82 138 164" class="puppet" aria-hidden="true"><g transform="scale(${i<2?1:-1} 1)">
 <path opacity=".54"/><path/><path class="weapon"/><circle r="${rig.radius}"/><path class="detail"/>
 ${Array.from({length:8},()=>'<circle r="'+rig.joint+'"/>').join('')}<path class="arm"/><path style="display:none" class="crack" d="M-6 -14L3 -5 -4 1 6 6 4 15"/><g style="display:none" class="stars"><text>✦</text><text>✦</text><text>✦</text></g></g></svg>`
}
function bone([x,y],d,a){let r=a*Math.PI/180;return [x+d*Math.cos(r),y+d*Math.sin(r)]}
function line(...pts){return 'M'+pts.join('L')}
function paint(i,p){
 let g=bodyOf(i).firstElementChild.firstElementChild.children
 let [h,t,u,v,a,b,c,d,e,f,j]=p,monster=i>=2
 let injured=z=>hp(i)&&(monster?broken(i-2,z):s.wounds[i][z]>s.turn)
 if(injured(1)){
 let active=motion[i]?.from||motion[i]?.parrying&&performance.now()<s.until
 ;[u,v,a]=active?mix(poses.droop,[u,v,a],C.woundedSwing):poses.droop
 }
 if(injured(2))[h,d,e,f,j]=motion[i]?.running?mix(poses.kneel,poses.limp,(1+Math.sin(sceneTime/rig.step))/2):poses.kneel
 let hip=[0,h],neck=bone(hip,rig.torso,t),head=bone(neck,rig.head,t+(injured(0)?rig.fracture:0))
 let elbow=bone(neck,monster?rig.long:rig.upper,u),hand=bone(elbow,monster?rig.long:rig.fore,v)
 let rear=bone(neck,rig.upper,b),palm=bone(rear,rig.fore,c)
 let k=bone(hip,rig.thigh,d),l=bone(hip,rig.thigh,f),foot=bone(k,rig.shin,e),heel=bone(l,rig.shin,j)
 let tip=bone(hand,monster?rig.claw:i?rig.staff:rig.blade,a)
 let point=(n,[x,y])=>{g[n].setAttribute('cx',x);g[n].setAttribute('cy',y)}
 g[0].setAttribute('d',line(palm,rear,neck)+line(hip,l,heel,bone(heel,rig.tilt,0)))
 g[1].setAttribute('d',line(head,neck,hip,k,foot,bone(foot,rig.tilt,0)))
 g[13].setAttribute('d',line(neck,elbow,hand))
 for(let n of [2,13])g[n].classList.toggle('droop',!!injured(1))
 g[14].style.display=injured(0)?'':'none'
 g[14].setAttribute('transform','translate('+head+')')
 g[15].style.display=monster&&s.stun[i-2]&&hp(i)?'':'none'
 if(!g[15].style.display)Array.from(g[15].children).forEach((el,k)=>{
 let r=sceneTime/rig.starTime+k*Math.PI*2/g[15].children.length
 el.setAttribute('x',head[0]+rig.orbit*Math.cos(r));el.setAttribute('y',head[1]-rig.starHeight+rig.joint*Math.sin(r))
 })
 g[2].setAttribute('d',monster?line(hand)+'Q'+bone(hand,rig.claw/2,a-45)+' '+tip+line(hand,bone(hand,rig.upper,a+18)):
 i?line(bone(hand,-rig.long,a),tip)+line(bone(tip,10,180),tip,bone(tip,10,0)):
 line(bone(hand,-rig.tilt,a),tip)+line(bone(hand,10,a-90),bone(hand,10,a+90))+line(hip,bone(hip,-rig.claw,-16)))
 point(3,head)
 g[4].setAttribute('transform','translate('+head+') rotate('+(injured(0)?rig.fracture:0)+')')
 g[4].setAttribute('d',[
 'M-15 -8L-29 -24L-33 -14Z M-15 -5H14 M4 1H13 M-12 -4L-44 4',
 'M-15 4L-4 36L14 8 M-16 0L-19 27 M4 0H12',
 'M-14 -8L-26 -35L-2 -15 M6 -14L17 -29L15 -5 M1 -4L13 0',
 'M-14 -6L-36 -12L-13 5 M-7 -15L-16 -32L7 -15 M0 2L13 -4'][i])
 ;[neck,elbow,hand,hip,k,l,foot,palm].forEach((pt,n)=>point(n+5,pt))
}
function animatePose(i,from,to,time){
 let begin=performance.now(),m=motion[i]={from,to,begin,time}
 return new Promise(resolve=>{
  function frame(now){
   if(motion[i]!==m)return resolve()
   let t=Math.min(1,Math.max(0,(now-begin)/time))
   m.p=mix(poses[from],poses[to],t)
   if(t<1)requestAnimationFrame(frame)
   else{paint(i,m.p);resolve()}
  }
  frame(begin)
 })
}
let sceneTime=0,previous=performance.now()
function breathe(now){
 let dt=now-previous;previous=now
 if(s?.frozen){requestAnimationFrame(breathe);return}
 sceneTime+=dt*(s?.rate??1)
 if(s)for(let i of units){
 let m=motion[i],p=m?.p??mix(i>=2?poses.watch:poses.idle,i>=2?poses.prowl:poses.breath,(1+Math.sin(sceneTime/rig.breath+i))/2)
 if(m?.running)p=mix(poses.run,poses.stride,(1+Math.sin(sceneTime/rig.step))/2)
 if(i===0&&s.enemyTurn){
 if(m?.parrying&&now>=s.until)p=mix(poses.block,poses.idle,Math.min(1,(now-s.until)/Math.max(1,s.unlock-s.until)))
 if(now<s.until||now<s.freezeUntil)p=poses.block
 }
 if(m?.hit>now&&!s.rateSlow&&!(i===0&&now<s.until))p=mix(poses.idle,poses.hurt,(m.hit-now)/rig.hit)
 if(!hp(i)||!s.clashing&&i>=2&&!s.parts[i-2].some((_,z)=>broken(i-2,z))&&s.activeEnemy!==i-2&&s.breaks[i-2]>=C.maxBreak)p=poses.fall
 paint(i,p)
 }
 requestAnimationFrame(breathe)
}
requestAnimationFrame(breathe)
