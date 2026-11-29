/* TAU CETI IV // core. Every page loads this. Layer rules: docs/EXPERIENCE-DIRECTION.md §1.
   Reduced motion removes motion, never features (A3): every feature below runs under .rm. */
const D = document, H = D.documentElement, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
const RM = H.classList.contains('rm');
const FINE = matchMedia('(pointer: fine)').matches && innerWidth >= 768;
const PAGE = H.dataset.page || '';

/* ── E1 state: knowledge only ─────────────────────────────── */
const mem = {};
const K = {
  get() { try { return JSON.parse(localStorage.getItem('tc4') || '{}'); } catch { return mem; } },
  set(f) { const k = this.get(); f(k); try { localStorage.setItem('tc4', JSON.stringify(k)); } catch { Object.assign(mem, k); } return k; },
  has(list, id) { return (this.get()[list] || []).includes(id); },
  add(list, id) { return this.set(k => { k[list] = k[list] || []; if (!k[list].includes(id)) k[list].push(id); }); }
};
window.TC4 = { K };

/* ── menu ─────────────────────────────────────────────────── */
const mb = $('.menu-btn'), nav = $('.nav');
mb?.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'CLOSE' : 'MENU'; });

/* ── fitText / fitName (T4) ───────────────────────────────── */
function fit(el) {
  const cap = el.classList.contains('sname') ? el.parentElement.clientWidth * .77 : Infinity; // L1: spine names start at 0.77W
  const max = Math.min(parseFloat(el.dataset.max || 141), cap), min = parseFloat(el.dataset.min || 33), lines = +(el.dataset.lines || 3);
  const box = el.dataset.box === 'parent' ? el.parentElement : el;
  const vertical = getComputedStyle(el).writingMode.startsWith('vertical');
  let lo = min, hi = max, best = min;
  for (let i = 0; i < 14; i++) {
    const m = (lo + hi) / 2; el.style.setProperty('--fit', m + 'px');
    let ok;
    if (vertical) { const lim = box.clientHeight * (parseFloat(el.dataset.share || 1)); ok = el.scrollHeight <= lim + 1 && el.scrollWidth <= box.clientWidth * .9; }
    else { const lh = m * .84; ok = el.scrollWidth <= el.clientWidth + 1 && el.offsetHeight <= lh * lines + 2; }
    if (ok) { best = m; lo = m; } else hi = m;
  }
  el.style.setProperty('--fit', best + 'px');
}
const fits = $$('[data-fit]');
const runFit = () => fits.forEach(fit);
D.fonts?.ready.then(runFit); runFit();
let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(runFit, 120); });

/* ── E3 cold open: skip + session flag ────────────────────── */
if (H.classList.contains('coldopen')) {
  const end = () => { H.classList.remove('coldopen'); try { sessionStorage.setItem('coldOpenSeen', '1'); } catch {} ;
    ['keydown', 'pointerdown', 'wheel', 'touchstart'].forEach(t => removeEventListener(t, end, true)); };
  ['keydown', 'pointerdown', 'wheel', 'touchstart'].forEach(t => addEventListener(t, end, { capture: true, passive: true }));
  setTimeout(() => { try { sessionStorage.setItem('coldOpenSeen', '1'); } catch {} }, 3000);
}

/* ── sound (opt-in, §9) ───────────────────────────────────── */
const S = (() => {
  let ctx, bus, on = false, muted = false, drone;
  try { on = localStorage.getItem('tc4-sound') === '1'; } catch {}
  const btn = $('.snd');
  const label = t => { if (btn) btn.textContent = t ?? (on ? 'SOUND ON [M]' : 'SOUND OFF [M]'); btn?.setAttribute('aria-pressed', on); };
  function init() { if (ctx) return; ctx = new AudioContext(); bus = ctx.createGain(); bus.gain.value = .12; bus.connect(ctx.destination); }
  function noise(dur, freq, gain = .6) {
    const n = ctx.sampleRate * dur, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq * (1 + (Math.random() - .5) * .06); f.Q.value = 6; g.gain.value = gain;
    s.connect(f).connect(g).connect(bus); s.start();
  }
  function tone(f0, f1, dur, type = 'sine', gain = .4) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(bus); o.start(); o.stop(t + dur);
  }
  const cues = {
    tick() { noise(.02, 3000, .5); },
    commit() { tone(880, 220, .1, 'triangle', .3); tone(55, 50, .18, 'sine', .7); },
    decrypt() { for (let i = 0; i < 3; i++) setTimeout(() => noise(.05, 1200 + i * 700, .5), i * 60); },
    tapestop() { tone(420, 30, .3, 'sawtooth', .18); },
    detuned() { tone(196, 192, .9, 'sine', .25); },
    swell() { tone(110, 330, .9, 'sawtooth', .05); },
  };
  function play(name) { if (!on || muted || !ctx) return; cues[name]?.(); }
  function startDrone() {
    if (!on || !ctx || drone || !D.body.dataset.drone) return;
    const g = ctx.createGain(); g.gain.value = .05; g.connect(bus);
    drone = [55, 58.27, 82.4].map(f => { const o = ctx.createOscillator(); o.frequency.value = f; o.type = 'sine'; o.connect(g); o.start(); return o; });
  }
  function stopDrone() { drone?.forEach(o => o.stop()); drone = null; }
  function set(v) { on = v; try { localStorage.setItem('tc4-sound', v ? '1' : '0'); } catch {} if (v) { init(); startDrone(); play('tick'); } else stopDrone(); label(); }
  btn?.addEventListener('click', () => set(!on));
  addEventListener('keydown', e => { if (e.key.toLowerCase() === 'm' && !e.target.closest('input,textarea')) set(!on); });
  label();
  if (on) addEventListener('pointerdown', () => { init(); startDrone(); }, { once: true });
  return { play, mute(m, txt) { muted = m; if (bus) bus.gain.value = m ? 0 : .12; label(m ? txt : undefined); }, get on() { return on; } };
})();
D.addEventListener('click', e => { if (e.target.closest('a,button')) S.play('tick'); });

/* ── typing: first view only (layer B) ────────────────────── */
function typeEl(el) {
  const id = el.dataset.type, txt = el.dataset.text || el.textContent;
  if (RM || K.has('typed', id)) { el.textContent = txt; return; }
  el.setAttribute('aria-hidden', 'true');
  el.textContent = ''; let i = 0;
  const step = () => { el.textContent = txt.slice(0, ++i); if (i % 3 === 0) S.play('tick'); if (i < txt.length) setTimeout(step, 22); else K.add('typed', id); };
  step();
}
const typeIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { typeIO.unobserve(e.target); typeEl(e.target); } }), { threshold: .6 });
$$('[data-type]:not([data-type-now])').forEach(el => typeIO.observe(el));
const typeNow = () => $$('[data-type-now]').forEach(typeEl);
if (H.dataset.vt) addEventListener('pagereveal', typeNow, { once: true }); typeNow();

/* ── E2 recovered count ───────────────────────────────────── */
const recs = $$('[data-rec]'), recOut = $$('[data-rec-out]');
const page = PAGE + ':' + location.pathname;
function paintRec() { const got = recs.filter(r => K.has('rec', page + '#' + r.dataset.rec)).length; recOut.forEach(o => o.textContent = `RECOVERED ${String(got).padStart(2, '0')}/${String(recs.length).padStart(2, '0')}`); }
if (recs.length) {
  const timers = new Map();
  const io = new IntersectionObserver(es => es.forEach(e => {
    const vh = e.rootBounds?.height || innerHeight;
    const vis = e.intersectionRatio >= .5 || e.intersectionRect.height >= vh * .5;
    const id = page + '#' + e.target.dataset.rec;
    if (vis && !timers.has(id) && !K.has('rec', id)) timers.set(id, setTimeout(() => { K.add('rec', id); paintRec(); io.unobserve(e.target); }, 1000));
    if (!vis && timers.has(id)) { clearTimeout(timers.get(id)); timers.delete(id); }
  }), { threshold: [0, .25, .5, .75, 1] });
  recs.forEach(r => io.observe(r));
}
paintRec();

/* ── X2 on plates (enter once; Assassin also leaves) ──────── */
const cloak = D.body.classList.contains('m-assassin');
const x2io = new IntersectionObserver(es => es.forEach(e => {
  const el = e.target;
  if (e.isIntersecting) { el.classList.remove('out'); el.classList.add('in'); el.closest('.plate')?.classList.add('in'); if (!cloak) x2io.unobserve(el); }
  else if (cloak && el.classList.contains('in')) { el.classList.remove('in'); el.classList.add('out'); }
}), { rootMargin: '-10% 0px' });
if (!RM) $$('.x2').forEach(el => x2io.observe(el));

/* ── E17 blast-door shutter (Ship heroes) ─────────────────── */
const shIO = new IntersectionObserver(es => es.forEach(e => { if (e.intersectionRatio >= .3) { e.target.classList.add('open'); shIO.unobserve(e.target); } }), { threshold: [0, .3] });
$$('.ship-hero').forEach(h => RM ? h.classList.add('open') : shIO.observe(h));

/* ── rangefinder (A14) ────────────────────────────────────── */
if (FINE && !RM) {
  const rf = D.createElement('div'); rf.className = 'rf'; rf.setAttribute('aria-hidden', 'true'); rf.innerHTML = '<span></span>'; D.body.append(rf);
  const lab = rf.firstChild; let over = null, x = 0, y = 0, raf = 0;
  const loop = () => { raf = 0; if (!over) return; rf.style.transform = `translate(${Math.round(x / 8) * 8 - 12}px,${Math.round(y / 8) * 8 - 12}px)`;
    const t = over.dataset.rf || 'INSPECT'; if (lab.textContent !== t) lab.textContent = t; over.dispatchEvent(new CustomEvent('rf', { detail: { x, y } })); };
  D.addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; const t = e.target.closest?.('[data-rf]'); if (t !== over) { over = t; rf.classList.toggle('on', !!t); } if (over && !raf) raf = requestAnimationFrame(loop); }, { passive: true });
  D.addEventListener('pointerleave', () => { over = null; rf.classList.remove('on'); });
}

/* ── spoiler gates (decrypt) ──────────────────────────────── */
const GL = '~%^&*0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ/._';
function corrupt(el, done) {
  const orig = el.textContent; let f = 0;
  if (RM) return done();
  el.style.filter = 'url(#x3)';
  const tick = () => {
    el.textContent = orig.replace(/\S+/g, w => [...w].map((c, i) => (Math.random() < .3 ? GL[(Math.random() * GL.length) | 0] : c)).join(''));
    if (++f < 3) setTimeout(tick, 60); else { el.textContent = orig; el.style.filter = ''; done(); }
  };
  tick();
}
$$('details.gate').forEach(g => {
  const id = g.dataset.gate, sum = $('summary', g), body = $('.gbody', g);
  const div = D.createElement('div'); div.className = 'gate'; div.dataset.gate = id;
  div.innerHTML = sum.innerHTML; const b = D.createElement('div'); b.className = 'gbody'; b.innerHTML = body.innerHTML; div.append(b);
  g.replaceWith(div);
  const btn = $('.btn', div); const open = () => { div.dataset.open = 'true'; btn?.setAttribute('aria-expanded', 'true'); if (btn) btn.hidden = true; };
  div.dataset.open = 'false';
  if (K.has('decrypted', id)) open();
  btn?.addEventListener('click', () => { S.play('decrypt'); corrupt(b, () => { open(); K.add('decrypted', id);
    if (id === 'ship-durandal') { K.set(k => k.durandal = true); H.classList.add('durandal'); D.dispatchEvent(new Event('tc4:durandal')); } }); });
});
addEventListener('keydown', e => { if (e.key.toLowerCase() === 'd' && !e.target.closest('input,textarea')) { const g = $('.gate[data-open="false"] .btn'); g?.focus(); g?.click(); } });

/* ── zone toggles (E10): every toggle copy in a chapter drives one shared state ── */
$$('[data-zone]').forEach(ch => {
  const groups = $$('[role="radiogroup"][data-toggle]', ch); if (!groups.length) return;
  const all = groups.flatMap(g => $$('button', g));
  let cur = null;
  function setState(key, user) {
    all.forEach(b => { const on = b.dataset.key === key; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
    const prev = cur && $(`[data-state-panel="${cur}"]`, ch), next = $(`[data-state-panel="${key}"]`, ch);
    cur = key;
    const apply = () => {
      $$('[data-state-panel]', ch).forEach(p => p.hidden = p !== next);
      const s = next.dataset; ch.style.setProperty('--spot', s.spot); ch.style.setProperty('--spot-ink', s.ink);
      ch.classList.toggle('state-2', s.health === '2'); ch.classList.toggle('state-4', s.health === '4');
      if (key === 'night') import('./fx/lamp.js').then(m => m.init(next));
      if (user && !RM) $$('.x2', next).forEach(x => { x.classList.remove('in', 'out'); void x.offsetWidth; x.classList.add('in'); });
      if (user) $(`button[data-key="${key}"]`, next)?.focus({ preventScroll: true });
      runFit();
    };
    if (user && !RM && prev && prev !== next) { $$('.x2', prev).forEach(x => { x.classList.remove('in'); x.classList.add('out'); }); setTimeout(apply, 480); } else apply();
  }
  all.forEach(b => b.addEventListener('click', () => { if (b.dataset.key !== cur) setState(b.dataset.key, true); }));
  groups.forEach(rg => rg.addEventListener('keydown', e => { if (!/Arrow(Left|Right|Up|Down)/.test(e.key)) return; e.preventDefault();
    const keys = [...new Set(all.map(b => b.dataset.key))], i = keys.indexOf(cur);
    setState(keys[(i + (/Right|Down/.test(e.key) ? 1 : keys.length - 1)) % keys.length], true); }));
  setState(all[0].dataset.key, false);
});

/* ── index rails (L3) ─────────────────────────────────────── */
$$('[role="tablist"][data-rail]').forEach(tl => {
  const tabs = $$('[role="tab"]', tl);
  const sel = t => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; D.getElementById(x.getAttribute('aria-controls')).hidden = !on; }); };
  tabs.forEach(t => t.addEventListener('click', () => sel(t)));
  tl.addEventListener('keydown', e => { const i = tabs.indexOf(D.activeElement); if (i < 0) return;
    if (/ArrowDown|ArrowRight/.test(e.key)) { e.preventDefault(); const n = tabs[(i + 1) % tabs.length]; n.focus(); sel(n); }
    if (/ArrowUp|ArrowLeft/.test(e.key)) { e.preventDefault(); const n = tabs[(i - 1 + tabs.length) % tabs.length]; n.focus(); sel(n); }
    if (e.key === 'Enter') { const a = D.getElementById(tabs[i].getAttribute('aria-controls')).querySelector('a.btn'); a?.click(); } });
});

/* ── Exfil band: ←/→ keys, finale hold (§5.2) ─────────────── */
const ex = $('.exfil');
addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,[role="tablist"],[role="radiogroup"]') || e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key === 'ArrowRight' && ex?.dataset.next) location.href = ex.dataset.next;
  if (e.key === 'ArrowLeft' && ex?.dataset.prev) location.href = ex.dataset.prev;
  if (e.key === '/' ) { e.preventDefault(); const q = $('#cx-q'); if (q) q.focus(); else location.href = ex?.dataset.codex || (D.documentElement.dataset.base || '') + '/codex/'; }
});
if (ex && !ex.hasAttribute('data-hold')) ex.addEventListener('click', () => S.play('commit'));
if (ex?.hasAttribute('data-hold')) {
  let t = 0; const go = () => { S.play('commit'); location.href = ex.href; };
  const start = e => { e.preventDefault(); if (RM) return go(); ex.classList.add('holding'); $('.et', ex).dataset.t = $('.et', ex).textContent; $('.et', ex).textContent = 'CALIBRATING . . .'; t = setTimeout(go, 1100); };
  const stop = () => { clearTimeout(t); if (ex.classList.contains('holding')) { ex.classList.remove('holding'); $('.et', ex).textContent = $('.et', ex).dataset.t; } };
  ex.addEventListener('click', e => e.preventDefault());
  ex.addEventListener('pointerdown', start); ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => ex.addEventListener(t, stop));
  ex.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.repeat) start(e); if (e.key === 'Escape') stop(); });
  ex.addEventListener('keyup', e => { if (e.key === 'Enter') stop(); });
}

/* ── E8/E9 interval: the dropout (sound only) ─────────────── */
const iv = $('.interval');
if (iv) new IntersectionObserver(([e]) => {
  if (!S.on) return;
  if (e.isIntersecting && e.intersectionRatio > .3) { S.play('tapestop'); setTimeout(() => S.mute(true, 'NO SIGNAL'), 300); }
  else if (!e.isIntersecting) { S.mute(false); S.play('detuned'); }
}, { threshold: [0, .35] }).observe(iv);

/* ── Codex: search, filters, ticker states (E20) ──────────── */
const q = $('#cx-q');
if (q) {
  const es = $$('.cxe'); let fl = 'ALL';
  const apply = () => { const v = q.value.trim().toUpperCase(); let n = 0;
    es.forEach(e => { const ok = (!v || e.dataset.s.includes(v)) && (fl === 'ALL' || e.dataset.badge === fl); e.hidden = !ok; if (ok) n++; });
    $('#cx-n').textContent = `${String(n).padStart(3, '0')} ENTRIES`; };
  q.addEventListener('input', apply);
  $$('.flt button').forEach(b => b.addEventListener('click', () => { fl = b.dataset.f; $$('.flt button').forEach(x => x.setAttribute('aria-pressed', x === b)); apply(); }));
  const p = new URLSearchParams(location.search).get('q'); if (p) { q.value = p; apply(); }
  const oio = new IntersectionObserver(xs => xs.forEach(x => { if (x.isIntersecting) { K.add('codex', x.target.id); oio.unobserve(x.target); } }), { threshold: .6 });
  es.forEach(e => oio.observe(e));
}
$$('.ticker [data-cx]').forEach(t => { if (K.has('codex', t.dataset.cx)) { t.textContent = t.dataset.title; t.classList.remove('unk'); } });

/* ── Ship vaults (E19) ────────────────────────────────────── */
const vaults = $$('.vault');
if (vaults.length) {
  const paint = () => {
    const k = K.get(), open = k.vaults || [];
    vaults.forEach(v => { const n = +v.dataset.n; const isOpen = open.includes(n) || (RM && n < 7); v.dataset.open = isOpen;
      const b = $('.btn', v); if (!b) return;
      const prevOpen = n === 1 || open.includes(n - 1) || RM;
      const ok = n < 7 ? prevOpen : [1, 2, 3, 4, 5, 6].every(i => open.includes(i) || RM) && (k.decrypted || []).includes('ship-durandal');
      b.disabled = !ok; b.textContent = ok ? `[ OPEN VAULT ${String(n).padStart(2, '0')} ]` : (n === 7 ? 'ACCESS WITHHELD' : `[ VAULT ${String(n).padStart(2, '0')} LOCKED ]`); });
    $$('.door [data-door]').forEach(d => d.textContent = (k.vaults || []).includes(7) ? 'VAULT 07 // OPENED' : 'VAULT 07 // ACCESS WITHHELD');
  };
  vaults.forEach(v => { const b = $('.btn', v); b?.addEventListener('click', () => { if (b.disabled) return; S.play('commit'); K.set(k => { k.vaults = k.vaults || []; if (!k.vaults.includes(+v.dataset.n)) k.vaults.push(+v.dataset.n); }); paint(); }); });
  D.addEventListener('tc4:durandal', paint); paint();
}

/* ── shell motifs ─────────────────────────────────────────── */
if (D.body.classList.contains('m-sentinel')) {
  const mine = $('.mine'); let hitOnce = false;
  mine?.addEventListener('pointerenter', e => { if (hitOnce || RM) return; hitOnce = true;
    const r = mine.getBoundingClientRect(), cw = r.width * .085, chh = r.height * .085;
    const c = D.createElement('i'); c.className = 'hit'; c.style.cssText = `left:${Math.floor((e.clientX - r.left) / cw) * cw}px;top:${Math.floor((e.clientY - r.top) / chh) * chh}px;width:${cw}px;height:${chh}px`;
    mine.append(c); setTimeout(() => c.remove(), 150); });
  mine?.addEventListener('pointerleave', () => hitOnce = false);
}
if (D.body.classList.contains('m-triage') && !RM) {
  const kit = $('.kit'); const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { D.body.classList.add('flash'); setTimeout(() => D.body.classList.remove('flash'), 50); io.disconnect(); } }, { threshold: .4 });
  kit && io.observe(kit);
}
if (PAGE === 'shell') K.add('shellsSeen', D.body.dataset.shell);

/* ── About: purge ─────────────────────────────────────────── */
$('#purge')?.addEventListener('click', () => { try { localStorage.removeItem('tc4'); sessionStorage.clear(); } catch {} location.reload(); });

/* ── A28 Bishop / pending date logic ──────────────────────── */
const due = new Date('2026-12-08T17:00:00Z');
if (Date.now() >= +due) $$('[data-pending-due]').forEach(el => { el.innerHTML = '<span>DUE 2026-12-08 // NOT YET FILED</span>'; });

/* ── lazy modules declared by the page ────────────────────── */
(D.body.dataset.fx || '').split(/\s+/).filter(Boolean).forEach(m => import(`./fx/${m}.js`).then(x => x.init?.()));
