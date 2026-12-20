async function relic(id,a,b){
 switch(id){
 case 32:take(a);break
 case 33:cleanse(true);take(a);break
 case 34:s.energy+=a;s.nextEnergy-=b;break
 case 35:s.nextEnergy+=a;s.nextDraw+=a;break
 case 36:case 37:{
 let top=id===36,pile=top?[]:s.bin
 if(top)while(pile.length<a){
 if(!s.deck.length)s.deck=shuffle(s.bin)
 if(!s.deck.length)break
 pile.push(s.deck.pop())
 }
 let index=await new Promise(resolve=>{
 modal('<h2>'+A[id][0]+' · 손에 넣을 카드 선택</h2><div class="choices">'+pile.map(x=>'<button>'+A[x][0]+'<br><small>'+A[x][7]+'</small></button>').join('')+'</div>')
 document.querySelectorAll('.choices button').forEach((el,k)=>el.onclick=()=>resolve(k))
 })
 modal('');let chosen=pile.splice(index,1)[0];add(chosen)
 if(top)s.bin.push(...pile)
 s.log+=' · '+A[chosen][0];break
 }
 }
 announce('소멸')
}