/* New Year 2027: fireworks off the helipad and a message on the street screen.
   Shows from Dec 31 2026 6 pm to Jan 3 2027 midnight, visitor's local time, then the
   tower goes back to normal on its own. Add ?ny to the URL to see it any time.
   Safe to delete this file and its <script> tag once it has expired. */
(() => {
  const now = new Date();
  const on = /[?&]ny\b/.test(location.search) || (now >= new Date(2026, 11, 31, 18) && now < new Date(2027, 0, 3));
  if (!on) return;

  const tower = document.getElementById('tower');
  document.body.classList.add('ny');

  // The street-level screen swaps AR's name for the new year.
  tower.insertAdjacentHTML('beforeend', '<div class="ny-screen" aria-hidden="true"><b>HAPPY NEW YEAR</b><strong>2027</strong><span>SUPER SOLDIERS</span></div>');
  const intro = document.querySelector('#outside .side p');
  if (intro) intro.insertAdjacentHTML('afterend', '<p class="ny-note">Happy New Year, Super Soldiers. Nick is setting off fireworks from the helipad. Big O asked him to stop. He did not stop.</p>');

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Fireworks canvas sits on the picture, under the clickable windows.
  const cv = document.createElement('canvas');
  cv.className = 'ny-sky';
  cv.setAttribute('aria-hidden', 'true');
  tower.querySelector('img').after(cv);
  const cx = cv.getContext('2d');
  let W = 0, H = 0;
  const size = () => {
    const r = tower.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
  };
  size(); addEventListener('resize', size);

  const COLORS = ['#ffffff', '#7fa6ff', '#2f6bff', '#ffd36b', '#bfe0ff'];
  const PADS = [[0.70, 0.27], [0.77, 0.76], [0.20, 0.79]];   // helipad, right roof, left roof (percent of picture)
  const SKY = [[0.04, 0.23, 0.04, 0.34], [0.58, 0.96, 0.03, 0.22]]; // dark sky: [x0, x1, y0, y1]
  const rockets = [], sparks = [];
  const rnd = (a, b) => a + Math.random() * (b - a);

  function launch() {
    const p = Math.random() < 0.55 ? PADS[0] : PADS[1 + (Math.random() < 0.5)];
    const s = p[0] < 0.5 ? SKY[0] : Math.random() < 0.7 ? SKY[1] : SKY[0];
    const tx = rnd(s[0], s[1]) * W, ty = rnd(s[2], s[3]) * H, x = p[0] * W, y = p[1] * H;
    const t = rnd(45, 65);
    rockets.push({ x, y, vx: (tx - x) / t, vy: (ty - y) / t, t, c: COLORS[Math.random() * COLORS.length | 0] });
  }
  function burst(r) {
    const n = 60 + (Math.random() * 40 | 0), sp = rnd(2.6, 3.8) * W / 640, two = Math.random() < 0.35;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rnd(-0.05, 0.05), v = sp * rnd(0.6, 1);
      sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(60, 95), max: 95,
        c: two && i % 2 ? COLORS[3] : r.c });
    }
  }

  let next = 0, last = 0;
  function frame(ms) {
    requestAnimationFrame(frame);
    if (document.hidden || document.getElementById('outside').hidden) return;
    if (ms - last < 30) return; last = ms;   // about 33 fps is plenty
    if (ms > next) { launch(); if (Math.random() < 0.3) launch(); next = ms + rnd(700, 1600); }
    cx.globalCompositeOperation = 'source-over';
    cx.clearRect(0, 0, W, H);
    cx.globalCompositeOperation = 'lighter';
    for (let i = rockets.length; i--;) {
      const r = rockets[i];
      r.x += r.vx; r.y += r.vy;
      cx.fillStyle = '#fff8e0'; cx.fillRect(r.x - 1.5, r.y - 1.5, 3, 4);
      cx.fillStyle = '#ffd36b66'; cx.fillRect(r.x - r.vx * 3 - 1, r.y - r.vy * 3, 2, 6);
      if (--r.t <= 0) { burst(r); rockets.splice(i, 1); }
    }
    for (let i = sparks.length; i--;) {
      const s = sparks[i];
      s.x += s.vx; s.y += s.vy; s.vx *= 0.965; s.vy = s.vy * 0.965 + 0.03;
      cx.globalAlpha = Math.max(0, s.life / s.max);
      cx.fillStyle = s.c;
      cx.beginPath(); cx.arc(s.x, s.y, 1.8, 0, 7); cx.fill();
      cx.globalAlpha *= 0.25; cx.beginPath(); cx.arc(s.x, s.y, 4.5, 0, 7); cx.fill();
      if (--s.life <= 0) sparks.splice(i, 1);
    }
    cx.globalAlpha = 1;
  }
  requestAnimationFrame(frame);
})();
