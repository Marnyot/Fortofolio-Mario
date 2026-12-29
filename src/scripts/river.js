// The Bengawan Solo, seen from above: it leaves the hero, bends into the left margin
// and carries a raft down the page as you scroll.
const NS = 'http://www.w3.org/2000/svg';
const wrap = document.getElementById('downstream');
const svg = document.getElementById('river');

if (wrap && svg) {
  const content = wrap.querySelector('main');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, attrs, parent = svg) => {
    const node = document.createElementNS(NS, tag);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    parent.appendChild(node);
    return node;
  };
  const raft = document.getElementById('raft');
  let W, H, gutter, narrow;

  const ease = (t) => t * t * (3 - 2 * t);
  const centre = (y) => {
    const home = gutter * 0.46 + Math.sin(y / 230) * gutter * 0.17 + Math.sin(y / 89) * (narrow ? 2 : 7);
    const bend = narrow ? 150 : 250;
    const edge = Math.min(y, H - y);
    return edge < bend ? W * 0.5 + (home - W * 0.5) * ease(Math.max(edge, 0) / bend) : home;
  };
  const half = (y) => (narrow ? 11 : 30) + Math.sin(y / 140) * (narrow ? 2 : 6) + Math.max(0, 1 - y / 260) * (narrow ? 20 : 70) + Math.max(0, 1 - (H - y) / 260) ** 2 * (narrow ? 76 : 68);

  function draw() {
    W = wrap.clientWidth;
    H = wrap.clientHeight;
    wrapTop = wrap.getBoundingClientRect().top + scrollY;
    gutter = parseFloat(getComputedStyle(content).paddingLeft);
    narrow = W < 768;
    svg.replaceChildren();

    const scene = el('g', {});
    const path = (d, cls = '') => el('path', { d, class: `line ${cls}` }, scene);

    let seed = 5;
    const rnd = (a, b) => ((seed = (seed * 16807) % 2147483647), a + ((b - a) * seed) / 2147483647);

    for (const side of [-1, 1]) {
      let bank = '', shore = '';
      for (let i = 0; i <= Math.ceil(H / 12); i++) {
        const y = Math.min(i * 12, H);
        const x = centre(y) + side * half(y) + rnd(-1.4, 1.4);
        bank += `${y ? 'L' : 'M'}${x.toFixed(1)} ${y}`;
        shore += `${y ? 'L' : 'M'}${(x + side * (narrow ? 4 : 9)).toFixed(1)} ${y}`;
      }
      path(bank);
      path(shore, 'faint dots');
    }

    // water
    for (let y = 30; y < H; y += 26) {
      const w = rnd(6, half(y) * 0.9);
      const x = centre(y) + rnd(-half(y) * 0.7, half(y) * 0.7 - w);
      path(`M${x} ${y}h${w}`, 'soft');
    }

    // grass and trees on the banks
    for (let y = 120; y < H - 40; y += narrow ? 130 : 86) {
      const side = !narrow && rnd(0, 1) > 0.45 ? 1 : -1; // on phones the right bank touches the text
      const x = centre(y) + side * (half(y) + (narrow ? 8 : rnd(18, 44)));
      if (rnd(0, 1) > 0.55 && !narrow) {
        const r = rnd(5, 11);
        path(`M${x} ${y}v-${r} m-${r} 0a${r} ${r * 0.9} 0 1 1 ${r * 2} 0a${r} ${r * 0.6} 0 1 1 -${r * 2} 0`, 'soft');
      } else {
        for (let i = -2; i <= 2; i++) path(`M${x + i * 4} ${y}q${i} -6 ${i * 3} -${rnd(7, 15)}`, 'soft');
      }
    }

    // a landing stage and a joglo wherever a section begins
    wrap.querySelectorAll('[data-stop]').forEach((stop) => {
      const y = stop.getBoundingClientRect().top - wrap.getBoundingClientRect().top + (narrow ? 60 : 96);
      const x = centre(y) + half(y);
      const end = gutter - (narrow ? 6 : 28);
      if (end - x < 8) return;
      path(`M${x - 6} ${y}H${end} M${x - 6} ${y + 7}H${end} M${x + 4} ${y}v15 M${(x + end) / 2} ${y}v15`, 'soft');
      if (!narrow) path(`M${end - 52} ${y - 8}l14 -9 6 -13h12l6 13 14 9z M${end - 44} ${y - 8}v8 M${end - 8} ${y - 8}v8`);
    });

    aim();
    y = target;
    place();
  }

  // the raft glides toward the middle of the screen
  let y = 0, target = 0, frame = 0, wrapTop = 0;

  function aim() {
    target = Math.min(Math.max(scrollY + innerHeight * 0.55 - wrapTop, 60), H - 60);
  }

  function place() {
    const lean = (Math.atan2(centre(y + 6) - centre(y - 6), 12) * -180) / Math.PI;
    raft.style.transform = `translate3d(${centre(y)}px, ${y}px, 0) rotate(${lean}deg) scale(${narrow ? 0.55 : 1})`;
  }

  function step() {
    y += (target - y) * (calm ? 1 : 0.09);
    place();
    frame = Math.abs(target - y) > 0.3 ? requestAnimationFrame(step) : 0;
  }

  addEventListener('scroll', () => {
    aim();
    frame ||= requestAnimationFrame(step);
  }, { passive: true });
  new ResizeObserver(draw).observe(wrap);
}
