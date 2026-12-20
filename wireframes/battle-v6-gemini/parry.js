let parryActive = false;
let parryTime = 0;

window.addEventListener('keydown', e => {
  if(e.code === 'Space' && s && s.enemyTurn && s.hp[0] > 0) {
    let now = performance.now();
    if(now - parryTime < C.parryWindow + C.parryCooldown) return;
    parryTime = now;
    parryActive = true;
    setPose(0, 'parry');
    tone(C.tones.spirit);
    setTimeout(() => parryActive = false, C.parryWindow);
    setTimeout(() => { if(s.hp[0]>0 && figs[0]?.pose === 'parry') setPose(0, 'idle') }, C.parryWindow + C.parryCooldown);
  }
});

async function runEnemyTurn() {
  for(let e of [0, 1]) {
    if(!s.foe[e] || !living().length) continue;
    let pat = C.patterns[patIndex()];
    let target = s.targets[e];
    if(s.taunt[e]) target = 1;
    
    let intercept = (target === 1 && s.hp[0] > 0 && s.guard);
    let defender = intercept ? 0 : target;
    
    s.log = pat; render();
    
    if(intercept) {
      await runTo(0, 1, [], -50);
    }
    
    let dmg = Math.max(0, 4 - (s.debuff[e]?C.weak:0)); // 임시 기본 공격력
    if(pat === '빠른 3연타') {
      for(let k=0; k<3; k++) {
        if(!s.foe[e] || !s.hp[defender]) break;
        await doAttack(e, defender, dmg, 300, 200, false);
      }
    } else if(pat === '늦춘 일격') {
      await doAttack(e, defender, dmg * 2, 800 + Math.random()*700, 500, false);
    } else if(pat === '페이크') {
      setPose(e+2, 'pre'); await wait(400);
      setPose(e+2, 'idle'); await wait(300);
      await doAttack(e, defender, dmg, 300, 500, false);
    } else if(pat === '잡기') {
      bodyOf(e+2).classList.add('purple-glow');
      await doAttack(e, defender, dmg, 600, 500, true);
      bodyOf(e+2).classList.remove('purple-glow');
    }
    
    if(intercept) await home(0);
  }
  s.guard = false;
}

async function doAttack(e, defender, dmg, preTime, recTime, unblockable) {
  setPose(e+2, 'pre'); tone(C.tones.tick); await wait(preTime);
  setPose(e+2, 'hit'); tone(C.tones.hit);
  
  let hitResult = 'fail';
  if(defender === 0 && parryActive && !unblockable) {
    let dt = performance.now() - parryTime;
    let w = s.guard ? C.parryWindow * 1.5 : C.parryWindow;
    let p = s.guard ? C.parryPerfect * 1.5 : C.parryPerfect;
    if(dt <= p) hitResult = 'perfect';
    else if(dt <= w) hitResult = 'good';
  }
  
  if(hitResult === 'perfect') {
    impact(0, 0, '방어', true);
    s.stagger[e] = Math.min(C.staggerMax, s.stagger[e] + C.staggerPerfect);
    gain(1);
    if(s.guard) {
      let counterDmg = A[3][3][1] * (A[3][3][2] || 1);
      damage(e, counterDmg);
      impact(e+2, counterDmg, '피해', true, 0);
    }
    setPose(e+2, 'hurt'); await wait(200);
  } else if(hitResult === 'good') {
    hurt(0, Math.floor(dmg/2));
    s.stagger[e] = Math.min(C.staggerMax, s.stagger[e] + C.staggerGood);
    setPose(0, 'hurt');
  } else {
    hurt(defender, dmg);
    setPose(defender, 'hurt');
  }
  
  if(s.stagger[e] >= C.staggerMax) {
    s.staggered[e] = true; s.stagger[e] = 0; setPose(e+2, 'stagger');
  }
  render(); await wait(recTime);
  if(s.foe[e] && figs[e+2]?.pose !== 'stagger') setPose(e+2, 'idle');
  if(s.hp[defender]) setPose(defender, 'idle');
}
