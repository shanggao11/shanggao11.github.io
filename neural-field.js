/*
 * Homepage background: a sparse network of leaky integrate-and-fire neurons.
 * Neurons fire spontaneously at a low rate; spikes travel along axons with a
 * conduction delay and excite their targets. The cursor (or a finger) injects
 * current into nearby neurons, and a click delivers a strong stimulus pulse.
 */
(function () {
  const canvas = document.querySelector('.neural-field');
  if (!canvas) return;
  const host = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  const reduceMotion = false; // always animate, even with the OS reduce-motion setting

  const TAU = 320;          // membrane time constant (ms)
  const THRESH = 1;         // firing threshold
  const REFRACT = 450;      // refractory period (ms)
  const SPEED = 0.32;       // conduction speed (px/ms)
  const SPONT = 0.00006;    // spontaneous firing probability per ms
  const STIM_R = 130;       // cursor stimulation radius (px)
  const FLASH = 520;        // spike flash duration (ms)
  const ADAPT = 0.6;        // threshold increase per spike (spike-frequency adaptation)
  const TAU_A = 3000;       // adaptation decay time constant (ms)

  let W = 0, H = 0, dpr = 1;
  let neurons = [], edges = [], pulses = [];
  let colors = {};
  let pointer = { x: -9999, y: -9999, active: false };
  let running = false, visible = true, last = 0, raf = 0;
  const STORE_KEY = 'neuralFieldOff';
  let enabled = true;
  try { enabled = localStorage.getItem(STORE_KEY) !== '1'; } catch (e) { /* default on */ }

  function readColors() {
    const css = getComputedStyle(document.documentElement);
    const dark = document.documentElement.dataset.theme === 'dark';
    colors = {
      ink: css.getPropertyValue('--ink').trim(),
      accent: css.getPropertyValue('--accent').trim(),
      line: css.getPropertyValue('--line').trim(),
      muted: css.getPropertyValue('--muted').trim(),
      edgeAlpha: dark ? 0.55 : 0.75,
      nodeAlpha: dark ? 0.55 : 0.45
    };
  }

  function build() {
    const rect = host.getBoundingClientRect();
    W = rect.width; H = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Scatter neurons with a minimum spacing (dart throwing).
    const spacing = W < 700 ? 46 : 58;
    const target = Math.min(Math.floor((W * H) / (spacing * spacing)), 320);
    neurons = [];
    let tries = 0;
    while (neurons.length < target && tries < target * 30) {
      tries++;
      const x = Math.random() * W, y = Math.random() * H;
      if (neurons.every(n => (n.x - x) ** 2 + (n.y - y) ** 2 > (spacing * 0.62) ** 2)) {
        neurons.push({ x, y, v: Math.random() * 0.5, a: 0, lastSpike: -1e9, out: [] });
      }
    }

    // Connect each neuron to its nearest neighbours (directed, both ways).
    edges = [];
    const seen = new Set();
    neurons.forEach((n, i) => {
      const near = neurons
        .map((m, j) => ({ j, d: Math.hypot(m.x - n.x, m.y - n.y) }))
        .filter(o => o.j !== i && o.d < spacing * 2.3)
        .sort((a, b) => a.d - b.d)
        .slice(0, 4);
      near.forEach(({ j, d }) => {
        const key = i < j ? i + '-' + j : j + '-' + i;
        if (!seen.has(key)) { seen.add(key); edges.push({ a: i, b: j }); }
        n.out.push({ j, d, w: 0.52 + Math.random() * 0.2 });
      });
    });
    pulses = [];
  }

  function fire(i, t) {
    const n = neurons[i];
    if (t - n.lastSpike < REFRACT) return;
    n.lastSpike = t; n.v = 0; n.a += ADAPT;
    n.out.forEach(o => pulses.push({ from: i, to: o.j, t0: t, dur: o.d / SPEED, w: o.w }));
  }

  function update(t, dt) {
    const decay = Math.exp(-dt / TAU);
    const decayA = Math.exp(-dt / TAU_A);
    for (let i = 0; i < neurons.length; i++) {
      const n = neurons[i];
      n.a *= decayA;
      if (t - n.lastSpike < REFRACT) continue;
      n.v *= decay;
      if (pointer.active) {
        const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (d < STIM_R) n.v += (1 - d / STIM_R) * 0.0035 * dt;
      }
      if (Math.random() < SPONT * dt) n.v = THRESH + n.a;
      if (n.v >= THRESH + n.a) fire(i, t);
    }
    // Deliver spikes that have reached their target.
    for (let k = pulses.length - 1; k >= 0; k--) {
      const p = pulses[k];
      if (t - p.t0 >= p.dur) {
        const n = neurons[p.to];
        if (t - n.lastSpike >= REFRACT) { n.v += p.w; if (n.v >= THRESH + n.a) fire(p.to, t); }
        pulses.splice(k, 1);
      }
    }
    if (pulses.length > 1500) pulses.splice(0, pulses.length - 1500);
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    // Axons.
    ctx.strokeStyle = colors.line; ctx.globalAlpha = colors.edgeAlpha; ctx.lineWidth = 1;
    ctx.beginPath();
    edges.forEach(e => { const a = neurons[e.a], b = neurons[e.b]; ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); });
    ctx.stroke();

    // Travelling spikes: a short bright segment moving along the axon.
    ctx.strokeStyle = colors.accent; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    pulses.forEach(p => {
      const a = neurons[p.from], b = neurons[p.to];
      const u = (t - p.t0) / p.dur, u0 = Math.max(0, u - 0.28);
      ctx.globalAlpha = 0.9 * (1 - u * 0.5);
      ctx.beginPath();
      ctx.moveTo(a.x + (b.x - a.x) * u0, a.y + (b.y - a.y) * u0);
      ctx.lineTo(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u);
      ctx.stroke();
    });

    // Somata: brightness tracks membrane potential; spikes flash.
    neurons.forEach(n => {
      const since = t - n.lastSpike;
      if (since < FLASH) {
        const f = 1 - since / FLASH;
        ctx.globalAlpha = 0.18 * f; ctx.fillStyle = colors.accent;
        ctx.beginPath(); ctx.arc(n.x, n.y, 4 + 10 * (1 - f), 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.5 + 0.5 * f;
        ctx.beginPath(); ctx.arc(n.x, n.y, 2.2 + 1.8 * f, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.globalAlpha = colors.nodeAlpha + 0.4 * Math.min(n.v, 1);
        ctx.fillStyle = n.v > 0.5 ? colors.accent : colors.muted;
        ctx.beginPath(); ctx.arc(n.x, n.y, 2, 0, Math.PI * 2); ctx.fill();
      }
    });
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(now - (last || now), 50);
    last = now;
    update(now, dt);
    draw(now);
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running || reduceMotion || !enabled || !visible || document.hidden) return;
    running = true; last = 0; raf = requestAnimationFrame(frame);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }

  function setPointer(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    pointer.x = clientX - r.left; pointer.y = clientY - r.top;
    pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= W && pointer.y <= H;
  }

  // On/off switch for the background animation (remembered per browser).
  const toggle = document.querySelector('.field-toggle');
  function labelToggle() {
    if (!toggle) return;
    const zh = document.documentElement.lang === 'zh-CN';
    toggle.querySelector('.field-toggle-label').textContent = enabled
      ? (zh ? '关闭背景动画' : 'Turn off animation')
      : (zh ? '开启背景动画' : 'Turn on animation');
    toggle.setAttribute('aria-pressed', String(!enabled));
  }
  function setEnabled(on) {
    enabled = on;
    host.classList.toggle('field-off', !on);
    try { localStorage.setItem(STORE_KEY, on ? '0' : '1'); } catch (e) { /* ignore */ }
    if (on) start(); else { stop(); pointer.active = false; }
    labelToggle();
  }
  if (toggle) {
    toggle.addEventListener('pointerdown', e => e.stopPropagation());
    toggle.addEventListener('click', () => setEnabled(!enabled));
  }
  host.classList.toggle('field-off', !enabled);

  host.addEventListener('pointermove', e => setPointer(e.clientX, e.clientY));
  host.addEventListener('pointerleave', () => { pointer.active = false; });
  host.addEventListener('pointerdown', e => {
    if (!enabled) return;
    setPointer(e.clientX, e.clientY);
    const t = performance.now();
    neurons.forEach((n, i) => { if (Math.hypot(n.x - pointer.x, n.y - pointer.y) < STIM_R * 0.8) fire(i, t); });
    if (e.pointerType !== 'mouse') setTimeout(() => { pointer.active = false; }, 400);
  });

  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    visible ? start() : stop();
  }).observe(host);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  new MutationObserver(() => { readColors(); labelToggle(); if (!running) draw(performance.now()); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'lang'] });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { build(); if (!running) draw(performance.now()); }, 150);
  });

  readColors();
  labelToggle();
  build();
  draw(performance.now());
  start();
})();
