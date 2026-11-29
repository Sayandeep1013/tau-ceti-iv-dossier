import { renderFigure, treatImage } from './figure.js';
import { RUNNERS, byId } from './runners-data.js';

const $ = (s, r = document) => r.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = (n, l = 2) => String(n).padStart(l, '0');
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* merge a capture's overrides into the shell's base figure */
function figFor(r, cap = {}, seed = 1) {
  const f = r.fig;
  return {
    ...f, seed,
    view: cap.view || f.view,
    bg: cap.bg || f.bg,
    thermal: 'thermal' in cap ? cap.thermal : f.thermal,
    damage: { ...f.damage, ...(cap.damage || {}) },
  };
}

/* jagged torn-paper edge as a clip-path polygon */
function torn(seed, top = true, bottom = true, amp = 14) {
  let s = seed * 9301 + 49297; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pts = [];
  const n = 38;
  for (let i = 0; i <= n; i++) pts.push(`${(i / n * 100).toFixed(2)}% ${top ? (r() * amp).toFixed(1) : 0}px`);
  for (let i = n; i >= 0; i--) pts.push(`${(i / n * 100).toFixed(2)}% calc(100% - ${bottom ? (r() * amp).toFixed(1) : 0}px)`);
  return `polygon(${pts.join(',')})`;
}

const NAV = (r) => {
  const i = r ? RUNNERS.indexOf(r) : -1;
  const prev = r && RUNNERS[(i - 1 + RUNNERS.length) % RUNNERS.length], next = r && RUNNERS[(i + 1) % RUNNERS.length];
  return `<nav class="rn" aria-label="Runner dossiers">
    <a class="rn__home" href="../index.html">Briefing</a>
    <a href="index.html"${r ? '' : ' aria-current="page"'}>Roster</a>
    <span class="rn__sp"></span>
    ${r ? `<a href="${prev.id}.html" rel="prev">Previous / ${prev.name}</a><span class="rn__n">${pad(i + 1)} of ${pad(RUNNERS.length)}</span><a href="${next.id}.html" rel="next">Next / ${next.name}</a>` : `<span class="rn__n">${RUNNERS.length} shells on file</span>`}
  </nav>`;
};

const FOOT = `<footer class="rfoot"><p><b>Unofficial fan project.</b> Not affiliated with or endorsed by Bungie. Marathon and its shell names are Bungie trademarks. Every image on this page is a procedural render made for this site. The visual themes are interpretations, not official designs.</p></footer>`;

/* ---------------- artifacts: one invented object per theme ---------------- */
const ART = {
  livery: (r) => `
    <div class="art-livery">
      <div class="lv__stripes" aria-hidden="true"></div>
      <div class="lv__plate">
        <p class="lv__s">Frame serial</p><p class="lv__big">${r.code}</p>
        <dl><div><dt>Load rating</dt><dd>Front line</dd></div><div><dt>Recoil path</dt><dd>Keep clear</dd></div><div><dt>Plating</dt><dd>Replace after contact</dd></div></dl>
      </div>
      <div class="lv__decals" aria-hidden="true"><span>Do not stand behind</span><span>Hot surface</span><span>Lift point</span><span>${r.code}</span></div>
      <p class="art-cap">Livery plate, recovered from a burned frame. Invented artifact.</p>
    </div>`,
  stickers: () => `
    <div class="art-stickers">
      ${['NO BRAKES', 'VECTOR / UNLOCKED', 'CATCH ME AT EXFIL', 'THRUST', '00:00:07', 'TAU CETI GP'].map((t, i) => `<span class="st st--${i}">${t}</span>`).join('')}
      <p class="art-cap">Sticker sheet, half peeled. Invented artifact.</p>
    </div>`,
  receipt: (r) => `
    <div class="art-receipt"><div class="rc">
      <p class="rc__h">*** RECOVERED GOODS ***<br>${r.code} / TERMINAL 7</p>
      <table><tbody>
        ${[['Light ammo x60', 'TAKEN'], ['Med kit', 'TAKEN'], ['Core (unidentified)', 'TAKEN'], ['Faction key', 'TAKEN'], ['Contract data', 'TAKEN'], ['Owner’s gratitude', '0.00']].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </tbody></table>
      <p class="rc__t">TOTAL PAID <b>0.00</b></p>
      <div class="rc__bar" aria-hidden="true"></div>
      <p class="rc__f">Pickpocket drone fee waived<br>Thank you for not noticing</p>
      <span class="rc__stamp">VOID</span>
    </div><p class="art-cap">Thermal receipt, faded. Invented artifact.</p></div>`,
  pharma: (r) => `
    <div class="art-pharma">
      <div class="ph__box">
        <p class="ph__brand">${r.name} field dose</p>
        <p class="ph__big">Revive<br>concentrate</p>
        <dl><div><dt>Batch</dt><dd>0451-TC4</dd></div><div><dt>Storage</dt><dd>Below body temperature</dd></div><div><dt>Warning</dt><dd>Not for unaugmented use</dd></div></dl>
      </div>
      <div class="ph__blister" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i class="${[2, 5, 6, 9].includes(i) ? 'out' : ''}"></i>`).join('')}</div>
      <p class="art-cap">Med-drone cartridge, partly used. Invented artifact.</p>
    </div>`,
  thermal: (r) => `
    <div class="art-thermal">
      <canvas id="art-canvas" class="px" aria-hidden="true"></canvas>
      <div class="th__hud" aria-hidden="true">
        <span class="th__br tl"></span><span class="th__br tr"></span><span class="th__br bl"></span><span class="th__br br"></span>
        <p class="th__l">TRACK 03 / THROUGH WALL<br>RANGE 41.2 M<br>HEAT 37.9</p>
        <p class="th__r">${r.code}<br>REC <b id="th-time">00:00:00</b></p>
      </div>
      <p class="art-cap">Scout drone feed, frame grab. Procedural render.</p>
    </div>`,
  editorial: (r) => `
    <div class="art-editorial">
      <div class="ed__page">
        <p class="ed__mast">SHELL / ISSUE 06</p>
        <canvas id="art-canvas" class="px" aria-hidden="true"></canvas>
        <p class="ed__head">Seen<br>once</p>
        <p class="ed__dek">The ${r.name} frame is cut close and finished in black, and it is gone before you can turn round.</p>
      </div>
      <p class="art-cap">Editorial spread, cut with a blade. Invented artifact.</p>
    </div>`,
  zine: () => `
    <div class="art-zine">
      <div class="zn__a"><p>RULES FOR LATE DROPS</p><ol><li>take what's left</li><li>don't wear their colours</li><li>nobody is coming for you</li><li>so nobody owns you</li></ol></div>
      <div class="zn__b"><canvas id="art-canvas" class="px" aria-hidden="true"></canvas></div>
      <p class="zn__c">mine.</p>
      <span class="zn__tape t1"></span><span class="zn__tape t2"></span><span class="zn__tape t3"></span>
      <p class="art-cap">Pages from a scavenger zine. Invented artifact.</p>
    </div>`,
  hexdump: (r) => {
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const rows = Array.from({ length: 18 }, (_, i) => {
      const bytes = Array.from({ length: 12 }, () => (rnd() < .18 ? '<b>??</b>' : pad(((rnd() * 255) | 0).toString(16).toUpperCase())));
      return `<span class="hx__a">${pad((i * 16).toString(16).toUpperCase(), 6)}</span> ${bytes.join(' ')}`;
    });
    rows.splice(5, 0, '<span class="hx__e">ERR 0x0F  role: null</span>');
    rows.splice(11, 0, '<span class="hx__e">ERR 0x1A  abilities[]: length 0</span>');
    return `<div class="art-hex"><pre>${rows.join('\n')}</pre><p class="hx__s">${r.code}.imprint / 3 of 412 layers readable</p><p class="art-cap">Imprint dump. Invented artifact.</p></div>`;
  },
};

/* ---------------- name treatments ---------------- */
function nameHTML(r) {
  if (r.id === 'rook') return [...r.name].map((ch, i) => `<span class="rk rk--${i % 4}">${ch}</span>`).join('');
  return esc(r.name);
}

/* ---------------- dossier page ---------------- */
function buildRunner(r) {
  const i = RUNNERS.indexOf(r), next = RUNNERS[(i + 1) % RUNNERS.length];
  document.title = `${r.name} / Runner dossier / Tau Ceti IV`;
  const L = r.look;
  Object.entries({ '--bg': L.bg, '--fg': L.fg, '--a1': L.a1, '--a2': L.a2, '--a3': L.a3, '--disp': `"${r.font.family}", "Archivo", sans-serif` })
    .forEach(([k, v]) => document.documentElement.style.setProperty(k, v));

  $('#app').innerHTML = `
    ${NAV(r)}
    <main>
      <section class="r-hero">
        <div class="r-hero__fig"><canvas id="hero-fig" class="px" role="img" aria-label="Procedural render of the ${r.name} shell, damaged"></canvas></div>
        <div class="r-hero__txt">
          <p class="r-code">${r.code} / ${r.theme}</p>
          <h1 class="r-name" data-text="${esc(r.name)}">${nameHTML(r)}</h1>
          <p class="r-role">${r.role}</p>
          <p class="r-tag">${r.tagline}</p>
          <dl class="r-kit">${r.kit.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        </div>
      </section>

      <section class="r-sec r-known" data-tear>
        <h2>What the briefing knows</h2>
        <ul>${r.known.map((k) => `<li>${k}</li>`).join('')}</ul>
      </section>

      <section class="r-sec r-art" data-tear>
        <h2>Recovered object</h2>
        ${ART[r.artifact](r)}
      </section>

      <section class="r-sec r-caps" data-tear>
        <h2>Field captures</h2>
        <div class="caps" id="caps">
          ${r.captures.map((c, k) => `<figure class="cap cap--${k}"><canvas class="px" id="cap-${k}" role="img" aria-label="${esc(c.t)}"></canvas><figcaption><span>${pad(k + 1)}</span>${c.t}</figcaption></figure>`).join('')}
        </div>
      </section>

      <section class="r-sec r-pal" data-tear>
        <div class="pal">
          <h2>Palette</h2>
          <ol class="sw">${r.palette.map((p) => `<li style="--c:${p.hex}"><i></i><b>${p.name}</b><span>${p.hex}</span><em>${p.use}</em></li>`).join('')}</ol>
        </div>
        <div class="why">
          <h2>Why it looks like this</h2>
          <p>${r.intent}</p>
        </div>
      </section>

      <a class="r-next" href="${next.id}.html" style="--nbg:${next.look.bg};--nfg:${next.look.fg};--na:${next.look.a1}">
        <span class="r-next__k">Next dossier</span>
        <span class="r-next__n">${next.name}</span>
        <span class="r-next__t">${next.theme}</span>
        <canvas id="next-fig" class="px" aria-hidden="true"></canvas>
      </a>
    </main>
    ${FOOT}`;

  // renders
  renderFigure($('#hero-fig'), { ...figFor(r, {}, 11), w: 200, h: 300 });
  r.captures.forEach((c, k) => renderFigure($(`#cap-${k}`), { ...figFor(r, c, 20 + k), w: 168, h: 210 }));
  renderFigure($('#next-fig'), { ...figFor(next, {}, 5), w: 120, h: 180 });
  const art = $('#art-canvas');
  if (art) {
    const opt = r.id === 'recon' ? { view: { zoom: .8 }, thermal: ['#000000', '#4A00B8', '#C2007A', '#FF4A1C', '#FFB000', '#FFF5A0'], damage: { corrupt: .45, missC: '#000' } }
      : r.id === 'assassin' ? { view: { cy: .25, zoom: 2 }, bg: { type: 'flat', c: ['#121214'] } }
        : { view: { cy: .3, zoom: 1.6 }, bg: { type: 'xerox', c: ['#E8E2D0', '#2B2B2B'] }, thermal: ['#E8E2D0', '#9A9E97', '#2B2B2B'] };
    renderFigure(art, { ...figFor(r, opt, 31), w: 220, h: 160 });
  }

  // keep the name on one line: shrink it to fit its column
  const nm = $('.r-name');
  const fitName = () => {
    nm.style.fontSize = '';
    const avail = nm.parentElement.clientWidth;
    const w = nm.scrollWidth;
    if (w > avail) nm.style.fontSize = `${parseFloat(getComputedStyle(nm).fontSize) * (avail / w) * .97}px`;
  };
  fitName(); document.fonts?.ready.then(fitName); addEventListener('resize', fitName);

  // torn edges between sections
  document.querySelectorAll('[data-tear]').forEach((s, k) => { s.style.clipPath = torn(k + i * 7 + 1); });

  // recon timecode
  const tt = $('#th-time');
  if (tt) { const t0 = Date.now(); setInterval(() => { const s = (Date.now() - t0) / 1000; tt.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(Math.floor(s) % 60)}`; }, 1000); }

  // drop-in art: assets/runners/<id>.jpg|png gets destroyed in the same palette
  dropIn(r);

  // the hero re-prints itself once in a while: same shell, new damage
  if (!RM) {
    let n = 0;
    const hero = $('#hero-fig');
    hero.addEventListener('click', () => { n++; renderFigure(hero, { ...figFor(r, {}, 11 + n * 13), w: 200, h: 300 }); });
    hero.title = 'Click to reprint';
  }
}

async function dropIn(r) {
  let file;
  try { file = (await (await fetch('../assets/runners/manifest.json')).json())[r.id]; } catch { return; }
  if (!file) return;
  const tryExt = (exts) => {
    if (!exts.length) return;
    const img = new Image();
    img.onload = () => {
      const fig = document.createElement('figure'); fig.className = 'cap cap--photo';
      fig.innerHTML = `<canvas class="px" role="img" aria-label="Field photo, treated"></canvas><figcaption><span>${pad(r.captures.length + 1)}</span>Field photo / treated</figcaption>`;
      $('#caps').append(fig);
      treatImage(fig.querySelector('canvas'), img, { w: 260, palette: r.palette.map((p) => p.hex).slice(0, 4), damage: { scorch: .3 } });
    };
    img.onerror = () => tryExt(exts.slice(1));
    img.src = `../assets/runners/${exts[0]}`;
  };
  tryExt([file]);
}

/* ---------------- roster page ---------------- */
function buildRoster() {
  $('#app').innerHTML = `
    ${NAV(null)}
    <main class="roster">
      <header class="ro-head">
        <h1>Shell roster</h1>
        <p>Eight bodies a Runner can wake up in. Each dossier has its own graphic world, loud and damaged in its own way. Pick one.</p>
      </header>
      <ol class="ro-grid">
        ${RUNNERS.map((r, i) => `
          <li style="--bg:${r.look.bg};--fg:${r.look.fg};--a1:${r.look.a1};--a2:${r.look.a2};--disp:'${r.font.family}'">
            <a href="${r.id}.html">
              <canvas class="px" id="ro-${r.id}" aria-hidden="true"></canvas>
              <span class="ro-n">${pad(i + 1)}</span>
              <span class="ro-name">${r.name}</span>
              <span class="ro-theme">${r.theme} / ${r.role}</span>
            </a>
          </li>`).join('')}
      </ol>
    </main>
    ${FOOT}`;
  RUNNERS.forEach((r, i) => renderFigure($(`#ro-${r.id}`), { ...figFor(r, {}, 3 + i), w: 150, h: 220 }));
}

const shell = document.body.dataset.shell;
if (shell && byId[shell]) buildRunner(byId[shell]); else buildRoster();
