/*
 * Hopfield splash: a binary Hopfield network that stores the site owner's name
 * as a memory pattern and retrieves it from random noise via asynchronous
 * Glauber dynamics while the inverse temperature is annealed upward.
 * Shown once per browser session. The retrieved pattern stays on screen until
 * the visitor presses the Enter button; a click during retrieval fast-forwards.
 */
(function () {
  const root = document.documentElement;
  if (!root.classList.contains('splash-pending')) return;

  const finish = () => root.classList.remove('splash-pending', 'splash-open');
  root.classList.add('splash-open');
  let lang = 'en';
  try { lang = localStorage.getItem('academicSiteLanguage') === 'zh' ? 'zh' : 'en'; } catch (e) { /* default */ }
  const text = {
    en: { status: 'retrieving memory', done: 'memory retrieved', skip: 'click to fast-forward', enter: 'Enter Shang Gao’s Personal Website' },
    zh: { status: '正在提取记忆', done: '记忆已提取', skip: '点击快进', enter: '进入 Shang Gao 的个人网站' }
  }[lang];

  const overlay = document.createElement('div');
  overlay.className = 'splash';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Hopfield network intro');
  overlay.innerHTML =
    '<canvas class="splash-canvas"></canvas>' +
    '<div class="splash-hud splash-hud-top"><span>HOPFIELD NETWORK</span><span><span class="splash-status"></span><span class="splash-skip"></span></span></div>' +
    '<div class="splash-hud splash-hud-bottom">' +
      '<span class="splash-eq">E = −½ Σ<sub>ij</sub> w<sub>ij</sub> s<sub>i</sub> s<sub>j</sub></span>' +
      '<span class="splash-readout"></span>' +
      '<canvas class="splash-spark" width="120" height="28"></canvas>' +
      '<span class="splash-name">Shang Gao <em>(Gale)</em></span>' +
    '</div>' +
    '<button class="splash-enter" type="button"><span class="splash-enter-label"></span><span class="splash-enter-arrow" aria-hidden="true">→</span></button>';
  document.body.prepend(overlay);
  overlay.querySelector('.splash-status').textContent = text.status;
  overlay.querySelector('.splash-skip').textContent = text.skip;
  const enterButton = overlay.querySelector('.splash-enter');
  overlay.querySelector('.splash-enter-label').textContent = text.enter;

  const canvas = overlay.querySelector('.splash-canvas');
  const ctx = canvas.getContext('2d');
  const spark = overlay.querySelector('.splash-spark');
  const sctx = spark.getContext('2d');
  const readout = overlay.querySelector('.splash-readout');
  const status = overlay.querySelector('.splash-status');

  const css = getComputedStyle(overlay);
  const ink = css.getPropertyValue('--ink').trim() || '#17201e';
  const accent = css.getPropertyValue('--accent').trim() || '#315f60';
  const bg = css.getPropertyValue('--bg').trim() || '#ffffff';
  const line = css.getPropertyValue('--line').trim() || '#dce3df';

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth, H = window.innerHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.width = '100%'; canvas.style.height = '100%';
  ctx.scale(dpr, dpr);
  spark.width = 120 * dpr; spark.height = 28 * dpr;
  spark.style.width = '120px'; spark.style.height = '28px';
  sctx.scale(dpr, dpr);

  // Grid of units.
  const cell = W < 700 ? 5 : 7;
  const cols = Math.floor(W / cell), rows = Math.floor(H / cell);
  const N = cols * rows;
  const offX = (W - cols * cell) / 2, offY = (H - rows * cell) / 2;

  // Memory pattern ξ: a lateral-view brain rasterised onto the grid
  // (+1 on tissue, −1 on background and inside sulci).
  const off = document.createElement('canvas');
  off.width = cols; off.height = rows;
  const octx = off.getContext('2d');
  octx.fillStyle = '#000'; octx.fillRect(0, 0, cols, rows);
  const boxW = Math.min(cols * 0.78, rows * 0.74 * 1.25);
  const boxH = boxW / 1.25;
  const bx = (cols - boxW) / 2, by = (rows - boxH) / 2 - rows * 0.02;
  const P = (x, y) => [bx + x * boxW, by + y * boxH];
  const path = pts => {
    octx.beginPath(); octx.moveTo(...P(pts[0], pts[1]));
    for (let k = 2; k < pts.length; k += 6) octx.bezierCurveTo(...P(pts[k], pts[k + 1]), ...P(pts[k + 2], pts[k + 3]), ...P(pts[k + 4], pts[k + 5]));
  };
  octx.fillStyle = '#fff';
  // Brainstem.
  path([0.59, 0.62, 0.60, 0.72, 0.61, 0.82, 0.62, 0.90, 0.645, 0.93, 0.675, 0.93, 0.69, 0.89, 0.69, 0.80, 0.70, 0.70, 0.71, 0.62]);
  octx.closePath(); octx.fill();
  // Cerebellum.
  octx.beginPath(); octx.ellipse(...P(0.80, 0.75), boxW * 0.135, boxH * 0.12, -0.12, 0, Math.PI * 2); octx.fill();
  // Cerebrum (frontal pole on the left).
  path([0.03, 0.46,
        0.00, 0.22, 0.18, 0.04, 0.42, 0.03,
        0.62, 0.00, 0.86, 0.08, 0.95, 0.30,
        1.00, 0.44, 0.97, 0.58, 0.88, 0.62,
        0.78, 0.66, 0.68, 0.60, 0.58, 0.66,
        0.46, 0.74, 0.30, 0.74, 0.22, 0.66,
        0.16, 0.62, 0.06, 0.62, 0.03, 0.46]);
  octx.closePath(); octx.fill();
  // Sulci: carve dark grooves into the tissue.
  octx.strokeStyle = '#000'; octx.lineCap = 'round'; octx.lineJoin = 'round';
  const groove = (w, pts) => { octx.lineWidth = Math.max(1, boxW * w); path(pts); octx.stroke(); };
  groove(0.016, [0.20, 0.52, 0.32, 0.47, 0.46, 0.44, 0.62, 0.40]);            // lateral (Sylvian) fissure
  groove(0.014, [0.52, 0.04, 0.47, 0.16, 0.50, 0.26, 0.44, 0.40]);            // central sulcus
  groove(0.010, [0.40, 0.06, 0.36, 0.16, 0.39, 0.26, 0.34, 0.38]);            // precentral
  groove(0.010, [0.60, 0.05, 0.55, 0.17, 0.58, 0.27, 0.53, 0.38]);            // postcentral
  groove(0.010, [0.10, 0.24, 0.17, 0.20, 0.24, 0.24, 0.31, 0.20]);            // superior frontal
  groove(0.010, [0.08, 0.38, 0.15, 0.33, 0.22, 0.38, 0.30, 0.33]);            // inferior frontal
  groove(0.010, [0.66, 0.18, 0.74, 0.14, 0.80, 0.22, 0.88, 0.20]);            // intraparietal
  groove(0.010, [0.70, 0.34, 0.78, 0.30, 0.84, 0.40, 0.92, 0.40]);            // parieto-occipital
  groove(0.010, [0.26, 0.60, 0.36, 0.56, 0.46, 0.60, 0.56, 0.55]);            // superior temporal
  groove(0.013, [0.66, 0.635, 0.74, 0.60, 0.84, 0.66, 0.95, 0.60]);           // tentorium: cerebrum / cerebellum
  groove(0.010, [0.14, 0.10, 0.20, 0.14, 0.26, 0.10, 0.33, 0.13]);            // frontal gyri
  groove(0.010, [0.07, 0.30, 0.12, 0.27, 0.18, 0.31, 0.25, 0.28]);
  groove(0.010, [0.66, 0.08, 0.70, 0.12, 0.74, 0.06, 0.80, 0.10]);            // parietal gyri
  groove(0.010, [0.64, 0.26, 0.70, 0.24, 0.72, 0.30, 0.80, 0.29]);
  groove(0.010, [0.84, 0.48, 0.88, 0.44, 0.92, 0.50, 0.96, 0.47]);            // occipital
  groove(0.010, [0.32, 0.66, 0.40, 0.64, 0.46, 0.68, 0.54, 0.63]);            // inferior temporal
  groove(0.008, [0.70, 0.72, 0.76, 0.69, 0.84, 0.71, 0.91, 0.72]);            // cerebellar folia
  groove(0.008, [0.69, 0.77, 0.76, 0.75, 0.84, 0.77, 0.92, 0.77]);
  const pix = octx.getImageData(0, 0, cols, rows).data;
  const xi = new Int8Array(N);
  for (let i = 0; i < N; i++) xi[i] = pix[i * 4] > 110 ? 1 : -1;

  // Initial state: noise with a weak cue (small overlap) toward the stored memory.
  const s = new Int8Array(N);
  let overlapSum = 0;
  for (let i = 0; i < N; i++) {
    s[i] = Math.random() < 0.53 ? xi[i] : -xi[i];
    overlapSum += s[i] * xi[i];
  }
  const flipTime = new Float32Array(N).fill(-1);

  // With W = ξξᵀ/N the local field is h_i = ξ_i · m, and E/N = −m²/2.
  const order = new Uint32Array(N);
  for (let i = 0; i < N; i++) order[i] = i;
  let cursor = N;
  const shuffle = () => {
    for (let i = N - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; const t = order[i]; order[i] = order[j]; order[j] = t; }
    cursor = 0;
  };

  const RUN = 2300, FADE = 650;
  const CUE = 0.05; // weak external field toward the stored memory (avoids the mirror state −ξ)
  const energies = [];
  let start = null, phase = 'run', ended = false, raf = 0, skipTo = null;

  let lastStep = 0;
  function step(t) {
    const dt = Math.min(t - lastStep, 200); lastStep = t;
    // Anneal β from below the critical point (β = 1) to deep in the ordered phase.
    const p = Math.min(t / RUN, 1);
    const beta = 0.5 + 4.5 * p * p * p;
    const updates = Math.min(N, Math.floor(N * 0.07 * dt / 16.7));
    for (let k = 0; k < updates; k++) {
      if (cursor >= N) shuffle();
      const i = order[cursor++];
      const h = xi[i] * (overlapSum / N + CUE);
      const next = Math.random() < 1 / (1 + Math.exp(-2 * beta * h)) ? 1 : -1;
      if (next !== s[i]) { overlapSum += 2 * next * xi[i]; s[i] = next; flipTime[i] = t; }
    }
  }

  function draw(t, settle) {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const r = cell * 0.36;
    ctx.fillStyle = line;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      if (s[y * cols + x] < 0) ctx.fillRect(offX + x * cell + cell / 2 - 0.75, offY + y * cell + cell / 2 - 0.75, 1.5, 1.5);
    }
    for (let i = 0; i < N; i++) {
      if (s[i] < 0) continue;
      const x = i % cols, y = (i / cols) | 0;
      const recent = flipTime[i] >= 0 && t - flipTime[i] < 120;
      const inMemory = xi[i] > 0;
      ctx.globalAlpha = inMemory ? 1 : 1 - settle;
      ctx.fillStyle = recent ? accent : (inMemory && settle > 0 ? accent : ink);
      ctx.fillRect(offX + x * cell + cell / 2 - r, offY + y * cell + cell / 2 - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1;
  }

  function drawHud() {
    const m = overlapSum / N;
    const e = -0.5 * m * m;
    energies.push(e);
    readout.textContent = `N = ${N.toLocaleString('en-US')}   m = ${m.toFixed(3)}   E/N = ${e.toFixed(3)}`;
    sctx.clearRect(0, 0, 120, 28);
    sctx.strokeStyle = accent; sctx.lineWidth = 1.25; sctx.beginPath();
    const n = energies.length;
    energies.forEach((v, k) => {
      const x = n > 1 ? (k / (n - 1)) * 118 + 1 : 1;
      const y = 2 + (v / -0.5) * 24;
      k ? sctx.lineTo(x, y) : sctx.moveTo(x, y);
    });
    sctx.stroke();
  }

  function frame(now) {
    if (ended) return;
    if (start === null) start = now;
    if (skipTo !== null) { start = now - Math.max(RUN, now - start); skipTo = null; }
    const t = now - start;
    if (t < RUN) {
      step(t);
      draw(t, 0);
      drawHud();
    } else {
      if (phase === 'run') {
        // Snap any last stragglers to the memory so the name is crisp.
        for (let i = 0; i < N; i++) if (s[i] !== xi[i]) { overlapSum += 2 * xi[i] * xi[i]; s[i] = xi[i]; }
        overlapSum = N;
        drawHud();
        status.textContent = text.done;
        overlay.classList.add('is-retrieved');
        overlay.querySelector('.splash-skip').textContent = '';
        phase = 'hold';
        setTimeout(() => { if (!ended) enterButton.focus({ preventScroll: true }); }, 400);
      }
      const settle = Math.min((t - RUN) / 350, 1);
      draw(t, settle);
      // Once settled, the memory stays on screen; stop redrawing until the visitor enters.
      if (settle >= 1) return;
    }
    raf = requestAnimationFrame(frame);
  }

  function dismiss() {
    if (ended) return;
    ended = true;
    cancelAnimationFrame(raf);
    try { sessionStorage.setItem('hopfieldSplashSeen', '1'); } catch (e) { /* ignore */ }
    overlay.classList.add('is-leaving');
    finish();
    window.removeEventListener('keydown', onKey);
    setTimeout(() => overlay.remove(), FADE + 50);
  }

  // During retrieval a click (or any key) fast-forwards to the stored memory.
  const fastForward = () => { if (phase === 'run') skipTo = true; };
  const onKey = e => {
    if (phase === 'run') return fastForward();
    if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); dismiss(); }
  };
  overlay.addEventListener('click', e => { if (!enterButton.contains(e.target)) fastForward(); });
  enterButton.addEventListener('click', e => { e.stopPropagation(); dismiss(); });
  window.addEventListener('keydown', onKey);
  raf = requestAnimationFrame(frame);
})();
