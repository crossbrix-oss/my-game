for(let [k,[label,min,max,step]] of Object.entries(C.controls)){
 let l=document.createElement('label')
 l.innerHTML=label+'　<b>'+C[k]+'</b><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+C[k]+'">'
 l.lastChild.oninput=event=>{
 let v=Number(event.target.value)
 let e=['enemy','second'].indexOf(k);if(e>=0&&s.foe[e])s.foe[e]=Math.max(1,s.foe[e]+v-C[k])
 let caps=partCaps();C[k]=v;if(e>=0||k==="scalePart")resizeParts(caps);if(k==="injury")rollTarget();l.querySelector('b').textContent=v;render()
 }
 l.dataset.setting=k;$('options').append(l)
}
$('options').insertAdjacentHTML('afterbegin',`
<label><input type="checkbox" onchange="C.free=this.checked;render()"> 비용 무시</label>
<button onclick="s.foe=[C.enemy,C.second];render()">적 체력 회복</button>
<button onclick="Object.values(C.tones).forEach((h,k)=>setTimeout(()=>tone(h),k*350))">소리 시험</button>
<button onclick="s.energy=C.energy;render()">에너지 채우기</button>
<h3>카드 손에 넣기</h3><div class="catalog">${A.slice(0,C.finishers[0]).map(([t,,,,,m],i)=>`<button onclick="add(${i});render()">${m}　${t}</button>`).join('')}</div>`)
$('options').insertAdjacentHTML('afterbegin',`
<label><input type="checkbox" checked onchange="C.tips=this.checked;if(!C.tips)$('notice').replaceChildren()"> 첫 효과 안내</label>
<h3>적 턴 연습</h3>
<select onchange="C.practice=+this.value;plan();render()"><option value="-1">순서대로</option>${C.patterns.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select>
<select onchange="C.aimAt=+this.value;s.targets=s.targets.map(()=>living().includes(C.aimAt)?C.aimAt:pick(living()));render()"><option value="-1">무작위 표적</option><option value="0">무사시</option><option value="1">라스푸틴</option></select>`)
for(let k of ['injury','intensity'])$('options').prepend(document.querySelector('[data-setting="'+k+'"]'))
for(let k of ['cut','restore','portion','scalePart'])$('options').prepend(document.querySelector('[data-setting="'+k+'"]'))
$('options').insertAdjacentHTML('afterbegin',`
<button id="fillKi" onclick="s.ki=C.need;render();$('panel').open=false">신기 가득 채우기</button>
<label><input type="checkbox" onchange="C.keys=this.checked;$('keyLog').textContent=''"> 누른 키 보기</label>
<label><input type="checkbox" checked onchange="C.lastBoost=this.checked"> 완벽한 마지막 타 부위 +${Math.round((C.lastFactor-1)*100)}%</label>
<label><input type="checkbox" ${C.evenShuffle?'checked':''} onchange="C.evenShuffle=this.checked"> 고르게 섞기 (다음 섞기부터)</label>
<label><input type="checkbox" ${C.fixedOpening?'checked':''} onchange="C.fixedOpening=this.checked;start()"> 첫 손패 고정 (시험용 · 다시 시작)</label>`)
start()



