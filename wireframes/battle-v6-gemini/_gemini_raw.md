=== FILE: index.html ===
<!doctype html>
<html lang="ko">
<meta charset="utf-8">
<title>새벽닭이 울기 전에 · 전투 06</title>
<script>
const C = {
 hp:[48,42], enemy:120, second:150, energy:3, draw:5, need:10, spirit:1, duration:3, regen:4,
 cap:5, critical:2, awakeCounter:2, parry:[0,.5,1.5],
 swift:4, hits:3, delay:1, heavy:14, rush:3, base:2, thirst:3, tax:1,
 bell:1.5, gift:3, salt:1, extra:1,
 perfect:60, good:120, normal:1.6, speed:1, lead:1120, quick:[370,480], flurry:455,
 fake:[590,1080], late:[640,890], heart:[510,735,570], jitter:115, ring:1150, double:800, chime:740,
 tones:{heart:110, bell:880, hit:226, spirit:146, tick:660}, pulse:165, result:670, cut:2650, between:370,
 secondMs:1000, weak:2, bite:4, foes:['원귀 「나중에」','원귀 「어차피」'],
 run:320, back:290, reach:178, stop:50, trail:400, slide:305, flash:160, push:28, shake:6,
 float:885, lunge:100, sweep:370, charge:810, arc:180, zoom:1.18, feintMin:.19, stall:.24,
 volume:.45, quiet:.001, decay:.29, sound:.3, voices:[[1,'triangle'],[2,'square']], width:1920, height:1080,
 limit:10, mark:4, floor:1, wide:1.5, warning:800, blink:180, pre:120,
 hold:1800, waitHold:5000, goal:.82, excellent:15, enough:8, aid:true, free:false,
 cue:'ring', cueNames:{ring:'① 원 (지금)', target:'② 대상 위 ◆', pose:'③ 동작 신호', sound:'④ 소리·흔들림만'},
 cueHints:{target:'◆가 꽉 차서 빛날 때', pose:'몸을 치켜들었다가 하얗게 번쩍일 때', sound:'탁 · 탁 · 쾅! 의 쾅에'},
 rise:38, swell:.1, markUp:120, ticks:[560,280], tickShake:4,
 opening:[3,2,13,14,4], curses:[10,11,12], patterns:['빠른 3연타','늦춘 일격','페이크','잡기'],
 names:['미야모토 무사시','라스푸틴'], past:['미야모토 무사시','그리고리 라스푸틴'], quotes:['몸이… 기억하고 있어.','나는 죽지 않는다. 아직은.'],
 
 // v6 추가 설정
 parryWindow: 150, parryPerfect: 60, parryCooldown: 350,
 staggerMax: 100, staggerPerfect: 40, staggerGood: 15,
 optStrict: true, optGreedy: true, optQTE: true, optEnemyGuard: true,
 strictPerfect: 45, strictGood: 100,
 controls: {
  optStrict: ['판정 좁히기와 기세', 0, 1, 1],
  optGreedy: ['욕심 내기 가속 게이지', 0, 1, 1],
  optQTE: ['필살 카드 QTE', 0, 1, 1],
  optEnemyGuard: ['적의 막는 자세', 0, 1, 1],
  parryWindow: ['패링 막는 순간 ms', 50, 300, 10],
  parryPerfect: ['패링 완벽 ms', 20, 150, 5]
 }
}
</script>
<link rel="stylesheet" href="stage.css">
<main id="stage">
  <div id="ui"></div>
  <details id="panel"><summary>조절판</summary><section id="options"></section></details>
  <svg id="aim" width="1920" height="1080"><defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="context-stroke"/></marker></defs><g id="lines"></g><path id="arrow"/></svg>
  <div id="preview"></div><div id="effects"></div><div id="veil"></div>
</main>
<script src="cards.js"></script>
<script src="figure.js"></script>
<script src="rules.js"></script>
<script src="parry.js"></script>
<script src="stage.js"></script>
<script src="input.js"></script>
<script src="dev.js"></script>
</html>
=== END ===

=== FILE: stage.css ===
*{box-sizing:border-box}
body{margin:0;background:#101923;color:#edf4fa;font:600 20px "Malgun Gothic",sans-serif;overflow:hidden;user-select:none}
main{position:absolute;width:1920px;height:1080px;transform-origin:0 0;background:#20303e;overflow:hidden}
header,footer,.row,#msg{display:flex;align-items:center;justify-content:space-between}
header,footer{background:#14212e;padding:0 46px}
header{height:88px;padding-right:208px}
header strong{font-size:27px}
button,summary{font:inherit;color:inherit;cursor:pointer;padding:12px 22px;background:#213649;border:1px solid #557183;border-radius:6px}
button:enabled:hover,summary:hover{border-color:#77eee2}
button:disabled{opacity:.52;cursor:default}
details{position:absolute;right:40px;top:17px;z-index:10;background:#14212e}
details[open]{width:345px;padding:16px;border:1px solid #74ece1}
label{display:block;margin:16px}input{width:100%}
b,.turn p{color:#82f3de}small{font-size:17px;color:#bed0df}
#field{height:574px;position:relative}
article{position:absolute;bottom:38px;width:294px;text-align:center;padding:12px;border:2px solid transparent;border-radius:14px;transition:opacity .18s,filter .18s}
#unit0{left:66px;--color:#77caff}
#unit1{left:412px;--color:#c69efa}
#unit2{left:1178px;--color:#ffda78}
#unit3{left:1558px;--color:#ffa584}
.empty{position:absolute;left:804px;bottom:52px;text-align:center;width:190px;padding:36px 0;border:2px dashed #577085;color:#9fb3c4;transition:opacity .18s}
.tag{position:relative;z-index:4;white-space:nowrap;font-size:18px;margin:0 -22px;line-height:48px;color:var(--color);background:#152330;border:1px solid currentColor;border-radius:25px}
.space{height:274px;display:grid;place-items:center}
.body{width:138px;height:164px;position:relative;z-index:2;pointer-events:none}
article section{background:#12202d;padding:16px;border-radius:7px;font-size:18px}
article b{color:var(--color)}
.life,.bar{height:11px;background:#415367;margin:14px 0 10px;position:relative}
.life div,.bar div{position:absolute;height:100%;background:#70e9d3}
.life .trail{background:white}
.life .fill{background:var(--color)}
.life .armor{background:#549bff;bottom:100%;height:6px;max-width:100%}
.dead,.dim{opacity:.29}
.valid{background:#ffffff0b;border-color:var(--color)}
.over{box-shadow:0 0 26px var(--color);border-color:white}
#group{position:absolute;inset:36px auto 24px 32px;width:714px;border:3px dashed #ffda78;border-radius:32px;pointer-events:none;transition:opacity .18s}
#msg{background:#1a2a39;height:68px;padding:0 48px;font-size:19px}
footer{height:350px}
.tools{width:328px}.skill{width:100%;text-align:left;margin-top:12px;line-height:1.55}
.turn{text-align:center;width:245px;font-size:25px}
.turn button{background:#84efdb;color:#10202b;width:100%;height:80px;font-size:29px}
#hand{display:flex;gap:15px;justify-content:center;width:1120px;position:relative;height:280px}
.card{width:210px;height:280px;position:absolute;text-align:center;padding:16px 12px;cursor:grab;touch-action:none;border:3px solid #5777a2;background:#192c4c;box-shadow:inset 0 0 0 5px #101b2c;border-radius:14px;transform:rotate(var(--tilt))}
.purple{background:#432960;border-color:#b495dd;border-radius:32px 32px 9px 9px;padding-top:23px}
.paper{background:#f6d569;color:#493819;border:6px double #805a1b;box-shadow:none}
.bad{background:#4c535c;border-color:#97a2ae}
.card i{background:#15212e;color:white;font:700 22px/38px sans-serif;width:38px;border-radius:50%}
.card strong{display:block;font-size:21px;letter-spacing:-1.5px;padding:9px 0;margin-top:10px;border-block:1px solid}
.card em{font:800 34px/40px sans-serif}
.card p{font-size:17px;line-height:1.45;word-break:keep-all;margin:10px 0}
.card small{color:inherit;font-size:15px;position:absolute;bottom:12px;left:0;right:0}
.off{cursor:default;opacity:1;filter:saturate(.5) brightness(.78)}
aside{display:none;position:absolute;bottom:0;background:#0e1b27;color:#e6eff8;border:1px solid #8db6c9;padding:18px;width:365px;font-size:15px;text-align:left;line-height:1.85;pointer-events:none}
aside p{margin:4px 0}aside hr{border:0;border-top:1px solid #506778}
main:not(.drag) .card:hover{opacity:1;z-index:8;transform:translateY(-45px) scale(1.18);filter:none}
main:not(.drag) .card:hover aside{display:block}
.drag .card:not(.held){opacity:.4}.held{outline:3px solid white}
#aim,#effects,#veil,#preview{position:absolute;inset:0;pointer-events:none}
#aim{z-index:3}#aim path:not(marker path){fill:none;stroke-width:3;stroke-dasharray:9 8;marker-end:url(#tip)}
#aim #arrow{stroke:#88ffdf;stroke-width:5;stroke-dasharray:none}
.drag #lines{opacity:.12}
#preview{inset:auto;z-index:6}
#preview:not(:empty),#prompt{padding:14px 24px;background:#091928;color:#93ffdf;border:1px solid;border-radius:9px;white-space:nowrap}
#effects{z-index:5}
#veil:not(:empty){pointer-events:auto;z-index:12;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;background:#091521dc}
#veil.timing{background:linear-gradient(transparent 662px,#081420f2 662px)}
#prompt{position:absolute;top:0;left:0;width:100%;height:88px;line-height:58px;border:0;border-radius:0;text-align:center;font-size:32px}
#dial,.burst,.float,#charge{position:absolute;translate:-50% -50%;pointer-events:none}
#dial,#dial div,.burst,#charge{width:172px;height:172px;border:4px solid white;border-radius:50%}
#dial{display:grid;place-items:center;background:#10202f;left:50%;top:310px;border:8px solid white}
#dial div{position:absolute;border:6px solid #75fff0}
#dial #beat{background:#dfbaff;border:none;opacity:0}
#dial #moving{width:172px;height:172px}
#icon{font-size:36px;z-index:1;text-shadow:0 2px 6px #152330}
#grade{position:absolute;bottom:350px;background:#10212e;padding:10px 24px;font-size:30px;width:100%;text-align:center;line-height:48px}
.perfect{color:#ffdc57}
.float{font-size:48px;text-shadow:0 3px 6px #182535;white-space:nowrap;z-index:4;-webkit-text-stroke:1.5px #172133}
.float.perfect{font-size:72px}
.burst:after{content:"";position:absolute;background:white;width:240px;height:8px;top:50%;left:-38px;transform:rotate(-39deg)}
.band{position:absolute;inset:25% 0 auto;height:180px;background:#ffdc5770;border-block:6px solid #ffe895}
#charge{border:9px solid #ffdc57}
.cue{position:absolute;translate:-50% -50%;width:170px;height:170px;border-radius:50%;border:5px solid #fff9}
#guide{position:absolute;top:492px;background:#0b1a29f5;padding:12px 24px 18px;border-radius:12px;text-align:center;font-size:27px}
#keys{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:12px}
kbd{display:inline-block;background:#293f55;color:#f7fafb;border:3px solid #c7e7f0;border-bottom-width:8px;border-radius:12px;font:800 36px/60px sans-serif;padding:0 28px}
kbd.active{border-color:#76ffe6}
#keys kbd:not(.active):not(#Space){opacity:.46}
kbd.lit{background:#ffe172;color:#152335;box-shadow:0 0 24px #ffe17299}
kbd.pressed{transform:translateY(6px);border-bottom-width:3px}
#mouse{width:39px;height:59px;border-radius:22px;border:3px solid white;background:conic-gradient(from 270deg at 50% 45%,#80ffe8 90deg,transparent 0)}
#meter{position:absolute;top:320px;width:610px;height:65px;background:#102332;border:4px solid white;overflow:hidden;border-radius:12px}
#meter div{position:absolute;height:100%}
#fill{background:#66e1cf}
#zone{background:#a6efae80}
#gold{background:#ffdc54;border-inline:3px solid white}
#fill:after{content:'';position:absolute;right:0;z-index:1;height:100%;border-right:6px solid white}
#veil.warning{background:transparent;justify-content:flex-start;padding-top:204px}
.warning h2{font-size:38px;background:#102435;padding:28px;border:2px solid #ffda78;border-radius:16px}
.crowded:not(:hover) strong{font-size:17px;line-height:1.35;width:76px;word-break:keep-all;text-align:left;letter-spacing:-1px}
.crowded:not(:hover) p{display:none}
.crowded:not(:hover) .row{justify-content:flex-start;gap:4px;font-size:0}
.crowded:not(:hover) small{left:10px;text-align:left;font-size:13px}
.crowded:not(:hover) i{width:31px;font-size:18px}
.crowded:not(:hover) em{font-size:28px}
.rest{opacity:.22;filter:grayscale(.7)}
#field.spot .empty{opacity:.15}
main:has(#field.spot) #lines{opacity:.08}
#veil.timing #grade{top:672px;bottom:auto}
#veil.timing #dial{top:822px}
#veil.timing #meter{top:790px}
#veil.timing #guide{top:922px;padding:8px 24px 12px;font-size:25px}
#veil.timing #keys{margin-top:6px}
#veil:not(.cue-ring) #dial{visibility:hidden}
.mark{position:absolute;translate:-50% -50%;width:52px;height:52px;rotate:45deg;border:5px solid #ffffffcc;background:#0c1826aa;display:grid;place-items:center;z-index:6}
.mark i{width:100%;height:100%;background:#6afaff;transform:scale(0)}
.mark.hot{border-color:#fff;box-shadow:0 0 30px #ffe172}
.mark.hot i{background:#ffe172}
details[open]{width:540px;max-height:1030px;overflow:auto;box-shadow:0 12px 50px #09121f}
#options label{margin:9px;font-size:17px}
#options input[type=checkbox]{width:20px;height:20px;vertical-align:middle}
.catalog{display:grid;grid-template-columns:1fr 1fr;gap:5px}
.catalog button{text-align:left;padding:8px;font-size:17px}
h3{margin:18px 0 10px}
.stagger-bar{height:6px;background:#333;margin-top:4px;border-radius:3px;overflow:hidden}
.stagger-bar div{height:100%;background:#ffaa00;transition:width 0.2s}
.purple-glow{filter:drop-shadow(0 0 10px #a020f0)}
.fig{width:100%;height:100%}
=== END ===

=== FILE: cards.js ===
C.cards=[
["막기", 1, 1, [6], -1, "–", "아군 1", "방어도 {0}", "–"],
["부적 던지기", 1, 1, [5], -1, "●", "적 1", "피해 {0}", "표식"],
["베기", 1, 1, [6, 1], 0, "●", "적 1", "피해 {0}", "간파 +{1}"],
["간파의 자세", 1, 1, [1, 4, 2], 0, "◇", "자신", "이번 적 턴 라스푸틴 대신 패링. 패링 순간 넓어짐. 성공 시 간파 +{0}, 반격 {1}", "반격 {2}배"],
["이도류: 십자베기", 1, 2, [4, 2], 0, "⇄", "적 1", "피해 {0} × {1}", "두 번 다 완벽이면 표식"],
["오륜의 일격", 1, 2, [8, 8, 1], 0, "●", "적 1", "피해 {0}. 간파를 모두 소모해 개당 +{1}", "간파 {2}개를 남김"],
["안수 기도", 1, 1, [12, 1, 6], 1, "♥", "아군 1", "회복 {0}, 부정 +{1}", "회복 +{2}"],
["불사의 몸", 1, 1, [3], 1, "–", "아군 1", "방어도 {0}, 이번 턴 불사", "–"],
["검은 기적", 1, 2, [2, 1], 1, "♥", "적 전체", "적 전체에 피해 {0} × 덱의 부정 수", "부정 {1}장을 버림"],
["독배", 1, 1, [1, 6, 1, 1], 1, "♥", "적 1", "적 {0}에게 피해 {1}, 부정 {2}장을 버림", "약화 {3}턴"],
["의심", 0, null, [], -1, "–", "부정", "손패 한 칸 차지", "–"],
["갈증", 0, null, [], -1, "–", "부정", "턴 끝 피해", "–"],
["속삭임", 0, null, [], -1, "–", "부정", "손에 있으면 비용 증가", "–"],
["거합 일격", 1, 2, [8, 16, 4], 0, "━", "적 1", "보존. 오래 버틸수록 피해 {0} → {1}. 넘치면 {2}", "간파를 모두 소모해 확정 치명"],
["난도질", 1, 1, [2, 3, 2, 6, 2], 0, "≡", "적 1", "{0}초 연타, {1}번마다 피해 {2} (최대 {3}타)", "출혈 {4}"],
["물러서기", 1, 0, [4], 0, "–", "자신", "방어도 {0}. 다음 패링 판정 범위 넓어짐", "–"],
["수월의 눈", 1, 1, [1, 1], 0, "–", "적 1", "적 {0}의 다음 공격 리듬을 미리 보여 줌, 간파 +{1}", "–"],
["피 묻은 칼", 1, 1, [4, 2, 1], 0, "●", "적 1", "피해 {0} + 덱의 부정 수 × {1}", "부정 {2}장을 버림"],
["이천일류 극의", 1, 3, [8, 3], 0, "⇄", "적 1", "{0}박 번갈아, 박마다 피해 {1}", "전부 완벽이면 간파 최대"],
["불사의 축복", 1, 1, [0], 1, "–", "아군 1", "이번 턴 불사. 연계: 무사시의 패링 실패 피해 {0}", "–"],
["기도", 1, 1, [5, 1], 1, "━", "아군 전체", "박동이 멎는 순간 떼기. 아군 전체 회복 {0}, 부정 +{1}", "부정이 생기지 않음"],
["피의 맹세", 1, 1, [1], 1, "≡", "자신", "손패의 부정 {0}장을 삼키고, 연타 횟수만큼 회복", "비용 돌려받음"],
["피의 저주", 1, 1, [1, 4, 2, 2], 1, "♥", "적 1", "적 {0}에게 피해 {1} + 부정 수, 출혈 {2}", "출혈 +{3}"],
["광기의 눈빛", 1, 2, [5, 1, 2], 1, "━", "적 전체", "적 전체 피해 {0}, 약화 {1}턴", "약화 {2}턴"],
["죽지 않는 자", 1, 2, [1, 12, 2, 1], 1, "≡", "적 1", "보존. 연타 횟수만큼 적 {0}에게 피해 (최대 {1}). 라스푸틴 체력이 절반 이하면 {2}배", "부정 {3}장을 버림"],
["성자의 손길", 1, 0, [4, 1], 1, "–", "아군 1", "회복 {0}, 부정 +{1}", "–"],
["최면", 1, 1, [1, 2], 1, "♥", "적 1", "적 {0}의 다음 공격 대상을 라스푸틴으로", "그 적에게 약화 {1}턴"],
["타락한 기적", 1, 3, [5, 3, 2, 1], 1, "♥", "아군 전체", "{0}박. 아군 전체 회복 = 부정 수 × {1}, 부정 +{2}", "부정 +{3}만"],
["정화수", 1, 1, [1], -1, "–", "–", "손패의 부정 {0}장 제거", "–"],
["숨 고르기", 1, 0, [1], -1, "–", "–", "카드 {0}장 뽑기", "–"],
["잇는 부적", 1, 0, [], -1, "–", "–", "다음 카드에 연계 효과 부여", "–"],
["결계", 1, 2, [5, 3], -1, "━", "아군 전체", "아군 전체 방어도 {0}", "방어도 +{1}"]
]
for(const row of C.cards){
 for(const field of [7,8])row[field]=row[field].replace(/\{(\d+)\}/g,(_,i)=>{
 if(!Number.isFinite(row[3][i]))throw Error(row[0]+' 수치 누락')
 return row[3][i]
 })
}
=== END ===

=== FILE: figure.js ===
const Poses = {
  idle: { body:0, head:0, armL:-20, armR:20, weapon:30 },
  pre: { body:-10, head:-5, armL:-80, armR:-60, weapon:-45 },
  hit: { body:20, head:10, armL:40, armR:60, weapon:90 },
  parry: { body:-5, head:0, armL:-40, armR:-40, weapon:-20 },
  hurt: { body:-30, head:-20, armL:10, armR:10, weapon:50 },
  stagger: { body:-50, head:-40, armL:20, armR:20, weapon:80 }
};

let figs = [null, null, null, null];
let figLoop = false;

function initFigures() {
  figs = [0,1,2,3].map(() => ({
    current: { ...Poses.idle },
    target: { ...Poses.idle },
    pose: 'idle'
  }));
  if(!figLoop) {
    figLoop = true;
    requestAnimationFrame(animateFigures);
  }
}

function setPose(i, poseName) {
  if(!figs[i]) return;
  figs[i].target = { ...Poses[poseName] };
  figs[i].pose = poseName;
}

function animateFigures() {
  for(let i=0; i<4; i++) {
    let f = figs[i];
    if(!f) continue;
    let el = document.getElementById(`fig-${i}`);
    if(!el) continue;
    for(let k in f.current) {
      f.current[k] += (f.target[k] - f.current[k]) * 0.2;
    }
    el.querySelector('.f-body').setAttribute('transform', `rotate(${f.current.body})`);
    el.querySelector('.f-head').setAttribute('transform', `translate(0, ${f.current.head})`);
    el.querySelector('.f-armL').setAttribute('transform', `rotate(${f.current.armL})`);
    el.querySelector('.f-armR').setAttribute('transform', `rotate(${f.current.armR})`);
    el.querySelector('.f-weapon').setAttribute('transform', `rotate(${f.current.weapon})`);
  }
  requestAnimationFrame(animateFigures);
}

function drawFigure(i) {
  let color = ['#77caff', '#c69efa', '#ffda78', '#ffa584'][i];
  return `<svg class="fig" viewBox="-100 -100 200 200" stroke="${color}" stroke-width="6" stroke-linecap="round" fill="none">
    <g id="fig-${i}">
      <line class="f-legL" x1="0" y1="20" x2="-20" y2="80"/>
      <line class="f-legR" x1="0" y1="20" x2="20" y2="80"/>
      <line class="f-body" x1="0" y1="20" x2="0" y2="-40" transform-origin="0 20"/>
      <circle class="f-head" cx="0" cy="-60" r="15"/>
      <line class="f-armL" x1="0" y1="-30" x2="-30" y2="10" transform-origin="0 -30"/>
      <line class="f-armR" x1="0" y1="-30" x2="30" y2="10" transform-origin="0 -30"/>
      <line class="f-weapon" x1="30" y1="10" x2="60" y2="-40" stroke-width="4" transform-origin="30 10"/>
    </g>
  </svg>`;
}
=== END ===

=== FILE: rules.js ===
const $=id=>document.getElementById(id), A=C.cards, pick=a=>a[Math.floor(Math.random()*a.length)]
function fit(){let k=Math.min(innerWidth/C.width,innerHeight/C.height);$('stage').style.cssText='transform:scale('+k+');left:'+(innerWidth-C.width*k)/2+'px;top:'+(innerHeight-C.height*k)/2+'px'}
onresize=fit;fit()
let s,tap,audio
function tone(hz){
 if(!window.AudioContext)return
 audio??=new AudioContext();if(audio.state!=='running')audio.resume()
 let t=audio.currentTime,amp=audio.createGain()
 amp.gain.setValueAtTime(C.volume,t);amp.gain.exponentialRampToValueAtTime(C.quiet,t+C.decay);amp.connect(audio.destination)
 for(let [k,type] of C.voices){
  let osc=audio.createOscillator();osc.type=type;osc.frequency.value=hz*k
  osc.connect(amp);osc.start(t);osc.stop(t+C.sound)
 }
}
for(let ev of ['pointerdown','keydown'])addEventListener(ev,()=>{if(!window.AudioContext)return;audio??=new AudioContext();if(audio.state!=='running')audio.resume()},true)
const living=()=>[0,1].filter(i=>s.hp[i]>0),bad=id=>C.curses.includes(id),count=id=>s.hand.filter(x=>x===id).length,
dirt=()=>[...s.hand,...s.deck,...s.bin].filter(bad).length,cost=id=>C.free?0:A[id][2]+count(12)*C.tax,
patIndex=()=>(s.turn-1)%C.patterns.length, ready=()=>s.hp[0]&&(s.guard||s.aw[0]), target=(e=0)=>s.taunt[e]&&s.hp[1]?1:s.targets[e],
name=i=>C.names[i],bar=(n,m)=>`<div class="bar"><div style="width:${100*n/m}%"></div></div>`,
shuffle=a=>{let b=[];while(a.length)b.push(...a.splice(Math.floor(Math.random()*a.length),1));return b}

function start(){
 $("effects").replaceChildren()
 tap=null;$('veil').innerHTML='';$('panel').open=false
 let deck=A.flatMap((a,id)=>Array(a[1]).fill(id))
 for(let id of C.opening)deck.splice(deck.indexOf(id),1)
 s={mark:[false,false],bleed:[0,0],debuff:[0,0],peek:[],taunt:[],hp:[...C.hp],aw:[0,0],armor:[0,0],deck:shuffle(deck).concat([...C.opening].reverse()),hand:[],bin:[],foe:[C.enemy,C.second],weak:[0,0],turn:1,ki:0,eye:0,rage:0,used:[],log:'간파의 자세를 내면 적의 공격에 맞춰 패링할 수 있습니다.',
 stagger:[0,0], staggered:[false,false], momentum:0}
 initFigures()
 draw()
}
function heal(i,n){if(s.hp[i])s.hp[i]=Math.min(C.hp[i],s.hp[i]+n)}
function add(id){
 if(s.hand.length>=C.limit){s.bin.push(id);s.log='손이 가득 참 · '+A[id][0]+' 버림';return}
 s.hand.push(id)
 if(bad(id)&&s.aw[1]&&s.hp[1]){living().forEach(i=>heal(i,C.regen));s.log+=' · 전체 회복'}
}
function take(n){
 while(n--){
 if(!s.deck.length)s.deck=shuffle(s.bin)
 if(!s.deck.length)break
 add(s.deck.pop())
 }
}
function draw(){
 s.energy=C.energy;s.targets=s.foe.map(()=>pick(living()))
 if(!s.feint){s.feint=C.fake.slice(0,pick([1,2]));s.late=pick(C.late)}
 s.guard=s.bell=s.link=s.safe=false;s.last=-1;s.armor=[0,0];s.immortal=[]
 take(C.draw);render()
}
function attack(){return [[C.swift,C.hits],[0,0],[C.heavy,1],[C.rush,C.base+s.rage]][patIndex()]}
function modal(html){$('panel').inert=!!html||!!s.busy;$('panel').open=false;$('veil').innerHTML=html;$('ui').inert=!!html||!!s.busy}
function choose(title,cb,ids=living()){
 modal('<h2>'+title+' 선택</h2>'+ids.map(i=>'<button class="pick">'+(title==='제거할 부정'?A[s.hand[i]][0]:name(i)+'　'+s.hp[i]+' / '+C.hp[i])+'</button>').join('')+'<button onclick="modal(\'\')">취소</button>')
 document.querySelectorAll('.pick').forEach((b,j)=>b.onclick=()=>{modal('');cb(ids[j])})
}
function gain(n){s.ki=Math.min(C.need,s.ki+n); s.eye=Math.min(C.cap,s.eye+n)}
function see(){s.eye=Math.min(C.cap,s.eye+A[3][3][0])}
function finish(){
 render()
 if(s.foe.some(Boolean)&&living().length)return false
 modal('<h2>'+(s.foe.some(Boolean)?'새벽닭이 울었다… 굿 실패':'한이 풀렸다')+'</h2><button class="go" onclick="start()">다시 시작</button>');return true
}
function curse(){let id=pick(C.curses);s.deck=shuffle([...s.deck,id]);return ' · '+A[id][0]+' 추가'}
function skill(i){
 function run(j){
 s.used[i]=true
 rhythm(i?'원':'방울',i?'소금 뿌리기':'방울 흔들기',gr=>{
 let all=gr.every(g=>g===0)
 if(i){
 let removed=s.hand.splice(j,C.salt)
 if(all&&s.hand.some(bad))removed.push(...s.hand.splice(s.hand.findIndex(bad),C.extra))
 s.log='정화 · '+removed.map(x=>A[x][0]).join(', ')
 }else{s.bell=true;if(all)gain(C.gift);s.log='이번 턴 판정 범위 × '+C.bell+(all?' · 추가 신기 +'+C.gift:'')}
 render()
 })
 }
 if(i)choose('제거할 부정',run,s.hand.map((x,j)=>j).filter(j=>bad(s.hand[j])));else run()
}
function possess(i){
 tone(C.tones.spirit);s.ki=0;s.aw[i]=C.duration
 modal(`<b>빙의 · ${C.duration}턴 각성</b><h2>${C.past[i]}</h2><p>${C.quotes[i]}</p>`)
 s.log=i?'부정을 뽑으면 동료 전체 회복 '+C.regen:'자동 패링 대기 · 완벽 반격 × '+C.awakeCounter
 setTimeout(()=>{modal('');render()},C.cut)
}
function hurt(i,n){
 let block=Math.min(n,s.armor[i]),old=s.hp[i]
 s.armor[i]-=block;s.hp[i]=Math.max(s.immortal[i]?C.floor:0,old-n+block);return old-s.hp[i]
}
const attacks=id=>A[id][6]==='적 1',ally=id=>A[id][6]==='아군 1'
const source=id=>A[id][4]<0?living()[0]:A[id][4]
const power=e=>Math.max(0,attack()[0]-(s.debuff[e]?C.weak:0))
const wait=t=>new Promise(resolve=>setTimeout(resolve,t))

function damage(e,n){
 if(n>0&&s.mark[e]){n+=C.mark;s.mark[e]=false}
 n += s.momentum;
 if(s.staggered[e]) { n *= 2; s.staggered[e] = false; }
 s.foe[e]=Math.max(0,s.foe[e]-n);return n
}
const linked=h=>s.link||h>=0&&s.last>=0&&s.last!==h
function blocked(id){
 if(bad(id))return '사용 불가'
 if(!s.hp[source(id)])return '전투 불능'
 if(cost(id)>s.energy)return '에너지 부족'
 if([21,28].includes(id)&&!s.hand.some(bad))return '손에 부정 필요'
 return ''
}
function cleanse(remove=false){
 for(let pile of remove?[s.hand]:[s.hand,s.deck]){
 let j=pile.findIndex(bad)
 if(j<0)continue
 let [id]=pile.splice(j,1)
 if(!remove)s.bin.push(id)
 s.log+=' · '+A[id][0]+(remove?' 제거':' 버림');return
 }
}

async function play(j,i){
 let id=s.hand[j], [title,,,[a,b,c,d,f],h,m,t]=A[id],actor=source(id)
 if(s.busy||blocked(id))return
 let combo=linked(h),paid=cost(id),single=attacks(id)&&![16,26].includes(id)
 s.last=h;s.link=id===30
 s.busy=true;s.log=title;s.energy-=paid;s.bin.push(...s.hand.splice(j,1));render()
 
 function hit(e,n,p,gVal){
 if(!s.foe[e])return
 if(gVal===3) { impact(e+2, 0, '방어'); return; }
 let v=damage(e,Math.max(0,n-s.weak[actor]));s.weak[actor]=0
 impact(e+2,v,'피해',p,actor);s.log+=' · 피해 '+v
 }
 function help(x,n,armor=false){
 let old=s.hp[x]
 if(armor)s.armor[x]+=n;else heal(x,n)
 impact(x,armor?n:s.hp[x]-old,armor?'방어':'회복',perfect)
 }
 if(single)await runTo(actor,i+2)
 let grades=[],perfect=false
 if(!['–','◇'].includes(m)){
 grades=await sequence(m,title,(g,k,r)=>{
 if(g===3) { hit(i,0,false,3); return; }
 if(g===0) s.momentum++; else s.momentum = 0;
 if(id===4||id===18){hit(i,id===4?a:b,!g);return !s.foe[i]}
 if(m==='♥'&&k<r.total-1)return
 perfect=g===0&&r.every(x=>!x)
 if(t==='적 전체')sweep()
 switch(id){
 case 1:hit(i,a,perfect);if(perfect)s.mark[i]=true;break
 case 2:hit(i,a,perfect);if(perfect)see();break
 case 5:hit(i,a+s.eye*b,perfect);s.eye=perfect&&s.eye?c:0;break
 case 6:help(i,a+(perfect?c:0));s.log+=curse();break
 case 8:case 23:
 for(let e of [0,1].filter(x=>s.foe[x])){
 hit(e,id===8?a*dirt():a,perfect)
 if(id===23)s.debuff[e]=Math.max(s.debuff[e],perfect?c:b)
 }
 if(id===8&&perfect)cleanse();break
 case 9:hit(i,b,perfect);cleanse();if(perfect)s.debuff[i]=Math.max(s.debuff[i],d);break
 case 13:{
 let crit=perfect&&s.eye>0
 hit(i,r.overflow?c:Math.round(a+(b-a)*r.ratio)*(crit?C.critical:1),perfect)
 if(crit)s.eye=0;break}
 case 14:
 r.strikes=Math.min(d,Math.floor(r.count/b))
 if(perfect)s.bleed[i]+=f
 break
 case 17:hit(i,a+b*dirt(),perfect);if(perfect)cleanse();break
 case 20:living().forEach(x=>help(x,a));if(!perfect)s.log+=curse();break
 case 21:cleanse(true);help(actor,r.count);if(perfect)s.energy+=paid;break
 case 22:hit(i,b+dirt(),perfect);s.bleed[i]+=c+(perfect?d:0);break
 case 24:hit(i,Math.min(b,r.count)*(s.hp[actor]*c<=C.hp[actor]?c:1),perfect);if(perfect)cleanse();break
 case 26:s.taunt[i]=true;if(perfect)s.debuff[i]=Math.max(s.debuff[i],b);break
 case 27:living().forEach(x=>help(x,b*dirt()));for(let n=perfect?d:c;n--;)s.log+=curse();break
 case 31:living().forEach(x=>help(x,a+(perfect?b:0),true));break
 }
 },null,single?actor:null,id,actor)
 if(id===14)for(let k=0;k<grades.strikes&&s.foe[i];k++){hit(i,c,perfect);await wait(C.flash)}
 if(id===4&&grades.length===b&&grades.every(x=>!x))s.mark[i]=true
 if(id===18&&grades.length===a&&grades.every(x=>!x))s.eye=C.cap
 }
 switch(id){
 case 0:help(i,a,true);break
 case 3:s.guard=true;s.log+=' · 이번 적 턴 라스푸틴 대신 패링';break
 case 7:help(i,a,true);s.immortal[i]=true;break
 case 15:help(actor,a,true);s.wide=true;break
 case 16:s.peek[i]=true;see();s.log+=' · 다음 리듬 확인';break
 case 19:s.immortal[i]=true;if(combo){s.safe=true;s.log+=' · 연계 성공 · 패링 실패 피해 0'}break
 case 25:help(i,a);s.log+=curse();break
 case 28:cleanse(true);break
 case 29:take(a);break
 case 30:s.log+=' · 다음 카드 연계';break
 }
 if(single)await home(actor)
 if([0,7,15,25,14].includes(id))await wait(C.trail+C.slide)
 s.busy=false;finish()
}

async function end(){
 if(s.busy)return
 s.busy=s.enemyTurn=true;render();$('panel').open=false
 let pain=count(11)*C.thirst
 let keep=id=>A[id][7].includes('보존')
 s.bin.push(...s.hand.filter(id=>!keep(id)));s.hand=s.hand.filter(keep)
 for(let e of [0,1].filter(x=>s.foe[x]))if(s.bleed[e]){
 impact(e+2,damage(e,s.bleed[e]--),'피해');await wait(C.trail+C.slide)
 }
 if(pain){let x=target();impact(x,hurt(x,pain),'피해');await wait(C.result)}
 
 await runEnemyTurn()
 
 if(finish())return
 s.debuff=s.debuff.map(x=>Math.max(0,x-1));s.aw=s.aw.map(x=>Math.max(0,x-1));s.turn++;s.busy=s.enemyTurn=false;draw()
}
=== END ===

=== FILE: parry.js ===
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
=== END ===

=== FILE: stage.js ===
const unit=i=>$('unit'+i),bodyOf=i=>$('body'+i),hp=i=>i<2?s.hp[i]:s.foe[i-2]
const maxHp=i=>[...C.hp,C.enemy,C.second][i]
const pct=i=>100*hp(i)/maxHp(i)+'%'
const units=[0,1,2,3]
let spot=null
function focus(ids){spot=ids;for(let i of units)unit(i).classList.toggle('rest',!!ids&&!ids.includes(i));$('field').classList.toggle('spot',!!ids)}
function actor(i){
 let e=i-2, enemy=i>=2
 let tag=enemy?C.patterns[patIndex()]+'　'+(s.taunt[e]?'라스푸틴':name(target(e))):
 i?(s.taunt.some(Boolean)?'최면':'부정 '+dirt()):'간파 '+s.eye+' / '+C.cap+(ready()?' · 패링 대기':'')
 let staggerBar = enemy ? `<div class="stagger-bar"><div style="width:${100*s.stagger[e]/C.staggerMax}%"></div></div>` : '';
 return `<article id="unit${i}" class="${hp(i)?'':'dead'} ${spot&&!spot.includes(i)?'rest':''}">
 <div class="tag">${hp(i)?tag:'전투 불능'}</div>
 <div class="space"><div class="body" id="body${i}">${drawFigure(i)}</div></div>
 <section><div class="row">${enemy?C.foes[e]:name(i)}<b id="num${i}">${hp(i)} / ${maxHp(i)}</b></div>
 <div class="life"><div class="trail" style="width:${pct(i)}"></div><div class="fill" style="width:${pct(i)}"></div><div class="armor" style="width:${enemy?0:100*s.armor[i]/maxHp(i)}%"></div></div>
 ${staggerBar}
 <small id="state${i}">${statusOf(i)}</small></section></article>`
}
function render(){
 $('ui').innerHTML=`<header><strong>새벽닭이 울기 전에</strong><span>제 ${s.turn} 턴　 /　 <b>${s.enemyTurn?'원귀의 차례':'나의 차례'}</b></span>
 <span>뽑을 덱　${s.deck.length}　　 버린 카드　${s.bin.length}　　 부정　${dirt()}</span><button onclick="start()">↻ 다시 시작</button></header>
 <div id="field" class="${spot?'spot':''}">${units.map(actor).join('')}<div class="empty">＋　빈자리</div></div>
 <div id="msg"><span>${s.log}</span><b>${s.bell?'방울 × '+C.bell+'　':''}카드 드래그　 /　 ${s.enemyTurn?('적 턴 · Space = 막기'):s.link?'다음 카드 연계':'카드 기호에 맞춰 입력'}</b></div>
 <footer><div class="tools"><div class="row">무구　·　신기 <b id="ki">${s.ki} / ${C.need}</b><button ${s.ki<C.need?'disabled':''} onclick="choose('빙의할 동료',possess)">빙의</button></div>${bar(s.ki,C.need)}
 ${['방울 흔들기','소금 뿌리기'].map((v,i)=>`<button class="skill" onclick="skill(${i})" ${s.used[i]||i&&!s.hand.some(bad)?'disabled':''}>${v}　<b>${s.used[i]?'사용함':i?'원':'3박'}</b><br><small>${i?'손의 부정 제거 · 완벽 시 추가 제거':'판정 × '+C.bell+' · 모두 완벽 시 신기 +'+C.gift}</small></button>`).join('')}</div>
 <div id="hand">${s.hand.map(card).join('')}</div>
 <div class="turn">에너지　<b>${s.energy} / ${C.energy}</b><p>${'◆ '.repeat(s.energy)+'◇ '.repeat(C.energy-s.energy)}</p><button onclick="end()">턴 종료　›</button></div></footer>`
 $('ui').inert=!!s.busy;$('panel').inert=!!s.busy
 $('lines').innerHTML=s.foe.map((v,e)=>{
 if(!v)return ''
 let a=center(unit(e+2).querySelector('.tag')),b=center(bodyOf(target(e)))
 return `<path stroke="${e?'#ffb79a':'#ffd96b'}" d="M${a.x-110} ${a.y-22} Q${a.x-138} ${a.y-(e?88:58)} ${a.x-218} ${a.y-(e?88:58)} H${b.x+(e?32:-32)} V${b.y-94}"/>`
 }).join('')
}

function point(x,y){
 let r=$('stage').getBoundingClientRect(),scale=r.width/C.width
 return {x:(x-r.left)/scale,y:(y-r.top)/scale}
}
function center(el){
 let r=el.getBoundingClientRect()
 return point(r.x+r.width/2,r.y+r.height/2)
}
function place(el,p){el.style.left=p.x+'px';el.style.top=p.y+'px';return el}
function fx(cls,p,frames,time,delay=0){
 let el=document.createElement('div');el.className=cls;$('effects').append(el);place(el,p)
 el.animate(frames,{duration:time,delay,fill:'both',easing:'ease-out'}).onfinish=()=>el.remove()
 return el
}
async function runTo(i,d,more=[], offset=0){
 focus([i,d,...more])
 let el=bodyOf(i),x=center(bodyOf(d)).x-center(el).x + offset
 el.style.zIndex='4'
 let to='translateX('+(x-Math.sign(x)*C.reach)+'px)'
 await el.animate([{transform:'none'},{transform:to}],{duration:C.run,easing:'ease-in-out'}).finished
 el.style.transform=to
}
async function home(i){
 let el=bodyOf(i)
 await el.animate([{transform:el.style.transform},{transform:'none'}],C.back).finished
 el.style.transform='';el.style.zIndex=''
 focus(null)
}
function sweep(){fx('band',{x:0,y:C.height/4},[{transform:'translateX(100%)'},{transform:'translateX(-100%)'}],C.sweep)}
function shake(el){
 el.animate([0,1,-1,1,0].map(x=>({translate:x*C.shake+'px'})),{duration:C.flash,delay:C.stop})
}
function impact(i,n,type,perfect=false,from=null){
 let p=center(bodyOf(i)),heal=type==='회복',hit=type==='피해',dir=i<2?-1:1
 let el=unit(i),fill=el.querySelector('.fill'),trail=el.querySelector('.trail')
 $('num'+i).textContent=hp(i)+' / '+maxHp(i);$('state'+i).innerHTML=statusOf(i)
 if(i<2)el.querySelector('.armor').style.width=100*s.armor[i]/maxHp(i)+'%'
 if(type!=='방어'){
 let first=heal?trail:fill,last=heal?fill:trail
 trail.style.background=heal?'#59ff88':'white'
 first.style.transition='none';first.style.width=pct(i)
 last.style.transition='width '+C.slide+'ms ease '+C.trail+'ms';last.style.width=pct(i)
 if(hit)shake(el.querySelector('.life'))
 }
 if(hit){
 let shape=bodyOf(i).firstElementChild
 shape.animate([{filter:'brightness(5)'},{filter:'none'}],{duration:C.flash,delay:C.stop,fill:'backwards'})
 shape.animate([{translate:dir*C.push+'px'},{translate:'0px'}],{duration:C.slide,delay:C.stop,fill:'backwards'})
 shake(bodyOf(i))
 if(from!=null)bodyOf(from).firstElementChild.animate([{translate:dir*C.push+'px'},{translate:'0px'}],{duration:C.lunge,delay:C.stop,fill:'backwards'})
 fx('burst',p,[{transform:'scale(.6)'},{transform:'scale(1.45)',opacity:0}],C.slide,C.stop)
 }
 if(perfect)shake($('ui'))
 let label=fx('float'+(perfect?' perfect':''),p,[{transform:'translateY(-25px)'},{transform:'translateY(-145px)',offset:.45},{transform:'translateY(-118px)',opacity:0}],C.float,C.stop)
 label.textContent=(hit?'−':'+')+n
 if(!hit)label.style.color=heal?'#63ff9f':'#7bc5ff'
}

const guides={'●':'원이 겹칠 때 한 번','━':'누르고 있다가 → 노란 칸에서 떼기','≡':'빠르게 연타!','⇄':'원이 겹칠 때 빛나는 키 누르기','♥':'세 번째 박동에 한 번','◇':'적 턴에 적의 무기가 닿는 순간 Space로 막는다','–':'필드에 놓으면 즉시 발동'}
function card(id,j){
 let [title,,fee,,h,m,t,desc,reward]=A[id],off=blocked(id)
 if(id===11)desc+=' '+C.thirst
 if(id===12)desc+=' +'+C.tax
 let owner=bad(id)?'부정':h<0?'공용':h?'라스푸틴':'무사시'
 let hand=s.hand.length,pos=j-(hand-1)/2,dx=Math.min(225,900/Math.max(1,hand-1))
 let fan=hand>C.draw?pos:0
 return `<div data-j="${j}" style="left:${455+pos*dx}px;--tilt:${fan*1.45}deg;top:${fan*fan}px" class="card ${hand>C.draw?'crowded':''} ${bad(id)?'bad':h<0?'paper':h?'purple':'ink'} ${off?'off':''}">
 <div class="row"><em>${m}</em><i>${fee===null?'–':cost(id)}</i>${owner}</div>
 <strong>${title}</strong><p>${desc}</p><small>${off||(id===19&&linked(h)?'연계 가능':t)}</small>
 <aside style="${pos>=0?'right':'left'}:103%">
 <b>${m}　${bad(id)?off:id===27?'다섯 번째 박동에 한 번':ally(id)&&m==='–'?'아군에게 놓으면 즉시 적용':guides[m]}</b>
 <p>${t} · ${desc}</p>${reward==='–'?'':'완벽　'+reward}
 <hr>간파 ${s.eye} / ${C.cap}　·　부정 ${dirt()}장<br>보존은 다음 턴에도 남습니다.<br>연계는 다른 영웅 직후 또는 잇는 부적 직후 발동합니다.
 </aside></div>`
}
function statusOf(i){
 if(!hp(i))return '쓰러짐'
 let e=i-2,tags=[]
 function tag(v,k,msg){if(v)tags.push(`<span title="${msg}">${k}</span>`)}
 if(i<2){
 tag(s.armor[i],'방어 '+s.armor[i],'다음 턴 전까지 피해를 먼저 흡수')
 tag(s.immortal[i],'불사','이번 턴 체력 1 유지')
 tag(s.weak[i],'약화','다음 첫 타 −'+C.weak)
 tag(s.aw[i],'각성 '+s.aw[i],'남은 빙의 턴')
 tag(!i&&s.safe,'연계','패링 실패 피해 0')
 tag(!i&&s.wide,'확장','다음 패링 판정 확대')
 }else{
 tag(s.debuff[e],'약화 '+s.debuff[e],'주는 피해 −'+C.weak+' · 남은 턴')
 tag(s.mark[e],'표식','다음 피해 +'+C.mark+' 후 소멸')
 tag(s.bleed[e],'출혈 '+s.bleed[e],'턴 끝에 수치만큼 피해 후 1 감소')
 tag(s.taunt[e],'최면','다음 단일 공격은 라스푸틴')
 tag(s.staggered[e],'흐트러짐','다음 피격 시 치명타')
 }
 return tags.join(' ')||(i<2?'방어 0':e?'공격 시 약화':'기세 '+s.momentum)
}
=== END ===

=== FILE: input.js ===
let drag
function cancelDrag(){
 if(!drag)return
 drag.el.classList.remove('held');drag=null;$('stage').classList.remove('drag')
 $('arrow').removeAttribute('d');$('preview').textContent=''
 units.forEach(i=>unit(i).classList.remove('dim','valid','over'))
}
function aim(e){
 let {id,start,valid}=drag,p=point(e.clientX,e.clientY)
 $('arrow').setAttribute('d',`M${start.x} ${start.y} Q${start.x} ${p.y-C.arc} ${p.x} ${p.y}`)
 let el=document.elementFromPoint(e.clientX,e.clientY),free=!attacks(id)&&!ally(id)
 let field=el?.closest('#field'),i=units.find(x=>unit(x)===el?.closest('article'))
 drag.ok=!!field&&(free||valid.includes(i));drag.dest=attacks(id)?i-2:i
 for(let x of units)unit(x).classList.toggle('over',drag.ok&&valid.includes(x)&&(free||i===x))
 let hint=$('preview')
 hint.textContent=!drag.ok?'':A[id][6]+' · '+A[id][0]
 place(hint,{x:Math.min(p.x+20,C.width-440),y:p.y-66})
}
document.addEventListener('pointerdown',e=>{
 if(e.button===2)return cancelDrag()
 let el=e.target.closest('.card:not(.off)')
 if(!el||s.busy||e.button||drag)return
 e.preventDefault();$('panel').open=false
 let j=+el.dataset.j,id=s.hand[j]
 let valid=units.filter(i=>hp(i)&&(attacks(id)?i>=2:A[id][6].startsWith('적')?i>=2:A[id][6].startsWith('아군')?i<2:i===source(id)))
 $('stage').classList.add('drag');el.classList.add('held')
 drag={el,j,id,valid,start:center(el)}
 for(let i of units)unit(i).classList.add(valid.includes(i)?'valid':'dim')
 el.setPointerCapture(e.pointerId);aim(e)
})
onpointermove=e=>{if(drag)aim(e)}
onpointerup=e=>{
 if(!drag)return
 aim(e);let {ok,j,dest}=drag;cancelDrag();if(ok)play(j,dest)
}
onpointercancel=onblur=cancelDrag
oncontextmenu=e=>{e.preventDefault();cancelDrag()}
$('stage').style.setProperty('--blink',C.blink+'ms')
let release
function sequence(m,title,hit,e,actor,id,who){
 return new Promise(done=>rhythm(m,title,done,hit,e,actor,id,who))
}
function rhythm(mode,title,done,hit,e,actor,id,who){
 if(window.AudioContext){audio??=new AudioContext();audio.resume()}
 
 // QTE 모드
 let isQTE = C.optQTE && [5, 18, 24].includes(id);
 if(isQTE) {
   let qteKeys = ['KeyF', 'KeyJ', 'KeyD', 'KeyK'];
   let count = id === 5 ? 3 : id === 18 ? 8 : 5;
   let qteIdx = 0;
   let qteActive = false;
   let currentKey = '';
   let qteTimer = null;
   let r = [];
   Object.assign(r, {count:0, total:count, ratio:0, every: function(cb){return this.length===count && Array.prototype.every.call(this,cb)}});
   
   $('veil').className = 'timing';
   modal(`<div id="prompt">QTE　${title}</div><div id="qte-key" style="font-size:100px; text-align:center; margin-top:100px; color:#ffda78;"></div>`);
   
   function nextQTE() {
     if(qteIdx >= count || (e!=null && !s.foe[e])) {
       $('veil').className = ''; modal(''); done(r); return;
     }
     currentKey = pick(qteKeys);
     $('qte-key').textContent = currentKey.replace('Key', '');
     qteActive = true;
     
     qteTimer = setTimeout(() => {
       if(qteActive) {
         qteActive = false;
         r.push(2);
         $('veil').className = ''; modal(''); done(r);
       }
     }, 500);
   }
   
   tap = code => {
     if(!qteActive) return;
     if(code === currentKey) {
       qteActive = false;
       clearTimeout(qteTimer);
       r.push(0);
       tone(C.tones.hit);
       hit?.(0, qteIdx, r);
       qteIdx++;
       $('qte-key').textContent = '';
       setTimeout(nextQTE, 200);
     } else if(qteKeys.includes(code)) {
       qteActive = false;
       clearTimeout(qteTimer);
       r.push(2);
       $('veil').className = ''; modal(''); done(r);
     }
   }
   nextQTE();
   return;
 }

 let duration=A[14][3][0]*C.secondMs
 let bell=mode==='방울',m=bell||mode==='원'?'●':mode
 let alt=m==='⇄',rapid=m==='≡',hold=m==='━',meter=rapid||hold
 let beats=Array.from({length:id===27?A[id][3][0]:C.heart.length},(_,k)=>C.heart[k%C.heart.length]+(k?C.jitter*(2*Math.random()-1):0))
 let gaps=m==='♥'?beats:bell?[C.ring,C.chime,C.chime]:alt?[C.ring,...Array((id===4?A[id][3][1]:A[id][3][0])-1).fill(C.double)]:[C.ring]
 let times=gaps.map((_,k)=>gaps.slice(0,k+1).reduce((a,b)=>a+b)/C.speed)
 if(m==='♥')times=[times.at(-1)]
 let r=[],idx=0,pending=null,closed=false,startAt=performance.now(),down=null,sounded=0,begun=null
 Object.assign(r,{count:0,total:times.length,ratio:0})
 let scale=()=>(s.bell?C.bell:1)
 let good=()=>C.optStrict ? C.strictGood*scale() : C.good*scale()
 let great=()=>C.optStrict ? C.strictPerfect*scale() : C.perfect*scale()
 let key=()=>alt?idx%2?'KeyJ':'KeyF':'Space'
 let cue=meter?'ring':C.cue,poser=who??actor
 let guide=id===27?'다섯 번째 박동에 한 번':cue!=='ring'&&m!=='♥'?C.cueHints[cue]+(alt?' · 표시된 키':''):guides[m]
 $('veil').className='timing'
 modal(`<div id="prompt">${m}　${title}　·　<span id="progress"></span></div>
 ${meter?'<div id="meter"><div id="fill"></div><div id="zone"></div><div id="gold"></div></div>':'<div id="dial"><div id="beat"></div><div id="moving"></div><span id="icon"></span></div>'}
 <div id="guide"><div>${guide}</div><div id="keys">${alt?'<kbd id="KeyF">F</kbd><kbd id="KeyJ">J</kbd>':'<kbd id="Space">SPACE</kbd><i id="mouse"></i>'}</div></div>
 <div id="grade">${rapid?'좋음 '+C.enough+'회　·　완벽 '+C.excellent+'회':'완벽 ±'+Math.round(great())+' ms　 /　 좋음 ±'+Math.round(good())+' ms'}</div>`)
 $('veil').classList.add('cue-'+cue)
 
 let safeStart = 0.5, safeEnd = 0.7, perfStart = 0.75, perfEnd = 0.85;
 if(hold && C.optGreedy) {
   safeStart = 0.5 + Math.random()*0.1;
   safeEnd = safeStart + 0.2;
   perfStart = safeEnd + 0.05;
   perfEnd = perfStart + 0.1;
   $('zone').style.left = safeStart*100+'%'; $('zone').style.width = (safeEnd-safeStart)*100+'%';
   $('gold').style.left = perfStart*100+'%'; $('gold').style.width = (perfEnd-perfStart)*100+'%';
 } else if(hold) {
   for(let [k,n] of [['zone',good()],['gold',great()]]){
     $(k).style.left=100*(C.goal-n*C.speed/C.hold)+'%'; $(k).style.width=200*n*C.speed/C.hold+'%'
   }
 }

 function judge(g){
 tone(!g?C.tones.bell:C.tones.hit);r.push(g)
 if(!g){gain(C.spirit);$('ki').textContent=s.ki+' / '+C.need;document.querySelector('.bar div').style.width=100*s.ki/C.need+'%'}
 let stop=hit?.(g,idx,r)
 idx++
 $('grade').innerHTML=r.map(x=>['<span class="perfect">완벽</span>','<b>좋음</b>','놓침','<span style="color:#a020f0">막힘</span>'][x]).join('　')
 if(idx===r.total||stop){
 closed=true;tap=release=null
 setTimeout(()=>{$('veil').className='';modal('');done(r)},C.result)
 }
 }
 function finishHold(){
 if(down==null||closed)return
 r.ratio=(performance.now()-down)*C.speed/C.hold
 r.overflow=r.ratio>=1
 if(C.optGreedy) {
   let u = Math.pow(r.ratio, 1.5);
   judge(r.overflow?2: (u>=perfStart && u<=perfEnd)?0: (u>=safeStart && u<=safeEnd)?1: 2);
 } else {
   let dt=Math.abs(r.ratio-C.goal)*C.hold/C.speed
   judge(r.overflow?2:dt<=great()?0:dt<=good()?1:2)
 }
 }
 release=finishHold
 tap=code=>{
 if(pending!==null||alt&&!['KeyF','KeyJ'].includes(code)||!alt&&code!=='Space')return
 $(code)?.animate([{transform:'translateY(7px)',background:'#ffe375'},{transform:'none'}],C.pulse)
 let now=performance.now()
 if(hold){down??=now;return}
 if(rapid){begun??=now;if(now-begun<duration)r.count++;return}
 let left=times[idx]-now+startAt,dt=Math.abs(left)
 let g=key()!==code?2:dt<=great()?0:dt<=good()?1:2
 if(left>0||m==='♥'&&sounded<beats.length)pending=g;else judge(g)
 }
 function frame(){
 if(closed)return
 let t=performance.now()-startAt,left=times[idx]-t
 
 if(C.optEnemyGuard && Math.random() < 0.01 && actor != null && figs[actor]?.pose === 'idle') {
   setPose(actor, 'parry');
   setTimeout(() => { if(figs[actor]?.pose === 'parry') setPose(actor, 'idle'); }, 600);
 }
 
 if(meter){
 let u=rapid?1-(begun==null?0:performance.now()-begun)/duration:down==null?0:(performance.now()-down)*C.speed/C.hold
 if(hold && C.optGreedy) u = Math.pow(u, 1.5);
 $('fill').style.width=100*Math.max(0,u)+'%'
 $('Space')?.classList.toggle('pressed',down!=null)
 $('progress').textContent=rapid?(begun==null?'첫 입력부터 시작':r.count+'회　'+(Math.max(0,duration-(performance.now()-begun))/C.secondMs).toFixed(1)+'초'):down==null?'길게 누르세요':Math.round(u*100)+'%'
 if(rapid&&begun==null&&t>C.waitHold){r.overflow=true;return judge(2)}
 if(rapid&&u<=0)return judge(r.count>=C.excellent?0:r.count>=C.enough?1:2)
 if(hold&&u>=1)return finishHold()
 if(hold&&down==null&&t>C.waitHold){r.overflow=true;return judge(2)}
 requestAnimationFrame(frame);return
 }
 let span=gaps[idx]/C.speed,ratio=left/span,u=t*C.speed
 if(m==='♥'){
 let prev=beats.slice(0,sounded).reduce((a,b)=>a+b,0)
 if(sounded<beats.length&&u>=prev+beats[sounded]){
 tone(C.tones.heart);$('beat').animate([{opacity:.8,transform:'scale(1.4)'},{opacity:0,transform:'scale(.6)'}],C.pulse*2)
 prev+=beats[sounded++]
 }
 ratio=sounded===beats.length?left/span:1-(u-prev)/beats[sounded]
 }
 if(pending!==null&&left<=0||left< -good()){
 let g=pending??2;pending=null;
 if(C.optEnemyGuard && figs[actor]?.pose === 'parry' && g < 2) g = 3;
 judge(g);if(!closed)requestAnimationFrame(frame);return
 }
 $('icon').textContent=alt?key().slice(-1):m
 $('moving').style.transform='scale('+Math.max(0,1+ratio*C.zoom)+')'
 $('moving').style.borderColor=C.aid&&Math.abs(left)<=great()?'#ffda47':'#6afaff'
 for(let k of document.querySelectorAll('#keys kbd')){
 k.classList.toggle('active',k.id===key())
 }
 $('progress').textContent=m==='♥'?'박동 '+sounded+' / '+beats.length:'입력 '+(idx+1)+' / '+r.total
 requestAnimationFrame(frame)
 }
 frame()
}

$('veil').onpointerdown=e=>{if(!e.button)tap?.('Space')}
document.addEventListener('pointerup',e=>{if(!e.button)release?.()})
onkeydown=e=>{
 if(e.key==='Escape'){cancelDrag();if(document.querySelector('.pick'))modal('')}
 if(tap&&['Space','KeyF','KeyJ','KeyD','KeyK'].includes(e.code)){e.preventDefault();if(!e.repeat)tap(e.code)}
}
onkeyup=e=>{if(e.code==='Space')release?.()}
=== END ===

=== FILE: dev.js ===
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
=== END ===

=== FILE: decisions.md ===
# 전투 6차 시안 결정 사항 (2026-12-21)

## 무엇을 만들었는지
- **선 인형 캐릭터 (SVG)**: `figure.js`를 신설하여 캐릭터를 도형 대신 관절이 있는 선 인형으로 그렸습니다. 대기, 예비 동작, 타격, 패링, 맞음, 쓰러짐 포즈를 보간(lerp)하여 부드럽게 전환합니다.
- **소울류 패링**: `parry.js`를 신설하여 적 턴의 패링 로직을 구현했습니다. 적 턴 내내 Space를 눌러 언제든 패링 동작을 취할 수 있으며, 150ms의 방어 시간과 350ms의 빈틈이 있습니다. 기존의 원이나 키 표시는 모두 제거했습니다.
- **흐트러짐 게이지**: 적 체력바 아래에 흐트러짐 게이지를 추가했습니다. 완벽/좋음 패링 시 게이지가 차오르며, 가득 차면 적이 무너지고 다음 타격 시 치명타(2배)가 적용됩니다.
- **적 패턴 4종**: 빠른 3연타, 늦춘 일격, 페이크, 잡기(보라색, 패링 불가) 패턴을 구현하여 눈으로 동작을 읽고 반응하도록 했습니다.
- **내 턴 입력 개선 (조절판 토글)**: 
  - 판정 좁히기와 기세 (`s.momentum`): 완벽 시 기세가 쌓여 데미지에 추가됩니다.
  - 욕심 내기 가속 게이지: 길게 누르기(━) 시 게이지가 가속하며, 무작위로 생성되는 앞칸(일반)과 뒤칸(완벽)을 맞추도록 했습니다.
  - 필살 카드 QTE: 오륜의 일격 등 3종 카드에 대해 화면에 F, J, D, K 키를 무작위로 짧게 띄우는 QTE 모드를 추가했습니다.
  - 적의 막는 자세: 내 입력 대기 중 적이 가끔 방어 포즈를 취하며, 이때 때리면 데미지가 0이 됩니다.

## 문서와 다르게 한 점 / 새로 정한 세부값
- **패링 빈틈 시간**: 기획에는 빈틈에 누르면 맞는다고 되어 있으나, 구현의 명확성을 위해 한 번 누르면 방어(150ms) + 빈틈(350ms) 동안은 다시 Space를 눌러도 무시되도록 처리했습니다. (연타 방지)
- **QTE 키 추가**: 기존 F, J 외에 D, K 키도 입력을 받아야 하므로, `keydown` 이벤트 리스너에 `KeyD`, `KeyK`를 추가했습니다.
- **간파의 자세 반격**: 간파의 자세로 낸 턴에 패링 완벽 성공 시, 무사시가 즉시 적에게 데미지를 주고 이펙트를 표시하도록 구현했습니다.

## 못 한 것
- 직접 확인 못 함 (브라우저 실행 불가)
- 세밀한 무기 궤적이나 히트박스 충돌 판정 대신, 타이밍 기반의 상태 머신과 포즈 애니메이션으로 타격 순간을 시각적으로 맞추었습니다.

결과: 못 돌림 (브라우저 실행 불가)
=== END ===