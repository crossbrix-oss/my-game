const dictionary={
 부정:'손을 막는 의심, 턴 끝에 피해를 주는 갈증, 비용을 올리는 속삭임입니다.',
 흐트러짐:`공격과 패링으로 쌓입니다. ${C.maxBreak}에 도달하면 연타가 끊기고 다음 첫 타가 ${C.critical}배입니다.`,
 무구:'사용하면 이번 전투에서 소멸하는 무당의 도구입니다.',
 무너짐:'다음 직접 공격 첫 타에 치명타를 받습니다.',
 머리:'가득 차면 기절합니다. 다음 행동을 한 번 건너뜁니다.',
 팔:'파괴하면 힘이 빠져 주는 피해가 줄어듭니다.',
 다리:'파괴하면 둔해져 공격 준비가 길어집니다.',
 몸통:`흐트러짐이 ${C.torso}배 쌓입니다.`,
 '기절 해제':'머리 파괴로 행동을 한 번 건너뛰었습니다. 이제 다시 공격합니다.',
 기절:'다음 행동 한 번을 건너뜁니다.',
 '힘 빠짐':`주는 피해가 ${Math.round(C.reduced*100)}%로 줄어듭니다.`,
 둔해짐:`준비 동작이 ${C.slow}배 길어지고 늦춘 일격과 페이크가 일반 일격으로 바뀝니다.`,
 다침:`팔은 공격 피해가, 무사시 다리는 막기 시간이 ${C.reduced*100}%가 됩니다. 라스푸틴의 회복으로 치료합니다.`,
 표식:`다음 피해에 ${C.mark} 추가 후 사라집니다.`,
 출혈:'턴 끝에 표시된 피해를 받고 수치가 하나 줄어듭니다.',
 약화:`주는 피해 −${C.weak}. 아군은 다음 첫 타에 적용됩니다.`,
 불사:'체력이 1 아래로 내려가지 않습니다.',
 방어:'체력보다 먼저 피해를 흡수합니다.',
 기세:'연쇄 완료, 강화 조준, 박동 성공으로 쌓여 공격 첫 타에 더해집니다. 입력 실패 시 초기화됩니다.',
 간파:'완벽 패링으로 얻어 오륜이나 거합에 씁니다.',
 보존:'턴이 끝나도 손에 남습니다.',
 연계:'다른 영웅의 카드나 잇는 부적 직후 추가 효과가 납니다.',
 소멸:'이 전투가 끝날 때까지 덱에서 빠집니다.',
 최면:'다음 공격을 라스푸틴에게 돌립니다.',
 확장:'다음 막기의 판정 시간이 길어집니다.',
 신기:`완벽 패링·연쇄 완료·부위 파괴 +${C.rewards.parry}, ${C.partialHits}타 이상 중단·지정 부위 조준 성공 +${C.rewards.aim}. 전투가 끝나면 사라집니다.`,
 '필살 칸':'신기가 가득 차면 두 장 중 하나를 전장에 끌어 쓰세요. 에너지는 들지 않습니다.',
 반격:'간파의 자세 중 막기에 성공하면 적에게 피해를 줍니다.',
 치명타:`피해가 ${C.critical}배가 됩니다.`
}
const words=Object.keys(dictionary)
function underline(t){return t.replace(new RegExp(words.join('|'),'g'),x=>'<u>'+x+'</u>')}
function keywordList(t){return words.filter(k=>t.includes(k)).map(k=>'<hr><b>'+k+'</b>　'+dictionary[k]).join('')}
const seen=new Set()
function resetHints(){seen.clear();$('notice').replaceChildren();$('hint').replaceChildren()}
function announce(k){
 if(seen.has(k))return
 seen.add(k);if(!C.tips)return
 let div=document.createElement('div')
 div.innerHTML='<b>'+k+'</b>　'+dictionary[k];$('notice').append(div);setTimeout(()=>div.remove(),C.notice)
}
function statusOf(i){
 if(!hp(i))return '쓰러짐'
 let e=i-2,tags=[]
 function tag(on,k,time,label=k){
 if(!on)return
 announce(k);tags.push(`<span data-tip="${k}" data-time="${time}">${label}</span>`)
 }
 if(i<2){
 tag(s.armor[i],'방어','이번 턴','방어 '+s.armor[i])
 tag(s.immortal[i],'불사','적 턴 종료까지')
 tag(s.weak[i],'약화','다음 공격')
 tag(!i&&s.safe,'연계','이번 턴','연계 · 실패 보호')
 tag(!i&&s.wide,'확장','다음 막기')
 for(let z of [1,2]){
 let left=s.wounds[i][z]-s.turn-Number(!!s.enemyTurn)
 tag(left>0,'다침',left+'턴',C.parts[z]+' 다침 '+left)
 }
 }else{
 tag(s.stun[e],'기절','다음 행동')
 for(let z of [1,2])tag(broken(e,z),C.conditions[z],'전투 끝까지')
 tag(s.breaks[e]>=C.maxBreak,'무너짐','다음 피격')
 tag(s.debuff[e],'약화',s.debuff[e]+'턴','약화 '+s.debuff[e])
 tag(s.mark[e],'표식','다음 피격')
 tag(s.bleed[e],'출혈',s.bleed[e]+'턴','출혈 '+s.bleed[e])
 tag(s.taunt[e],'최면','다음 행동')
 if(s.peek[e])tags.push(forecast(e))
 }
 return tags.join(' ')||(i<2?'<span data-tip="방어">방어 0</span>':'')
}
document.addEventListener('pointermove',event=>{
 let el=event.target.closest('[data-tip]'),box=$('hint')
 if(!el||drag||s.busy){box.replaceChildren();return}
 let {tip,time}=el.dataset,p=point(event.clientX,event.clientY)
 box.innerHTML='<b>'+tip+(time?'　·　'+time:'')+'</b><br>'+dictionary[tip]
 place(box,{x:Math.min(C.width-box.offsetWidth,p.x+16),y:Math.min(C.height-box.offsetHeight,p.y+24)})
})
document.addEventListener('pointerdown',()=>$('hint').replaceChildren())