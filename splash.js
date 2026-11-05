/*
 * Hopfield splash: a binary Hopfield network that stores the site owner's name
 * as a memory pattern and retrieves it from random noise via asynchronous
 * Glauber dynamics while the inverse temperature is annealed upward.
 * Shown once per browser session; click, key, scroll or touch skips it.
 */
(function () {
  const root = document.documentElement;
  if (!root.classList.contains('splash-pending')) return;

  const finish = () => root.classList.remove('splash-pending');
  let lang = 'en';
  try { lang = localStorage.getItem('academicSiteLanguage') === 'zh' ? 'zh' : 'en'; } catch (e) { /* default */ }
  const text = {
    en: { status: 'retrieving memory', done: 'memory retrieved', skip: 'click to skip' },
    zh: { status: '正在提取记忆', done: '记忆已提取', skip: '点击跳过' }
  }[lang];

  const overlay = document.createElement('div');
  overlay.className = 'splash';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML =
    '<canvas class="splash-canvas"></canvas>' +
    '<div class="splash-hud splash-hud-top"><span>HOPFIELD NETWORK</span><span class="splash-status"></span></div>' +
    '<div class="splash-hud splash-hud-bottom">' +
      '<span class="splash-eq">E = −½ Σ<sub>ij</sub> w<sub>ij</sub> s<sub>i</sub> s<sub>j</sub></span>' +
      '<span class="splash-readout"></span>' +
      '<canvas class="splash-spark" width="120" height="28"></canvas>' +
      '<span class="splash-skip"></span>' +
    '</div>';
  document.body.prepend(overlay);
  overlay.querySelector('.splash-status').textContent = text.status;
  overlay.querySelector('.splash-skip').textContent = text.skip;

  const canvas = overlay.querySelector('.splash-canvas');
  const ctx = canvas.getContext('2d');
  const spark = overlay.querySelector('.splash-spark');
  const sctx = spark.getContext('2d');
  const readout = overlay.querySelector('.splash-readout');
  const status = overlay.querySelector('.splash-status');

  const css = getComputedStyle(root);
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
  const cell = W < 700 ? 5 : 9;
  const cols = Math.floor(W / cell), rows = Math.floor(H / cell);
  const N = cols * rows;
  const offX = (W - cols * cell) / 2, offY = (H - rows * cell) / 2;

  // Memory pattern ξ: the name rasterised onto the grid (+1 inside letters, −1 elsewhere).
  const off = document.createElement('canvas');
  off.width = cols; off.height = rows;
  const octx = off.getContext('2d');
  octx.fillStyle = '#000'; octx.fillRect(0, 0, cols, rows);
  octx.fillStyle = '#fff'; octx.textAlign = 'center'; octx.textBaseline = 'middle';
  const twoLines = cols / rows < 1.1;
  const font = size => `700 ${size}px Georgia, "Times New Roman", serif`;
  if (twoLines) {
    let size = rows * 0.24;
    octx.font = font(size);
    while (octx.measureText('Shang').width > cols * 0.82) { size *= 0.95; octx.font = font(size); }
    octx.fillText('Shang', cols / 2, rows * 0.4);
    octx.fillText('Gao', cols / 2, rows * 0.4 + size * 1.05);
  } else {
    let size = rows * 0.34;
    octx.font = font(size);
    while (octx.measureText('Shang Gao').width > cols * 0.8) { size *= 0.95; octx.font = font(size); }
    octx.fillText('Shang Gao', cols / 2, rows * 0.47);
  }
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

  const RUN = 2300, HOLD = 700, FADE = 650;
  const CUE = 0.05; // weak external field toward the stored memory (avoids the mirror state −ξ)
  const energies = [];
  let start = null, phase = 'run', ended = false, raf = 0;

  function step(t) {
    // Anneal β from below the critical point (β = 1) to deep in the ordered phase.
    const p = Math.min(t / RUN, 1);
    const beta = 0.5 + 4.5 * p * p * p;
    const updates = Math.floor(N * 0.07);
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
        phase = 'hold';
      }
      const settle = Math.min((t - RUN) / 350, 1);
      draw(t, settle);
      if (t > RUN + HOLD) return dismiss();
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
    ['click', 'keydown', 'wheel', 'touchstart'].forEach(ev => window.removeEventListener(ev, dismiss));
    setTimeout(() => overlay.remove(), FADE + 50);
  }

  ['click', 'keydown', 'wheel', 'touchstart'].forEach(ev => window.addEventListener(ev, dismiss, { passive: true }));
  raf = requestAnimationFrame(frame);
})();
