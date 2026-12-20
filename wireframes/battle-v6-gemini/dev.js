for(let [k,[label,min,max,step]] of Object.entries(C.controls)){
 let l=document.createElement('label')
 if(min === 0 && max === 1 && step === 1) {
   l.innerHTML=`<input type="checkbox" ${C[k]?'checked':''}> ${label}`
   l.querySelector('input').onchange = event => {
     C[k] = event.target.checked; render();
   }
 } else {
   l.innerHTML=label+'　<b>'+C[k]+'</b><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+C[k]+'">'
   l.lastChild.oninput=event=>{
   let v=Number(event.target.value)
   let e=['enemy','second'].indexOf(k);if(e>=0&&s.foe[e])s.foe[e]=Math.max(1,s.foe[e]+v-C[k])
   C[k]=v;gain(0);l.querySelector('b').textContent=v;render()
   }
 }
 $('options').append(l)
}
$('options').insertAdjacentHTML('afterbegin',`
<label><input type="checkbox" checked onchange="C.aid=this.checked"> 입력 보조 켜기</label>
<label><input type="checkbox" onchange="C.free=this.checked;render()"> 비용 무시</label>
<button onclick="s.foe=[C.enemy,C.second];render()">적 체력 회복</button>
<button onclick="Object.values(C.tones).forEach((h,k)=>setTimeout(()=>tone(h),k*350))">소리 시험</button>
<button onclick="s.energy=C.energy;render()">에너지 채우기</button>
<h3>카드 손에 넣기</h3><div class="catalog">${A.map(([t,,,,,m],i)=>`<button onclick="add(${i});render()">${m}　${t}</button>`).join('')}</div>`)
start()
