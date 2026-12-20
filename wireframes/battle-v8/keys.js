function direction(e){
 return C.arrows.find(r=>r.includes(e.code))??C.arrows.find(r=>r.includes(e.key.toLowerCase())||r.includes(e.key))
}
const isSpace=e=>C.space.includes(e.code)||C.space.includes(e.key)
onkeydown=e=>{
 if(C.keys)$('keyLog').textContent='code '+e.code+'   key '+JSON.stringify(e.key)
 if(e.key==='Escape')cancelDrag()
 if(answer){
 if(!C.arrows.some(r=>r.includes(e.code))&&(C.ignoreKeys.includes(e.key)||C.ignoreKeys.includes(e.code)))return
 e.preventDefault();if(!e.repeat)answer(direction(e));return
 }
 if(isSpace(e)&&(s.enemyTurn||tap)){
 e.preventDefault()
 if(!e.repeat)s.enemyTurn?block(performance.now()):tap()
 }
}
onkeyup=e=>{if(isSpace(e))release?.()}
