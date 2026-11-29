import { DitherBody, DitherStatic, renderTerrain } from './dither.js';
import { INTEL, SHELLS, FACTIONS, MARKS, ZONES, DURANDAL } from './data.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = (n, l = 2) => String(n).padStart(l, '0');
const GLYPHS = '█▓▒░▚▞▙▟/\\<>#01';

/* ==========================================================================
   memory: collected intel persists between visits; each new run loses one
   ========================================================================== */
const STORE = 'tc4-imprint';
const mem = (() => {
  try { return JSON.parse(localStorage.getItem(STORE)) || { got: [], runs: 0, lost: null }; }
  catch { return { got: [], runs: 0, lost: null }; }
})();
const saveMem = () => { try { localStorage.setItem(STORE, JSON.stringify(mem)); } catch {} };
const got = new Set(mem.got);
const TOTAL = Object.keys(INTEL).length;

/* ==========================================================================
   sound: synthesised, off unless chosen
   ========================================================================== */
const audio = {
  ctx: null, on: false, drone: null,
  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    const g = this.ctx.createGain(); g.gain.value = 0; g.connect(this.ctx.destination);
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220; lp.Q.value = 6; lp.connect(g);
    [55, 55.4, 82.4].forEach((f) => { const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(lp); o.start(); });
    const lfo = this.ctx.createOscillator(); const lg = this.ctx.createGain(); lfo.frequency.value = .07; lg.gain.value = 120; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    this.drone = g;
  },
  set(on) {
    this.on = on;
    if (on) { this.init(); if (!this.ctx) return; this.ctx.resume(); this.drone.gain.setTargetAtTime(.035, this.ctx.currentTime, 1.2); }
    else if (this.ctx) this.drone.gain.setTargetAtTime(0, this.ctx.currentTime, .3);
    const b = $('#snd-btn'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Sound on' : 'Sound off';
  },
  blip(freq = 880, dur = .06, type = 'square', vol = .05) {
    if (!this.on || !this.ctx) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * .5, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + dur + .02);
  },
};
document.addEventListener('pointerover', (e) => { if (e.target.closest('button, a')) audio.blip(1600, .025, 'square', .02); });

/* ==========================================================================
   text scramble: the one motion language. Text resolves the way a corrupted
   imprint does, from block noise into signal.
   ========================================================================== */
function scramble(el, { dur = 700, text } = {}) {
  const final = text ?? el.dataset.final ?? el.textContent;
  el.dataset.final = final;
  if (RM) { el.textContent = final; return; }
  const start = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - start) / dur);
    let out = '';
    for (let i = 0; i < final.length; i++) {
      const ch = final[i];
      if (ch === ' ' || ch === '\n') { out += ch; continue; }
      out += (i / final.length) < p * 1.15 - .1 ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(step); else el.textContent = final;
  };
  requestAnimationFrame(step);
}

/* ==========================================================================
   HUD
   ========================================================================== */
const hud = $('.hud');
const ticker = $('#hud-ticker');
let tickTimer;
function tick(html, cls = '', hold = 3200) {
  clearTimeout(tickTimer);
  ticker.className = '';
  ticker.innerHTML = `<span class="${cls}">${html}</span>`;
  if (!cls) scramble(ticker.firstChild, { dur: 450 });
  if (hold) tickTimer = setTimeout(() => { ticker.textContent = 'Link stable'; }, hold);
}

let t0 = 0;
function clock() {
  if (!t0) return;
  const s = Math.floor((Date.now() - t0) / 1000);
  $('#hud-clock').textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
}
setInterval(clock, 1000);

/* timeline rail, built from the sections themselves */
const sections = $$('main .sec');
$('#rail').innerHTML = sections.map((s) => `<li><a href="#${s.id}"><span>${s.dataset.year} / ${s.dataset.zone}</span></a></li>`).join('');
const railLinks = $$('#rail a');

let currentZone = '';
const secObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const s = e.target, i = sections.indexOf(s);
    railLinks.forEach((a, j) => (j === i ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')));
    if (s.dataset.zone !== currentZone) {
      currentZone = s.dataset.zone;
      scramble($('#hud-zone'), { text: currentZone.toUpperCase(), dur: 400 });
    }
    if (s.dataset.durandal && !s.dataset.heard) { s.dataset.heard = 1; hijack(DURANDAL[s.dataset.durandal]); }
  });
}, { rootMargin: '-45% 0px -45% 0px' });
sections.forEach((s) => secObs.observe(s));

function hijack(line) {
  hud.classList.add('is-hijack');
  audio.blip(110, .5, 'sawtooth', .06);
  tick(line, 'ai', 4200);
  setTimeout(() => hud.classList.remove('is-hijack'), RM ? 4200 : 900);
}

/* headings resolve the first time they come into view */
const headObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { scramble(e.target, { dur: 900 }); headObs.unobserve(e.target); } });
}, { threshold: .6 });
$$('[data-scramble]').forEach((h) => headObs.observe(h));

/* ==========================================================================
   intel + codex
   ========================================================================== */
$('#intel-total').textContent = TOTAL;
function renderCodex() {
  $('#intel-count').textContent = pad(got.size);
  $('#codex-list').innerHTML = Object.entries(INTEL).map(([k, v]) => got.has(k)
    ? `<li><h3>${v.t}</h3><p>${v.d}</p></li>`
    : `<li class="is-sealed"><h3>Sealed fragment</h3><p>${'░'.repeat(18)}</p></li>`).join('');
}
function collect(key, el) {
  el.classList.add('is-got');
  if (got.has(key) || !INTEL[key]) return;
  got.add(key); mem.got = [...got]; saveMem();
  renderCodex();
  const btn = $('#intel-btn'); btn.classList.remove('is-ping'); void btn.offsetWidth; btn.classList.add('is-ping');
  tick(`<span class="got">Intel recovered</span> / ${INTEL[key].t}`, 'got-wrap');
  audio.blip(1320, .08);
}
const intelObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { collect(e.target.dataset.intel, e.target); intelObs.unobserve(e.target); } });
}, { rootMargin: '0px 0px -30% 0px', threshold: 1 });
const watchIntel = (root = document) => $$('[data-intel]', root).forEach((el) => {
  if (got.has(el.dataset.intel)) el.classList.add('is-got');
  intelObs.observe(el);
});

const codex = $('#codex'), intelBtn = $('#intel-btn');
function setCodex(open) {
  codex.hidden = !open; intelBtn.setAttribute('aria-expanded', open);
  if (open) { $('#codex-close').focus(); audio.blip(660, .05); } else intelBtn.focus();
}
intelBtn.addEventListener('click', () => setCodex(codex.hidden));
$('#codex-close').addEventListener('click', () => setCodex(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !codex.hidden) setCodex(false); });
$('#snd-btn').addEventListener('click', () => audio.set(!audio.on));

/* ==========================================================================
   dithered bodies: only animate while on screen
   ========================================================================== */
const P = { paper: '#E4E6DF', ink: '#000000', acid: '#CFFF04', signal: '#FF2E4C', cobalt: '#2440FF', steel: '#9A9E97' };
const planet = new DitherBody($('#planet'), { size: 200, seed: 4, palette: [P.ink, P.steel, P.acid], speed: .012, light: [-.7, -.35, .62] });
const moon = new DitherBody($('#moon'), { size: 180, seed: 12, kind: 'moon', squash: .74, palette: [P.ink, '#3c4a00', P.acid], speed: .02, light: [.8, -.3, .5] });
const exfilBody = new DitherBody($('#exfil-body'), { size: 200, seed: 4, palette: [P.ink, '#7a9600', P.acid], speed: .03, light: [.5, -.5, .7] });
const stat = new DitherStatic($('#static'), { w: 240, h: 150, palette: [P.ink, '#2a2a2a', P.steel] });
const live = new Map([[$('#planet'), planet], [$('#moon'), moon], [$('#exfil-body'), exfilBody], [$('#static'), stat]]);
if (!RM) {
  const visObs = new IntersectionObserver((entries) => entries.forEach((e) => {
    const r = live.get(e.target); e.isIntersecting ? r.start() : r.stop();
  }));
  live.forEach((_, c) => visObs.observe(c));
}

/* ==========================================================================
   hero word: cursor proximity thins the letters like a heat shimmer on a scanner
   ========================================================================== */
const word = $('.hero__word');
word.innerHTML = [...word.textContent].map((c) => `<span class="ch">${c}</span>`).join('');
const chars = $$('.ch', word);
function fitWord() {
  word.style.fontSize = '100px';
  chars.forEach((c) => { c.style.fontVariationSettings = ''; });
  const w = chars[chars.length - 1].getBoundingClientRect().right - chars[0].getBoundingClientRect().left;
  const target = word.parentElement.clientWidth * .985;
  word.style.fontSize = `${(100 * target) / w}px`;
}
fitWord(); document.fonts?.ready.then(fitWord); addEventListener('resize', fitWord);
if (!RM && matchMedia('(pointer: fine)').matches) {
  let mx = -9999, my = -9999, raf = 0;
  const apply = () => {
    raf = 0;
    chars.forEach((c) => {
      const r = c.getBoundingClientRect();
      const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
      const k = Math.max(0, 1 - d / 420);
      c.style.fontVariationSettings = `"wdth" ${125 - k * 55}, "wght" ${900 - k * 720}`;
    });
  };
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
}

/* cursor coordinate readout */
const ret = $('#reticle'), retxy = $('#reticle-xy');
addEventListener('pointermove', (e) => {
  ret.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  retxy.textContent = `X${pad(e.clientX, 4)} Y${pad(Math.round(e.clientY + scrollY), 5)}`;
}, { passive: true });

/* ==========================================================================
   scroll-linked: voyage marker, silence counter, distress carrier wave
   ========================================================================== */
const voyage = $('.voyage__line'), ship = $('#s-ship'), silence = $('#s-silence'), years = $('#silence-years');
function progress(el) {
  const r = el.getBoundingClientRect();
  return Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight)));
}
let sraf = 0;
function onScroll() {
  sraf = 0;
  voyage.style.setProperty('--p', Math.min(1, Math.max(0, (progress(ship) - .35) / .5)).toFixed(3));
  const sp = progress(silence);
  const y = Math.round(Math.min(1, Math.max(0, (sp - .2) / .5)) * 98);
  if (years.textContent !== pad(y)) years.textContent = pad(y);
  stat.signal = Math.max(0, (sp - .55) / .25);
  if (RM) stat.render();
}
addEventListener('scroll', () => { if (!sraf) sraf = requestAnimationFrame(onScroll); }, { passive: true });

/* ==========================================================================
   shell bay: procedural lattice bodies
   ========================================================================== */
const lat = $('#lattice'), lctx = lat.getContext('2d');
let shell = SHELLS[0], spin = 0, latRun = false, latLast = 0;

function sizeLattice() {
  const r = lat.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  lat.width = Math.max(1, r.width * dpr); lat.height = Math.max(1, r.height * dpr);
}
function widthAt(prof, y) {
  for (let i = 1; i < prof.length; i++) {
    if (y <= prof[i][0]) { const [y0, w0] = prof[i - 1], [y1, w1] = prof[i]; const t = (y - y0) / (y1 - y0 || 1); return w0 + (w1 - w0) * t; }
  }
  return prof[prof.length - 1][1];
}
function drawLattice(t) {
  const W = lat.width, H = lat.height;
  lctx.clearRect(0, 0, W, H);
  const rows = 34, seg = 12, h = H * .82, top = H * .09, cx = W / 2, sc = h;
  const pts = [];
  for (let r = 0; r <= rows; r++) {
    const y = r / rows; let w = widthAt(shell.prof, y);
    if (shell.rough) w *= 1 + Math.sin(r * 2.7) * .08;
    const ring = [];
    for (let s = 0; s < seg; s++) {
      const a = (s / seg) * Math.PI * 2 + spin + (r % 2 ? Math.PI / seg : 0);
      let x = Math.cos(a) * w, z = Math.sin(a) * w * .62;
      if (shell.glitch && Math.random() < .04) x += (Math.random() - .5) * .12;
      ring.push([cx + x * sc, top + y * h + z * sc * .18, z]);
    }
    pts.push(ring);
  }
  const line = (a, b, front) => {
    lctx.strokeStyle = front ? '#CFFF04' : 'rgba(207,255,4,.22)';
    lctx.beginPath(); lctx.moveTo(a[0], a[1]); lctx.lineTo(b[0], b[1]); lctx.stroke();
  };
  lctx.lineWidth = Math.max(1, W / 900);
  for (let r = 0; r <= rows; r++) for (let s = 0; s < seg; s++) {
    const p = pts[r][s], q = pts[r][(s + 1) % seg];
    const front = p[2] + q[2] > 0;
    if (r % 3 === 0) line(p, q, front);
    if (r < rows) {
      const n = pts[r + 1][s];
      line(p, n, front && n[2] > 0);
      if ((r + s) % 2 === 0) line(p, pts[r + 1][(s + 1) % seg], front);
    }
  }
  // scan plane
  const sy = top + ((t * .18) % 1) * h;
  lctx.fillStyle = 'rgba(228,230,223,.9)'; lctx.fillRect(W * .18, sy, W * .64, Math.max(1, H / 500));
  lctx.font = `${Math.round(W / 70)}px "Martian Mono", monospace`; lctx.fillStyle = '#9A9E97';
  lctx.fillText(`PRINT LAYER ${pad(Math.floor(((t * .18) % 1) * 412), 3)}/412`, W * .04, H * .05);
  lctx.fillText(`FRAME ${shell.id.toUpperCase()}`, W * .04, H * .97);
}
function latLoop(ts) {
  if (!latRun) return;
  if (ts - latLast > 33) { spin += .012; latLast = ts; drawLattice(ts / 1000); }
  requestAnimationFrame(latLoop);
}
function selectShell(i, focus) {
  shell = SHELLS[i];
  $$('#shell-list button').forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; if (j === i && focus) b.focus(); });
  const s = shell;
  $('#shell-readout').innerHTML = `
    <h3>${s.name}</h3>
    <p class="role">${s.role}</p>
    <p>${s.text}</p>
    ${s.frag ? '<p class="frag">[FRAGMENT NOT RECOVERED] Role and abilities missing from this imprint.</p>' : ''}
    <div class="bars">${Object.entries(s.stats).map(([k, v]) => `<div class="bar"><span>${k}</span><i style="--v:${v}"></i></div>`).join('')}</div>
    <p class="role">Relative profile. Illustrative, not game stats.</p>
    <a class="bay__link" href="runners/${s.id}.html">Open the ${s.name} dossier</a>`;
  scramble($('#shell-readout h3'), { dur: 500 });
  audio.blip(520 + i * 60, .07, 'triangle', .06);
  if (RM) drawLattice(0);
}
$('#shell-list').innerHTML = SHELLS.map((s, i) => `<li role="presentation"><button role="tab" type="button" aria-controls="shell-readout"><small>${pad(i + 1)}</small><b>${s.name}</b><em></em></button></li>`).join('');
$$('#shell-list button').forEach((b, i) => {
  b.addEventListener('click', () => selectShell(i));
  b.addEventListener('keydown', (e) => {
    const n = SHELLS.length, cur = SHELLS.indexOf(shell);
    if (['ArrowDown', 'ArrowRight'].includes(e.key)) { e.preventDefault(); selectShell((cur + 1) % n, true); }
    if (['ArrowUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); selectShell((cur - 1 + n) % n, true); }
  });
});
sizeLattice(); selectShell(0); drawLattice(0);
addEventListener('resize', () => { sizeLattice(); drawLattice(0); });
new IntersectionObserver(([e]) => {
  if (e.isIntersecting && !RM) { if (!latRun) { latRun = true; requestAnimationFrame(latLoop); } } else latRun = false;
}).observe(lat);

/* ==========================================================================
   factions
   ========================================================================== */
$('#fac-grid').innerHTML = FACTIONS.map((f) => `
  <article class="fac" style="--bg:${f.bg};--fg:${f.fg};--mk:${f.mk}">
    <div class="fac__top"><span>${f.code}<br>Contract issuer</span><div class="fac__mark" aria-hidden="true">${MARKS[f.id]}</div></div>
    <h3 class="fac__name">${f.name}</h3>
    <p class="fac__want"><b>Field assessment / ${f.want}</b>${f.text}</p>
    <div class="fac__bg" aria-hidden="true">${MARKS[f.id]}</div>
  </article>`).join('');

/* ==========================================================================
   zones
   ========================================================================== */
const zmap = $('#zone-map');
function selectZone(i, focus) {
  const z = ZONES[i];
  $$('#zone-tabs button').forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; if (j === i && focus) b.focus(); });
  renderTerrain(zmap, { w: 300, h: 190, ...z.terrain });
  zmap.classList.remove('is-swap'); void zmap.offsetWidth; zmap.classList.add('is-swap');
  $('#zone-info').innerHTML = `
    <h3>${z.name}</h3>
    <div class="threat"><span>Threat</span>${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= z.threat ? 'on' : ''}"></i>`).join('')}<span>${z.tier}</span></div>
    <p>${z.text}</p><p class="lm">${z.lm}</p>`;
  scramble($('#zone-info h3'), { dur: 500 });
  watchIntel($('#zone-info'));
  audio.blip(300 + i * 90, .09, 'triangle', .06);
}
$('#zone-tabs').innerHTML = ZONES.map((z, i) => `<li role="presentation"><button role="tab" type="button" aria-controls="zone-info"><small>${pad(i + 1)} / ${z.tier}</small><span>${z.name}</span></button></li>`).join('');
$$('#zone-tabs button').forEach((b, i) => {
  b.addEventListener('click', () => selectZone(i));
  b.addEventListener('keydown', (e) => {
    const cur = $$('#zone-tabs button').findIndex((x) => x.getAttribute('aria-selected') === 'true'), n = ZONES.length;
    if (['ArrowDown', 'ArrowRight'].includes(e.key)) { e.preventDefault(); selectZone((cur + 1) % n, true); }
    if (['ArrowUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); selectZone((cur - 1 + n) % n, true); }
  });
});
selectZone(0);

/* ==========================================================================
   extraction report
   ========================================================================== */
new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return;
  const s = t0 ? Math.floor((Date.now() - t0) / 1000) : 0;
  $('#exfil-report').textContent = `Run complete. ${Math.floor(s / 60)} min ${pad(s % 60)} s on the surface. ${got.size} of ${TOTAL} intel fragments recovered.`;
  $('#exfil-mem').textContent = got.size
    ? 'Your imprint will be backed up before the next drop. Not all of it will survive the transfer.'
    : 'You recovered nothing. There is nothing to lose.';
  if (!e.target.dataset.heard) { e.target.dataset.heard = 1; setTimeout(() => hijack(DURANDAL[3]), 1400); }
}, { threshold: .4 }).observe($('#s-exfil'));

$('#rerun').addEventListener('click', () => {
  // one recovered fragment does not make it through the transfer
  const keys = [...got];
  if (keys.length) { const k = keys[(Math.random() * keys.length) | 0]; got.delete(k); mem.lost = k; }
  mem.got = [...got]; mem.runs++; saveMem();
  location.hash = ''; scrollTo(0, 0); location.reload();
});

/* ==========================================================================
   boot sequence
   ========================================================================== */
function boot() {
  const log = $('#boot-log'), fill = $('#boot-fill');
  const integrity = Math.max(71, 99.4 - mem.runs * 2.3).toFixed(1);
  const lines = [
    ['Locating imprint', ''],
    [mem.runs ? `Imprint found / transfer ${pad(mem.runs + 1)}` : 'Imprint found / first transfer', ''],
    ['Printing biosynthetic shell / OK', ''],
    ['Writing neural map / 412 layers', ''],
    [`Memory integrity ${integrity}%`, 'warn'],
    [mem.lost && INTEL[mem.lost] ? `Fragment not recovered / ${INTEL[mem.lost].t}` : 'Some fragments not recovered', 'lost'],
    ['Drop vector / Tau Ceti IV / Perimeter', ''],
    ['Shell sync complete', 'warn'],
  ];
  let i = 0;
  const next = () => {
    if (i >= lines.length) {
      $('#boot-actions').hidden = false; $('#enter-sound').focus(); return;
    }
    const [txt, cls] = lines[i];
    const li = document.createElement('li'); li.dataset.t = `${pad(i * 7 + 3, 3)}ms`; li.className = cls;
    log.append(li); scramble(li, { text: txt, dur: 260 });
    fill.style.width = `${((i + 1) / lines.length) * 100}%`;
    i++; setTimeout(next, RM ? 0 : 230 + Math.random() * 180);
  };
  next();
}
function drop(withSound) {
  if (withSound) audio.set(true);
  const b = $('#boot'); b.classList.add('is-out');
  setTimeout(() => {
    b.remove(); document.body.classList.remove('is-booting');
    t0 = Date.now(); clock();
    tick('Shell online / welcome to Tau Ceti IV');
    chars.forEach((c, k) => scramble(c, { text: c.textContent, dur: 300 + k * 90 }));
  }, RM ? 0 : 700);
  audio.blip(220, .3, 'sawtooth', .05);
}
$('#enter-sound').addEventListener('click', () => drop(true));
$('#enter-quiet').addEventListener('click', () => drop(false));

renderCodex();
watchIntel();
boot();
