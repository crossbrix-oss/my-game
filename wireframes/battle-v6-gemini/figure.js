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
