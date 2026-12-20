for(let [k,[label,min,max,step]] of Object.entries(C.controls)){
 let l=document.createElement('label')
 l.innerHTML=label+'　<b>'+C[k]+'</b><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+C[k]+'">'
 l.lastChild.oninput=event=>{
 let v=Number(event.target.value)
 let e=['enemy','second'].indexOf(k);if(e>=0&&s.foe[e])s.foe[e]=Math.max(1,s.foe[e]+v-C[k])
 C[k]=v;gain(0);l.querySelector('b').textContent=v;render()
 }
 $('options').append(l)
}
$('options').insertAdjacentHTML('afterbegin',`
<h3>입력 표시 방식 (비교)</h3><div class="catalog">${Object.entries(C.cueNames).map(([k,v])=>`<label><input type="radio" name="cue" ${k===C.cue?'checked':''} onchange="C.cue='${k}'"> ${v}</label>`).join('')}</div>
<label><input type="checkbox" checked onchange="C.aid=this.checked"> 입력 보조 켜기</label>
<label><input type="checkbox" onchange="C.free=this.checked;render()"> 비용 무시</label>
<button onclick="s.foe=[C.enemy,C.second];render()">적 체력 회복</button>
<button onclick="Object.values(C.tones).forEach((h,k)=>setTimeout(()=>tone(h),k*350))">소리 시험</button>
<button onclick="s.energy=C.energy;render()">에너지 채우기</button>
<h3>카드 손에 넣기</h3><div class="catalog">${A.map(([t,,,,,m],i)=>`<button onclick="add(${i});render()">${m}　${t}</button>`).join('')}</div>`)
$('options').insertAdjacentHTML('afterbegin',`
<h3>내 턴 입력 비교</h3><div class="catalog">
${Object.entries({strict:'좁은 판정과 기세',greed:'욕심 내기',qte:'필살 QTE',defend:'적 방어'}).map(([k,v])=>`<label><input id="${k}" type="checkbox" checked onchange="C.${k}=this.checked;if(!C.strict)s.chain=0;render()"> ${v}</label>`).join('')}</div>
<h3>적 턴 연습</h3>
<select onchange="C.practice=+this.value;plan();render()"><option value="-1">순서대로</option>${C.patterns.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select>
<select onchange="C.aimAt=+this.value;s.targets=s.targets.map(()=>living().includes(C.aimAt)?C.aimAt:pick(living()));render()"><option value="-1">무작위 표적</option><option value="0">무사시</option><option value="1">라스푸틴</option></select>`)
start()



