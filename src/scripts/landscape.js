const NS = 'http://www.w3.org/2000/svg';
const scene = document.getElementById('scene');
if (scene) {
let seed = 11;
const rnd = (a = 0, b = 1) => (seed = (seed * 16807) % 2147483647, a + (b - a) * seed / 2147483647);
const el = (tag, attrs, parent = scene) => {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  parent.appendChild(n);
  return n;
};
// jagged ridge: midpoint displacement between hand-placed control points
function ridge(pts, rough = .09, depth = 4) {
  for (let d = 0; d < depth; d++) {
    const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = [pts[i - 1], pts[i]];
      out.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + rnd(-1, 1) * (b[0] - a[0]) * rough], b);
    }
    pts = out;
  }
  return pts;
}
const d = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
const line = (path, cls = '', delay = 0, parent) => {
  const draws = !cls.includes('dots');
  return el('path', { d: path, class: `line ${cls} ${draws ? 'draw' : ''}`, pathLength: draws ? 1 : 1000, style: `animation-delay:${delay}s` }, parent);
};
const mass = (pts, base, cls, delay) => {
  el('path', { d: d(pts) + `L${pts.at(-1)[0]} ${base}L${pts[0][0]} ${base}Z`, class: 'land' });
  line(d(pts), cls, delay);
};

// sky bodies sit behind the mountain
const sky = el('g', {});

// slow clouds, drawn behind every mountain
const clouds = el('g', {});
for (const [cx, cy, s, dur] of [[640,120,1,90],[1180,70,.7,130],[300,60,.55,160]]) {
  const g = el('g', { class: 'cloud', style: `--dur:${dur}s` }, clouds);
  el('path', { d: `M${cx-60*s} ${cy}h${120*s} M${cx-34*s} ${cy-9*s}h${86*s} M${cx-78*s} ${cy+9*s}h${70*s}`, class: 'line faint' }, g);
}

// far range
mass(ridge([[-20,390],[140,335],[300,365],[470,300],[640,380]], .07), 460, 'faint', .5);
mass(ridge([[980,390],[1130,300],[1240,325],[1360,270],[1460,300]], .07), 460, 'faint', .6);

// Lawu: broad cone with a serrated multi-peak summit
const lawu = ridge([[210,446],[380,412],[540,356],[690,276],[780,234],[822,242],[868,214],[912,236],[956,222],[1010,250],[1110,320],[1260,402],[1440,446]], .045);
mass(lawu, 460, '', 0);
// gullies running down from the summit
for (let i = 0; i < 26; i++) {
  const [x, y] = lawu[Math.floor(rnd(lawu.length * .18, lawu.length * .82))];
  const lean = (x - 890) * rnd(.4, .9), len = rnd(40, 130);
  line(d(ridge([[x, y + 5], [x + lean * .5, y + len * .5], [x + lean, Math.min(y + len, 425)]], .12, 3)), i % 3 ? 'faint dots' : 'faint', .8);
}
// contour dots
for (let k = 1; k <= 7; k++)
  line(d(lawu.map(([x, y]) => [x, y + k * 24 + Math.sin(x / 60 + k) * 5]).filter(p => p[1] < 428)), 'faint dots');

// low hills in front of the mountain
mass(ridge([[-20,425],[120,396],[270,418],[430,402],[610,446],[760,450]], .04), 470, 'soft', 1);
mass(ridge([[820,450],[980,420],[1100,432],[1230,400],[1330,414],[1460,396]], .04), 470, 'soft', 1.1);

// joglo roofs and village trees
function joglo(x, y, s) {
  line(`M${x-26*s} ${y}L${x-12*s} ${y-9*s}L${x-6*s} ${y-22*s}L${x+6*s} ${y-22*s}L${x+12*s} ${y-9*s}L${x+26*s} ${y}Z M${x-18*s} ${y}v${9*s} M${x+18*s} ${y}v${9*s} M${x} ${y}v${9*s}`, 'soft', 1.8);
}
joglo(1160, 432, .9); joglo(1212, 428, .65); joglo(238, 428, .7);
for (let i = 0; i < 46; i++) {
  const x = i % 2 ? rnd(40, 520) : rnd(1010, 1420), y = rnd(428, 452), r = rnd(3, 8);
  line(`M${x} ${y}v-${r} m${-r} 0a${r} ${r*.9} 0 1 1 ${r*2} 0a${r} ${r*.6} 0 1 1 ${-r*2} 0`, 'soft', 1.9);
}

// river: Bengawan Solo
line('M-20 462C300 456 520 470 760 464S1200 452 1460 460', 'soft', 1.2);
const water = el('g', { class: 'water' });
for (let i = 0; i < 190; i++) {
  const y = 470 + Math.pow(rnd(), 1.4) * 125, x = rnd(-60, 1440), w = rnd(8, 20) + (y - 470) * rnd(.1, .5);
  line(`M${x} ${y}h${w}`, i % 4 ? 'faint' : 'soft', 1.4 + rnd(0, .8), water);
}
// getek: ferry raft with a boatman
const raft = el('g', { class: 'raft' });
line('M640 522h92l-8 7h-76z M660 522v-12h34v12 M655 510l22-9 22 9 M716 522v-20 M716 502a4 4 0 1 0 .1 0 M726 488l-14 50', '', 2.4, raft);

// foreground bank
mass(ridge([[-20,500],[70,478],[160,512],[250,530],[340,578],[430,610]], .1), 610, '', 1.3);
mass(ridge([[1120,610],[1230,566],[1320,574],[1460,540]], .08), 610, '', 1.4);
function palm(x, y, h, lean) {
  const tx = x + lean, ty = y - h;
  line(`M${x} ${y}Q${x + lean*.1} ${y - h*.6} ${tx} ${ty}`, '', 1.7);
  line(`M${x+6} ${y}Q${x + lean*.1 + 5} ${y - h*.6} ${tx+2} ${ty+3}`, '', 1.7);
  for (const [dx, dy] of [[-58,8],[-46,-22],[-14,-42],[24,-38],[52,-18],[60,14]]) {
    const cx = tx + dx*.5, cy = ty + dy - 16, ex = tx + dx, ey = ty + dy;
    line(`M${tx} ${ty}Q${cx} ${cy} ${ex} ${ey}`, '', 2.2);
    for (let t = .25; t < 1; t += .13) {
      const px = (1-t)**2*tx + 2*(1-t)*t*cx + t*t*ex, py = (1-t)**2*ty + 2*(1-t)*t*cy + t*t*ey;
      line(`M${px} ${py}l${dx*.12} ${14*(1-t*.5)}`, 'soft', 2.6);
    }
  }
}
palm(96, 490, 190, 34); palm(176, 515, 135, 52); palm(1360, 558, 150, -38);
for (let i = 0; i < 110; i++) {
  const left = i % 3, x = left ? rnd(0, 330) : rnd(1180, 1440);
  const y = left ? 505 + x * .22 + rnd(0, 30) : 590 - (x - 1180) * .15 + rnd(0, 20);
  line(`M${x} ${y}q${rnd(-3,3)} -8 ${rnd(-7,7)} -${rnd(9,18)}`, 'soft', 2.4);
}

// time of day follows Surakarta (WIB). Append #pagi, #siang, #sore or #malam to preview.
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const phase = h => h >= 5 && h < 10 ? 'pagi' : h >= 10 && h < 15 ? 'siang' : h >= 15 && h < 18 ? 'sore' : 'malam';
const sample = { pagi: 7, siang: 12, sore: 17, malam: 21 };
const clock = document.getElementById('clock');
let painted = '';

function paintSky(hour) {
  const time = phase(Math.floor(hour));
  document.documentElement.dataset.time = time;
  const key = time + Math.floor(hour * 4);
  if (key === painted) return;
  painted = key;
  sky.replaceChildren();
  const night = time === 'malam';
  const t = night ? ((hour + 6) % 24) / 12 : (hour - 5) / 13;
  const x = 760 + 520 * Math.min(Math.max(t, 0), 1);
  const y = 215 - Math.sin(Math.PI * Math.min(Math.max(t, .08), .92)) * 95;
  if (night) {
    el('path', { d: `M${x} ${y-22}a22 22 0 1 0 20 32a18 18 0 0 1 -20 -32z`, class: 'line' }, sky);
    seed = 99;
    for (let i = 0; i < 80; i++)
      el('circle', { cx: rnd(0, 1440), cy: rnd(0, 300), r: rnd(.5, 1.5), class: i % 5 ? 'ink' : 'ink twinkle', opacity: rnd(.2, .8), style: `animation-delay:-${rnd(0, 5)}s` }, sky);
  } else {
    el('circle', { cx: x, cy: y, r: 24, class: 'line' }, sky);
    const flock = el('g', { class: 'birds' }, sky);
    for (const [bx, by] of [[560,214],[592,198],[618,226]])
      el('path', { d: `M${bx-9} ${by}q5 -6 9 0q4 -6 9 0`, class: 'line soft' }, flock);
  }
}

const forced = sample[location.hash.slice(1)];
function tick() {
  const [h, m] = fmt.format(new Date()).split(':').map(Number);
  if (clock) clock.textContent = `Surakarta, ${fmt.format(new Date()).replace(':', '.')} WIB`;
  paintSky(forced ?? h + m / 60);
}
tick();
setInterval(tick, 30_000);

// drop the dash pattern once a line is drawn, so strokes stay whole at any screen size
scene.addEventListener('animationend', e => e.animationName === 'draw' && e.target.classList.remove('draw'));

// stop animating while the scene is off screen
new IntersectionObserver(([entry]) => scene.classList.toggle('paused', !entry.isIntersecting)).observe(scene);

// phones: frame the mountain instead of cropping it
const narrow = matchMedia('(max-width: 760px)');
const frame = () => {
  scene.setAttribute('viewBox', narrow.matches ? '400 100 940 500' : '0 0 1440 600');
  scene.setAttribute('preserveAspectRatio', narrow.matches ? 'xMidYMax meet' : 'xMidYMax slice');
};
narrow.addEventListener('change', frame);
frame();
}
