// TAU CETI IV // static site generator.
// Usage:  node tools/build.mjs && python -I tools/derive-images.py
// Reads src/data/*.mjs, writes the site to the repo root (index.html, story/, zones/, shells/, factions/, ship/, codex/, about/, 404.html)
// and tools/.cache/images.json (the image jobs for derive-images.py).
// Rules: docs/DESIGN-SPEC.md + docs/EXPERIENCE-DIRECTION.md §8 (A1–A28).
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OFF = path.join(ROOT, 'assets', 'official');
const BASE = (process.env.SITE_BASE || '').replace(/\/+$/, ''); // e.g. /tau-ceti-iv-dossier for a GitHub Pages project site
const OUTDIR = process.env.SITE_OUT ? path.resolve(ROOT, process.env.SITE_OUT) : ROOT;
const CACHE = path.join(ROOT, 'tools', '.cache'); fs.mkdirSync(CACHE, { recursive: true });
const load = async f => (await import('file://' + path.join(ROOT, 'src', 'data', f).replace(/\\/g, '/'))).default;
const shells = await load('shells.mjs'), factions = await load('factions.mjs'), zones = await load('zones.mjs');
const timeline = await load('timeline.mjs'), codex = await load('codex.mjs'), ship = await load('ship.mjs');

/* ── manifests + image dimensions ─────────────────────────── */
const manifest = new Map();
for (const m of ['manifest.json', 'manifest-refs.json']) {
  const j = JSON.parse(fs.readFileSync(path.join(OFF, m), 'utf8'));
  for (const e of (Array.isArray(j) ? j : j.items || j.entries || j.images || [])) manifest.set(e.file, e);
}
const dimsFile = path.join(CACHE, 'dims.json');
let dims = fs.existsSync(dimsFile) ? JSON.parse(fs.readFileSync(dimsFile, 'utf8')) : {};
function ensureDims(files) {
  const need = files.filter(f => !dims[f]); if (!need.length) return;
  const py = 'import sys,json\nfrom PIL import Image\nd={}\nfor f in sys.argv[2:]:\n  d[f]=Image.open(sys.argv[1]+"/"+f).size\nprint(json.dumps(d))';
  Object.assign(dims, JSON.parse(execFileSync('python', ['-I', '-c', py, OFF, ...need], { encoding: 'utf8', maxBuffer: 1 << 24 })));
  fs.writeFileSync(dimsFile, JSON.stringify(dims));
}
ensureDims([...manifest.keys()].filter(f => fs.existsSync(path.join(OFF, f)) && /\.(jpe?g|png|webp)$/i.test(f)));

/* root-absolute URLs gain the base path (attributes, srcset entries, inline url()) */
const withBase = h => !BASE ? h : h
  .replace(/="\/(?!\/)/g, '="' + BASE + '/')
  .replace(/, \/assets\//g, ', ' + BASE + '/assets/')
  .replace(/url\(\/assets\//g, 'url(' + BASE + '/assets/')
  .replace('<html ', `<html data-base="${BASE}" `);
/* ── helpers ──────────────────────────────────────────────── */
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n, l = 2) => String(n).padStart(l, '0');
const badge = b => !b ? '' : `<span class="b b-${b.split(' ')[0]}"><span>${esc(b === 'DATA PENDING' ? 'DATA PENDING 2026-12-08' : b)}</span></span>`;
const src = s => s ? `<p class="src">SRC: ${esc(/^(BUNGIE|FANDOM|MARATHONWIKI|OPENING|PS |PLAYSTATION|STEAM|KOTAKU|IGN|POLYGON)/i.test(s) ? s : s)}</p>` : '';
const quote = (q) => !q || !q.quote ? '' : `<blockquote class="quote">“${esc(q.quote.replace(/^["“]|["”]$/g, ''))}”</blockquote>${src(q.src)}${badge(q.badge)}`;
const used = new Map(); const jobs = new Map();
const used404 = new Set();
function credit(file) { const m = manifest.get(file); return m ? (m.credit || 'Bungie') : 'Bungie'; }
function img(file, o = {}) {
  if (!manifest.has(file)) throw new Error('Image not in manifest: ' + file);
  const [W0, H0] = dims[file];
  let crop = o.crop || (/(^|\/)ref-artblast-/.test(file) ? [0, 0, 100, 94] : null);
  let w = W0, h = H0;
  if (crop) { w = Math.round(W0 * (crop[2] - crop[0]) / 100); h = Math.round(H0 * (crop[3] - crop[1]) / 100); }
  if (o.aspect) { const [aw, ah] = o.aspect; if (w / h > aw / ah) w = Math.round(h * aw / ah); else h = Math.round(w * ah / aw); }
  const widths = (o.widths || [640, 960, 1600, 2560]).filter(x => x <= w);
  if (!widths.length) widths.push(w);
  const slug = file.replace(/\.[a-z]+$/i, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase() + (crop && o.crop ? '-c' + crop.join('_') : '') + (o.aspect ? '-a' + o.aspect.join('x') : '');
  const key = slug;
  const prev = jobs.get(key); jobs.set(key, { file, slug, crop, aspect: o.aspect || null, focal: o.focal || null, widths: [...new Set([...(prev?.widths || []), ...widths])].sort((a, b) => a - b) });
  used.set(file, (used.get(file) || 0) + 1);
  const ss = ext => widths.map(x => `/assets/img/${slug}-${x}.${ext} ${x}w`).join(', ');
  const fall = `/assets/img/${slug}-${widths[Math.min(widths.length - 1, 1)]}.webp`;
  const sizes = o.sizes || '100vw';
  const pos = o.focal && o.cover ? ` style="object-position:${o.focal[0]}% ${o.focal[1]}%"` : '';
  return `<picture><source type="image/avif" srcset="${ss('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${ss('webp')}" sizes="${sizes}"><img src="${fall}" width="${w}" height="${h}" alt="${esc(o.alt ?? '')}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}${pos}${o.cls ? ` class="${o.cls}"` : ''}></picture>`;
}
let plateN = 0;
function plate(p, o = {}) {
  const n = pad(++plateN);
  const cap = `<figcaption><span class="pn">PLATE ${n}</span><span>${esc(p.caption || '')}</span>${o.idc ? `<span>ID: ${esc(o.idc)}</span>` : ''}<span${o.stateText ? ' data-state-text' : ''}>${o.stateText ? '' : ''}</span><span>IMG: ${esc(credit(p.file))}</span></figcaption>`;
  return `<figure class="plate nodes${o.native ? ' native' : ''}" data-rec="p${n}" data-rf="PLATE ${n}" data-pn="${n}"${o.lamp ? ` data-lamp="${esc(p.file)}" data-label="Plate ${n}"` : ''}><div class="frame${o.x2 === false ? '' : ' x2'}"${o.ratio ? ` style="aspect-ratio:${o.ratio}"` : ''}>${img(p.file, { alt: p.alt, crop: p.crop, sizes: o.sizes || '(min-width:1024px) 50vw, 100vw', focal: p.focal, cover: !o.native })}</div>${cap}</figure>`;
}
const TC4 = `<svg class="tc4" viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M0 0H48V48H0Z M21 19.2H27V48H21Z"/></svg>`;
const plus = `<span class="plus" aria-hidden="true"></span>`;
function spine({ name, pol = 'b', fileId, ch, badgeTxt = 'OFFICIAL', lattice = false, cut }) {
  return `<aside class="spine ${pol === 'b' ? 'b' : 'a'}${lattice ? ' lattice' : ''}"${cut ? ` data-cut="${cut}"` : ''} aria-hidden="true">
  <div class="meta"><span>${esc(fileId)}</span><span>${esc(ch)}</span><span data-rec-out>RECOVERED 00/00</span><span>[${esc(badgeTxt)}]</span></div>
  <div class="sname" data-fit data-max="400" data-min="40" data-box="parent" data-share=".66">${esc(name)}</div>
  <i class="notch"></i><div class="sfoot">${TC4}${plus}</div></aside>`;
}
function fnv(s) { let h = 0x811c9dc5; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h; }
function glyphs(id) {
  let h = fnv(id), out = '', cell = 6; const cols = 3, rows = 26;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    for (let b = 0; b < 25; b++) { if (b % 25 === 0) h = fnv(id + r + ':' + c); if ((h >>> (b % 25)) & 1) out += `<rect x="${c * 36 + (b % 5) * cell}" y="${r * 36 + Math.floor(b / 5) * cell}" width="5" height="5"/>`; }
  }
  return `<svg viewBox="0 0 108 936" aria-hidden="true" fill="currentColor">${out}</svg>`;
}

/* ── IA, reading order (§2) ───────────────────────────────── */
const ORDER = [
  { u: '/', n: 'BRIEFING' }, { u: '/story/', n: 'STORY' }, { u: '/zones/', n: 'ZONE INDEX' },
  ...zones.map(z => ({ u: `/zones/${z.id}.html`, n: z.name })), { u: '/shells/', n: 'SHELL INDEX' },
  ...shells.map(s => ({ u: `/shells/${s.id}.html`, n: s.name })), { u: '/factions/', n: 'FACTION INDEX' },
  ...factions.map(f => ({ u: `/factions/${f.id}.html`, n: f.name })), { u: '/ship/', n: 'UESC MARATHON' },
  { u: '/codex/', n: 'CODEX' }, { u: '/about/', n: 'SOURCES' }];
const NAV = [['STORY', '/story/'], ['ZONES', '/zones/'], ['SHELLS', '/shells/'], ['FACTIONS', '/factions/'], ['SHIP', '/ship/'], ['CODEX', '/codex/']];
function exfil(u, o = {}) {
  const i = ORDER.findIndex(x => x.u === u); const prev = ORDER[(i - 1 + ORDER.length) % ORDER.length], next = ORDER[(i + 1) % ORDER.length];
  return `<a class="exfil" href="${next.u}" data-next="${next.u}" data-prev="${prev.u}"${o.hold ? ' data-hold' : ''}><i></i><i></i><i></i><i></i><span class="fill"></span>
  <span class="et">${o.hold ? 'HOLD TO EXTRACT' : 'EXTRACT TO NEXT FILE'}</span><span class="es"><span>PREV: ${esc(prev.n)}</span><span>NEXT: ${esc(next.n)}${o.hold ? ' // HOLD OR PRESS ENTER' : ''}</span></span></a>`;
}

const VER = (f => { const b = fs.readFileSync(path.join(ROOT, f)); let h = 0x811c9dc5; for (const c of b) { h ^= c; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); });
const V_CSS = VER('assets/css/site.css'), V_JS = ['assets/js/core.js', 'assets/js/fx/lamp.js', 'assets/js/fx/scatter.js'].map(VER).join('');
const BOOT = fs.readFileSync(path.join(ROOT, 'assets', 'js', 'boot-inline.js'), 'utf8').replace(/\/\*[\s\S]*?\*\//, '').trim();
const FONTS = 'https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,400..700&family=Doto:wght@700&family=Geist+Mono:wght@400;500&family=Geist:wght@400;500&family=Instrument+Serif&family=Share+Tech+Mono&display=swap';
const DISCLAIMER = `<strong>Unofficial fan site.</strong> Not affiliated with, endorsed, sponsored, or approved by Bungie, Inc. Bungie, Marathon, and the Marathon logo are trademarks or registered trademarks of Bungie, Inc. in the United States and other countries. Game images, footage, and lore excerpts © Bungie, Inc., used for non-commercial fan purposes. This site does not accept donations or advertising. Rights holders may request removal: see <a href="/about/#removal">About // Removal</a>.`;
const EPIGRAPH = `<blockquote class="quote">“Accuracy is not guaranteed.”</blockquote><p class="src">SRC: BUNGIE / MARATHONTHEGAME.COM</p>${badge('OFFICIAL')}`;

function pageHtml({ url, page, title, desc, body, fx = '', drone = false, bodyClass = '', bodyData = '', epigraph = true, out }) {
  const sec = '/' + (url.split('/')[1] || '');
  const nav = NAV.map(([n, u]) => `<a href="${u}"${(sec === u.replace(/\/$/, '') || u === url) && url !== '/' ? ' aria-current="page"' : ''}>${n}</a>`).join('');
  plateN = 0;
  const html = `<!doctype html>
<html lang="en" data-page="${page}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} // TAU CETI IV</title>
<meta name="description" content="${esc(desc)}">
<meta name="color-scheme" content="dark"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="/assets/css/site.css?v=${V_CSS}">
<script>${BOOT}</script>
<script type="module" src="/assets/js/core.js?v=${V_JS}"></script>
</head>
<body class="${bodyClass}"${fx ? ` data-fx="${fx}"` : ''}${drone ? ' data-drone="1"' : ''}${bodyData}>
<a class="skip" href="#main">Skip to content</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="x3" color-interpolation-filters="sRGB"><feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/><feOffset in="r" dx="2" result="ro"/><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="c"/><feOffset in="c" dx="-2" result="co"/><feBlend in="ro" in2="co" mode="screen"/></filter></svg>
<header class="topbar"><a class="brand" href="/">${TC4}<span class="t">TAU CETI IV<small>RECOVERED DOSSIER // UNOFFICIAL</small></span></a>
<button class="menu-btn" aria-expanded="false" aria-controls="nav">MENU</button>
<nav class="nav" id="nav" aria-label="Sections">${nav}</nav>
<button class="snd" aria-pressed="false" title="Sound (M)">SOUND OFF [M]</button></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="grid12">
<div class="disc"><p>${DISCLAIMER}</p></div>
<div class="map"><a href="/">Briefing</a><a href="/story/">Story</a><a href="/zones/">Zones</a><a href="/shells/">Shells</a><a href="/factions/">Factions</a><a href="/ship/">Ship</a><a href="/codex/">Codex</a><a href="/about/">Sources</a><a href="https://www.marathonthegame.com/" rel="noopener">marathonthegame.com ↗</a></div>
<div class="ep">${epigraph ? EPIGRAPH : ''}</div>
<div class="keys"><span><b class="kb">/</b>SEARCH</span><span><b class="kb">←</b><b class="kb">→</b>PREVIOUS / NEXT FILE</span><span><b class="kb">D</b>DECRYPT</span><span><b class="kb">M</b>SOUND</span><span><b class="kb">ESC</b>SKIP</span></div>
</div></footer>
<div class="handshake" aria-hidden="true"></div><div class="veil-page" aria-hidden="true"></div>
</body></html>`;
  const file = path.join(OUTDIR, out); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, withBase(html));
  pages.push(out);
}
const pages = [];
const cxById = new Map(codex.map(e => [e.id, e]));
const card = (c, i) => `<article class="card" data-rec="c${i}"><div class="hdr"><span>FILE ${esc(c.fileId || '')}</span><span>// 28XX.--.--</span>${badge(c.badge)}</div><h3>${esc(c.title)}</h3><p class="read">${esc(c.body)}</p>${(c.sources || []).length ? `<p class="src srcs">SRC: ${c.sources.map(esc).join(' // ')}</p>` : (c.src ? src(c.src) : '')}</article>`;
const gate = (g, id) => `<details class="gate" data-gate="${esc(id || g.id)}"><summary><p class="micro">ENCRYPTED RECORD // ${esc(g.title)} ${badge(g.badge)}</p><p class="corrupt" aria-label="Encrypted record, ${esc(g.title)}">~~%^&amp;*() ${esc(g.title).replace(/[AEIOU]/g, '#')} ~~%^&amp;*()</p><p style="margin-top:14px"><button class="btn btn-nav" type="button" aria-expanded="false">[ DECRYPT ]</button></p></summary><div class="gbody"><p class="terminal">${esc(g.body)}</p>${src(g.src)}</div></details>`;
/* ── dossiers: per-entry long-form sections (src/data/dossiers/SCHEMA.md) ── */
async function loadDossier(cat, id) {
  const f = path.join(ROOT, 'src', 'data', 'dossiers', cat, id + '.mjs');
  if (!fs.existsSync(f)) return null;
  return (await import('file://' + f.replace(/\\/g, '/') + '?t=' + Date.now())).default;
}
const DOS = { zones: {}, shells: {}, factions: {} };
for (const [cat, list] of [['zones', zones], ['shells', shells], ['factions', factions]]) for (const e of list) DOS[cat][e.id] = await loadDossier(cat, e.id);
let dsN = 0;
const para = p => `<div class="dpara"><p class="read">${esc(p.text)}</p>${p.src || p.badge ? `<p class="src">${p.src ? 'SRC: ' + esc(p.src) : ''} ${badge(p.badge)}</p>` : ''}</div>`;
const dplate = (p, o = {}) => plate({ file: p.file, crop: p.crop, focal: p.focal, alt: p.alt || manifest.get(p.file)?.depicts || '', caption: p.caption }, { native: !o.cover, ratio: o.ratio, sizes: o.sizes || '(min-width:1024px) 50vw, 100vw' });
function dsHead(s, n, total) { return `<div class="sec-h"><h2>${esc(s.title || '')}</h2><span class="micro">${esc(s.kicker || '')}${s.kicker ? ' // ' : ''}DS ${pad(n)}/${pad(total)}</span></div>`; }
function dsection(s, n, total, ctx) {
  const H = dsHead(s, n, total);
  switch (s.type) {
    case 'brief': return `<section class="sec ds ds-brief">${H}<div class="grid12"><div class="dlede">${s.lede ? `<p class="wide h3">${esc(s.lede)}</p>` : ''}</div><div class="dbody">${s.paras.map(para).join('')}</div></div></section>`;
    case 'style': {
      const im = s.image;
      const pins = (s.pins || []).map((p, i) => `<span class="pin" style="left:${p.x}%;top:${p.y}%" aria-hidden="true"><b>${pad(i + 1)}</b></span>`).join('');
      return `<section class="sec ds ds-style">${H}<div class="grid12"><figure class="plate native styleplate" data-rf="STYLE STUDY"><div class="frame">${img(im.file, { alt: im.alt || manifest.get(im.file)?.depicts || '', crop: im.crop, sizes: '(min-width:1024px) 62vw, 100vw' })}${pins}</div><figcaption><span class="pn">STYLE STUDY</span><span>${esc(im.caption || '')}</span><span>IMG: ${esc(credit(im.file))}</span></figcaption></figure>
        <ol class="callouts">${(s.pins || []).map((p, i) => `<li><span class="cn">${pad(i + 1)}</span><div><p class="detail">${esc(p.label)}</p><p class="read">${esc(p.note)}</p></div></li>`).join('')}</ol></div>
        ${(s.notes || []).length ? `<dl class="snotes">${s.notes.map(x => `<dt>${esc(x.k)}</dt><dd>${esc(x.v)}</dd>`).join('')}</dl>` : ''}</section>`;
    }
    case 'details': return `<section class="sec ds ds-details">${H}<div class="dgrid" style="--n:${s.items.length}">${s.items.map(d => `<figure class="plate nodes"><div class="frame x2" style="aspect-ratio:${d.ratio || '1/1'}">${img(s.file, { alt: d.alt || d.caption, crop: d.crop, sizes: `(min-width:1024px) ${Math.round(90 / s.items.length)}vw, 50vw`, cover: true })}</div><figcaption><span class="pn">DETAIL</span><span>${esc(d.caption)}</span></figcaption>${d.note ? `<p class="dnote">${esc(d.note)}</p>` : ''}</figure>`).join('')}</div><p class="src">ALL DETAILS CROPPED FROM ${esc(s.file)} // IMG: ${esc(credit(s.file))}</p></section>`;
    case 'gallery': {
      const L = s.layout || 'pair';
      return `<section class="sec ds ds-gallery g-${L}">${H}<div class="gal">${s.plates.map(p => dplate(p, { cover: L === 'strip', ratio: L === 'strip' ? '4/5' : null, sizes: L === 'wide' ? '92vw' : L === 'pair' ? '(min-width:1024px) 46vw, 100vw' : '(min-width:1024px) 31vw, 100vw' })).join('')}</div>${s.note ? `<p class="read" style="margin-top:22px">${esc(s.note)}</p>` : ''}</section>`;
    }
    case 'compare': return `<section class="sec ds ds-compare">${H}<div class="cmp">${[s.a, s.b].map((p, i) => `<div>${dplate(p, { sizes: '(min-width:1024px) 46vw, 100vw' })}<p class="detail cmpl">${i ? 'B' : 'A'} // ${esc(p.label || '')}</p></div>`).join('')}</div>${s.note ? `<p class="read" style="margin-top:22px">${esc(s.note)}</p>` : ''}</section>`;
    case 'palette': return `<section class="sec ds ds-palette">${H}${s.groups.map(g => `<div class="pgroup">${swatches(g.hexes, g.label, g.file)}${g.note ? `<p class="read" style="margin-top:12px;font-size:15px">${esc(g.note)}</p>` : ''}</div>`).join('')}</section>`;
    case 'spec': return `<section class="sec ds ds-spec">${H}<article class="pale kit"><dl>${s.rows.map(r => `<dt>${esc(r.k)}</dt><dd class="v">${esc(r.v)}</dd><dd class="bd">${badge(r.badge)}</dd>`).join('')}</dl></article></section>`;
    case 'timeline': return `<section class="sec ds ds-timeline">${H}<div class="timeline">${s.rows.map(r => `<div class="trow"><span class="yr">${esc(r.when)}</span><div class="ev">${esc(r.text)}${src(r.src)}</div><span>${badge(r.badge)}</span></div>`).join('')}</div></section>`;
    case 'quotes': return `<section class="sec ds ds-quotes">${H}<div class="qwall">${s.items.map(q => `<figure>${quote(q)}</figure>`).join('')}</div></section>`;
    case 'notes': return `<section class="sec ds ds-notes">${H}<div class="cards">${s.items.map((c, i) => `<article class="card" data-rec="ds${n}-${i}"><div class="hdr"><span>${esc(c.kicker || 'FIELD NOTE')}</span>${badge(c.badge)}</div><h3>${esc(c.title)}</h3><p class="read">${esc(c.body)}</p>${src(c.src)}</article>`).join('')}</div></section>`;
    case 'gate': return `<section class="sec ds ds-gate">${H}${gate({ title: s.gateTitle || s.title, body: s.body, src: s.src, badge: s.badge }, `${ctx}-ds${n}`)}</section>`;
    case 'related': return `<section class="sec ds ds-related">${H}<nav class="rel">${s.items.map(r => `<a href="${esc(r.href)}"><span class="micro">${esc(r.kicker || 'LINKED FILE')}</span><b>${esc(r.label)}</b>${r.note ? `<span class="rn">${esc(r.note)}</span>` : ''}</a>`).join('')}</nav></section>`;
    default: throw new Error(`dossier ${ctx}: unknown section type ${s.type}`);
  }
}
function dossier(d, ctx) {
  if (!d) return '';
  const ss = d.sections || [];
  return `<div class="dossier" data-dossier="${esc(ctx)}">${d.lede ? `<section class="sec ds ds-lede"><p class="micro">${esc(d.lede.kicker || 'FILE SUMMARY')}</p><p class="ledetext">${esc(d.lede.text)}</p>${d.lede.src || d.lede.badge ? `<p class="src">${d.lede.src ? 'SRC: ' + esc(d.lede.src) : ''} ${badge(d.lede.badge)}</p>` : ''}</section>` : ''}${ss.map((s, i) => dsection(s, i + 1, ss.length, ctx)).join('')}</div>`;
}
const linkedCount = text => codex.filter(e => new RegExp('\\b' + e.title.split(/[ (]/)[0].replace(/[^A-Z0-9']/gi, '') + '\\b', 'i').test(text)).length;

/* ═════════════ BRIEFING (E3, E4) ═════════════ */
{
  const typed = 'FILE TC4-BR-00-001 // RECOVERED DOSSIER';
  const dm = ship.durandalMessage;
  const durText = `“${dm.quote.replace(/^["“]|["”]$/g, '')}”`;
  const mos = [
    ['factions/ref-site-uesc-landscape.png', 'ACT 1 // ARRIVAL', 4], ['environments/ref-artblast-markham-dire-marsh.jpg', 'ACT 2 // THE FALL', 2],
    ['runners/ref-site-death-dealers.jpg', 'ACT 3 // THE GOLD RUSH', 3], ['keyart/s2-nightfall-keyart-16x9.jpg', 'ACT 4 // ONGOING', 3]];
  const body = `<section class="chapter co" aria-labelledby="h-br">
${spine({ name: 'NO SIGNAL', pol: 'b', fileId: 'TC4-BR-00-000', ch: 'CH 01/01', cut: 2 })}
<div class="cofield">
  <h1 id="h-br" class="vh">30,000 colonists. One silence. A recovered dossier on Tau Ceti IV.</h1>
  <div class="l1" data-cut="1"><span class="typed defl" style="--n:${typed.length}">${typed}</span><span class="typed durl" style="--n:${durText.length}">${esc(durText)}</span>
    <span class="att defl">“Accuracy is not guaranteed.” <span class="src">SRC: BUNGIE / MARATHONTHEGAME.COM</span> ${badge('OFFICIAL')}</span>
    <span class="att durl"><span class="src">SRC: ${esc(dm.src)}</span> ${badge(dm.badge)}</span></div>
  <figure class="plate orbit nodes native" data-cut="2" data-rf="CAPTURE: PRESENT ORBIT"><div class="frame">${img('environments/tau-ceti-iv-orbit-reveal-cinematic.jpg', { alt: 'Tau Ceti IV from orbit, ringed by debris and a wrecked satellite.', sizes: '(min-width:1024px) 26vw, 100vw', widths: [640, 960, 1600], eager: true })}</div>
    <figcaption><span class="pn">CAPTURE: PRESENT ORBIT</span><span>IMG: ${esc(credit('environments/tau-ceti-iv-orbit-reveal-cinematic.jpg'))}</span></figcaption></figure>
  <p class="big" data-cut="3" data-fit data-max="141" data-min="33" data-lines="2" aria-hidden="true"><span>30,000</span><span>COLONISTS.</span></p>
  <p class="silence" data-cut="4" aria-hidden="true">ONE SILENCE.</p>
  <div class="go" data-cut="5"><a class="btn btn-commit" href="/story/">OPEN DOSSIER</a><span class="micro">BEGINS AT ACT 1 // ARRIVAL</span></div>
</div></section>
<section class="co-quote"><div class="inner"><div></div><div class="q">
  <blockquote class="quote" style="font-size:clamp(20px,1.8vw,28px);max-width:40ch">“The UESC Marathon ship left Mars for the Tau Ceti solar system in 2472. It arrived 300 years later. Then… silence.”</blockquote>
  <p class="src">SRC: BUNGIE / CRYO ARCHIVE OVERVIEW</p>${badge('OFFICIAL')}</div></div></section>
<section class="wrap sec" aria-label="The case in four acts">
  <div class="sec-h"><h2>CONTACT SHEET // FOUR ACTS</h2><span class="micro">TC4-BR-00-002</span></div>
  <div class="mosaic" style="grid-template-columns:${mos.map(m => m[2] + 'fr').join(' ')}">
  ${mos.map(([f, t]) => plate({ file: f, alt: manifest.get(f)?.depicts || '', caption: t }, { ratio: '3/4', sizes: '(min-width:1024px) 33vw, 100vw' })).join('')}</div>
  <nav class="entry" aria-label="Files">${[['STORY', '/story/', 'ACTS 1–4'], ['ZONES', '/zones/', `${zones.length} SURVEYED`], ['SHELLS', '/shells/', `${shells.length} ON FILE`], ['FACTIONS', '/factions/', `${factions.length} PARTIES`], ['SHIP', '/ship/', 'UESC MARATHON'], ['CODEX', '/codex/', `${codex.length} ENTRIES`]].map(([n, u, m]) => `<a href="${u}"><span class="micro">${m}</span><b>${n}</b></a>`).join('')}</nav>
</section>`;
  pageHtml({ url: '/', page: 'briefing', title: 'Briefing', desc: 'An unofficial recovered dossier on Tau Ceti IV, the world of Bungie\'s Marathon.', body, epigraph: false, out: 'index.html' });
}

/* ═════════════ STORY (E5–E9) ═════════════ */
{
  const A = timeline.acts; const iv = timeline.interval; const years = iv.to - iv.from;
  const rows = (rs) => `<div class="timeline">${rs.map(r => `<div class="trow"><span class="yr">${esc(r.year)}</span><div class="ev">${esc(r.event)}${src(r.src)}</div><span>${badge(r.badge)} ${linkedCount(r.event) ? `<span class="linked">LINKED ${pad(linkedCount(r.event))}</span>` : ''}</span></div>`).join('')}</div>`;
  const cards = (a) => `<div class="cards" style="margin-top:6svh">${a.cards.map((c, i) => card(c, a.n + '-' + i)).join('')}</div>`;
  const gates = (a) => (a.gates || []).map(g => gate(g)).join('');
  const op = (a, inner, o = {}) => `<div class="opener">${spine({ name: a.title, pol: o.pol || 'b', fileId: a.fileId, ch: `CH ${pad(a.n)}/04`, badgeTxt: a.n === 2 ? 'COMMUNITY' : 'OFFICIAL', lattice: o.lattice })}<div class="field">${inner}</div></div>`;
  const heroBlock = (file, alt, title, quoteHtml, cap) => `<div class="hero" data-rf="FEED LIVE">${img(file, { alt, sizes: '80vw', eager: true })}<i class="grain"></i></div>
    <div class="copyblock"><p class="micro">${esc(cap)}</p><h2 data-fit data-max="112" data-min="33" data-lines="3">${esc(title)}</h2>${quoteHtml}</div>`;
  const a1 = A[0], a2 = A[1], a3 = A[2], a4 = A[3];
  const ruler = (() => { let t = ''; for (let y = 0; y <= years; y++) t += `<rect x="0" y="${(y / years * 100).toFixed(3)}%" width="${y % 10 === 0 ? 14 : 8}" height="1" fill="rgba(255,255,255,${y % 10 === 0 ? .55 : .25})"/>`;
    let labs = ''; for (let y = Math.ceil(iv.from / 10) * 10; y < iv.to; y += 10) labs += `<span class="lab" style="top:${((y - iv.from) / years * 100).toFixed(3)}%">${y}</span>`;
    return `<div class="ruler" aria-hidden="true"><svg preserveAspectRatio="none">${t}</svg>${labs}</div>`; })();
  const r3 = timeline.acts[2].rows;
  const body = `
<section class="chapter act" data-act="1" aria-labelledby="h-a1">
  ${op(a1, heroBlock('environments/tau-ceti-iv-orbit-reveal-cinematic.jpg', 'Tau Ceti IV from orbit, ringed by debris and a wrecked satellite.', 'ARRIVAL', `<p class="read">The Marathon left Mars in 2472 and reached Tau Ceti about three centuries later. A colony was founded. The record of what it was like is almost empty.</p>`, 'CAPTURE: PRESENT ORBIT // TC4-ST-01-001'))}
  <h2 id="h-a1" class="vh">Act 1: Arrival</h2>
  <div class="wrap act-body">
    <div class="a1-pair">${plate({ file: 'factions/ref-site-uesc-landscape.png', alt: manifest.get('factions/ref-site-uesc-landscape.png')?.depicts || 'Colony landscape', caption: 'COLONY LANDSCAPE // AS FOUND' }, { ratio: '16/9' })}
      <figure class="plate empty nodes" data-rec="e6"><div class="frame" style="aspect-ratio:16/9"></div><figcaption><span class="pn">CAPTURE: NEW CASCADIA, PRE-FALL</span><span>// NONE IN RECORD</span></figcaption></figure></div>
    <div class="act-grid" style="margin-top:10svh"><div style="grid-column:1/7">${rows(a1.rows)}${gates(a1)}</div>
      <figure class="a1-block" data-rec="e5"><div class="block30k" role="img" aria-label="A block of exactly 30,000 cells, one per colonist."></div>
      <figcaption class="src" style="margin-top:10px">30,000 // UESC MARATHON COLONISTS ${badge('OFFICIAL')}<br>THE 1994 MANUAL GIVES 24,000 ${badge('COMMUNITY')}</figcaption></figure></div>
    ${cards(a1)}
  </div>
</section>
<section class="chapter act state-2" data-act="2" aria-labelledby="h-a2">
  ${op(a2, `<div class="wrap" style="padding-top:12svh"><div class="a2-text"><p class="micro">TC4-ST-02-001 // RECORD DEGRADED</p><h2 class="wide h2" style="margin:18px 0">THE FALL</h2><p class="read">Contact with the colony was lost. What happened next survives only in second-hand transcriptions. Every row below is a community record.</p></div></div>`)}
  <h2 id="h-a2" class="vh">Act 2: The Fall</h2>
  <div class="wrap act-body">
    <div class="a2-row r1">${plate({ file: 'environments/ref-artblast-markham-dire-marsh.jpg', alt: manifest.get('environments/ref-artblast-markham-dire-marsh.jpg')?.depicts, caption: 'CAPTURE: AS FOUND, PRESENT DAY' }, { ratio: '16/9', sizes: '560px' })}</div>
    <div class="a2-text" style="margin-top:8svh">${rows(a2.rows)}</div>
    <div class="a2-row r2">${plate({ file: 'environments/ref-artblast-mayle-perimeter-lighting.jpg', alt: manifest.get('environments/ref-artblast-mayle-perimeter-lighting.jpg')?.depicts, caption: 'CAPTURE: AS FOUND, PRESENT DAY' }, { ratio: '16/9', sizes: '560px' })}</div>
    <div class="a2-row r3"><figure class="block30k empty" data-rec="e5b" role="img" aria-label="The same 30,000-cell block, now an empty outline." style="grid-column:8/13"></figure></div>
    <p class="src" style="text-align:right">30,000 // CONTACT LOST ${badge('OFFICIAL')}</p>
    <div class="a2-text">${cards(a2)}${gates(a2)}</div>
  </div>
  <div class="interval" style="--years:${years}" aria-label="Interval, ${years} years with no records recovered">
    <a class="btn btn-sec skipi" href="#act-3">[ SKIP INTERVAL ]</a>
    ${ruler}
    <p class="ends top">${iv.from} ${badge('COMMUNITY')}</p>
    <p class="msg">INTERVAL // NO RECORDS RECOVERED</p>
    <p class="ends bot">${iv.to} ${badge('COMMUNITY')}</p>
  </div>
</section>
<section class="chapter act state-3" data-act="3" id="act-3" aria-labelledby="h-a3">
  ${op(a3, `<div class="mosaic" style="height:100%">${plate({ file: 'keyart/reveal-keyart-16x9.jpg', crop: [25, 0, 71, 53], alt: 'Reveal key art panel: the Assassin shell.', caption: 'REVEAL KEY ART // PANEL' }, { native: true, sizes: '45vw' })}${plate({ file: 'keyart/reveal-keyart-16x9.jpg', crop: [25, 53, 100, 100], alt: 'Reveal key art panel: three runner shells.', caption: 'REVEAL KEY ART // PANEL' }, { native: true, sizes: '35vw' })}</div>`)}
  <h2 id="h-a3" class="vh">Act 3: The Gold Rush</h2>
  <div class="wrap act-body"><div class="tape-row tape" aria-hidden="true">${'-RECORD'.repeat(40)}-</div>
    <div class="grid12"><div style="grid-column:1/8">${rows(a3.rows)}${gates(a3)}</div><div style="grid-column:8/13">${cards(a3).replace('margin-top:6svh', 'margin-top:0')}</div></div></div>
</section>
<section class="chapter act state-4" data-act="4" style="--spot:#5200FF;--spot-ink:#FFFFFF" aria-labelledby="h-a4">
  ${op(a4, heroBlock('keyart/symbiosis-keyart-16x9.jpg', manifest.get('keyart/symbiosis-keyart-16x9.jpg')?.depicts || 'Symbiosis key art', 'ONGOING', `<p class="read">The story is live. Its next files are not in yet.</p>`, 'TC4-ST-04-001 // STILL PRINTING'), { pol: 'a', lattice: true })}
  <h2 id="h-a4" class="vh">Act 4: Ongoing</h2>
  <div class="wrap act-body">${rows(a4.rows)}
    <div class="unprinted" aria-hidden="true">${'<div></div>'.repeat(8)}</div>
    <div class="trow hatch" style="padding-left:12px"><span class="yr" style="background:var(--void)">MARCH 2027</span><div class="ev"><span style="background:var(--void);padding:2px 6px">NEW ZONE ANNOUNCED. NOT YET FILED.</span></div><span>${badge('OFFICIAL')}</span></div>
    ${cards(a4)}</div>
</section>
<section class="finale" aria-label="Exfil">${img(timeline.finale.file, { alt: timeline.finale.alt, sizes: '100vw' })}${exfil('/story/', { hold: true })}</section>`;
  pageHtml({ url: '/story/', page: 'story', title: 'Story', desc: 'The colony, the fall, the gold rush and what is still unfolding on Tau Ceti IV.', body: body.replace(/<a class="exfil"/, '<a class="exfil"'), out: 'story/index.html' });
}

/* ═════════════ ZONES (E10–E13) ═════════════ */
function swatches(list, label, srcFile) {
  return `<p class="micro" style="margin-bottom:10px">${esc(label)} // SAMPLED FROM ${esc(srcFile)}</p><div class="swatches">${list.map(h => `<div class="sw"><div class="c" style="background:${h}"></div><div class="hx">${h}</div></div>`).join('')}</div>`;
}
zones.forEach((z, zi) => {
  const url = `/zones/${z.id}.html`, toggle = z.states.length > 1;
  const health = s => (s.key === 'night' ? '2' : s.key === 'symbiosis' ? '4' : '0');
  const stepNum = !toggle;
  const tg = toggle ? `<div class="toggle" role="radiogroup" data-toggle aria-label="Observation state">${z.states.map((s, i) => `<button type="button" role="radio" data-key="${s.key}" aria-checked="${i === 0}">${esc(s.label)}${s.pending ? ' ' + badge('DATA PENDING') : ''}</button>`).join('')}</div>` : '';
  const panels = z.states.map((s, si) => {
    const heroHtml = s.hero ? `<div class="hero" data-rf="${z.id === 'cryo-archive' ? 'FEED FROZEN' : 'FEED LIVE'}">${img(s.hero.file, { alt: s.hero.alt, sizes: '80vw', eager: si === 0, crop: s.hero.crop })}${z.id === 'cryo-archive' ? '' : '<i class="grain"></i>'}</div>`
      : `<div class="mosaic" style="grid-template-columns:1fr 1fr">${(s.opener || []).map(p => plate(p, { native: true, sizes: '40vw' })).join('')}</div>`;
    return `<div data-state-panel="${s.key}" data-spot="${s.spot}" data-ink="${s.ink}" data-health="${health(s)}" class="zstate-${s.key}">
    <div class="opener">${spine({ name: z.name, pol: 'a', fileId: z.fileId, ch: `CH ${z.num}/04`, lattice: s.key === 'symbiosis' })}<div class="field">${heroHtml}
      <div class="copyblock">${tg}<p class="micro">${esc(z.fileId)} // ${esc(s.label)}${s.pending ? ' ' + badge('DATA PENDING') : ''}</p><h1 data-fit data-max="112" data-min="33" data-lines="2">${esc(z.name)}</h1>${quote(z.blurb)}<span class="region">SECTOR ${z.num} // ${esc(z.name)} // ${esc(s.label)}</span></div></div></div>
    <div class="wrap"><div class="sec">${swatches(s.livery, 'LIGHT SAMPLE', s.liverySrc)}</div>
      <div class="sec"><div class="sec-h"><h2>PLATES // ${esc(s.label)}</h2><span class="micro">${s.plates.length} CAPTURES</span>${s.key === 'night' ? '<button class="btn btn-sec" data-recover-all hidden style="margin-left:16px">[ RECOVER ALL ]</button>' : ''}</div>
      <div class="plates">${s.plates.map(p => plate(p, { lamp: s.key === 'night', stateText: s.key === 'night' })).join('')}</div></div></div></div>`;
  }).join('');
  const body = `<section class="chapter" data-zone="${z.id}" style="--spot:${z.states[0].spot};--spot-ink:${z.states[0].ink}" aria-label="${esc(z.name)}">
${panels}
<div class="wrap zone-mid sec"><span class="numeral${stepNum ? ' step' : ''}" aria-hidden="true">${z.num}</span>
  <div class="grid12"><div class="regions"><div class="sec-h"><h2>REGIONS</h2></div>${z.quarantine ? `<div class="quarantine"><blockquote class="quote">“${esc(z.quarantine.quote)}”</blockquote>${src(z.quarantine.src)}${badge(z.quarantine.badge)}<div class="tape" aria-hidden="true" style="margin-top:14px">${'-QUARANTINE'.repeat(12)}-</div></div>` : ''}
    <ul>${z.regions.map(r => `<li><span>${esc(r.name)}</span><span class="dots"></span>${badge(r.badge)}</li>${r.note && !/^named areas?\.?$/i.test(r.note.trim()) ? `<li style="padding-top:0"><span class="note">${esc(r.note)}</span></li>` : ''}`).join('')}</ul>
    ${z.quarantine ? `<div class="tape" aria-hidden="true" style="margin-top:14px">${'-QUARANTINE'.repeat(12)}-</div>` : ''}</div>
  <div class="atmos"><div class="sec-h"><h2>ATMOSPHERE</h2></div><dl>${z.atmosphere.map(a => `<dt>${esc(a.k)}</dt><dd>${esc(a.v)}</dd>`).join('')}</dl></div></div></div>
<div class="wrap">${dossier(DOS.zones[z.id], 'zone-' + z.id)}</div>
<div class="wrap sec"><div class="sec-h"><h2>RECORDS</h2><span class="micro">CODEX // ${z.records.length} LINKED</span></div>
  <div class="cards">${z.records.map((id, i) => { const e = cxById.get(id); return e ? `<article class="card" data-rec="r${i}"><div class="hdr"><span>ITEM: ${esc(e.title)}</span>${badge(e.badge)}</div><p class="read">${esc(e.body)}</p>${src(e.src)}<p style="margin-top:12px"><a class="micro" href="/codex/#${e.id}">OPEN IN CODEX</a></p></article>` : ''; }).join('')}</div>
${exfil(url)}</div></section>`;
  pageHtml({ url, page: 'zone', title: z.name, desc: `${z.name}: a zone of Tau Ceti IV, as recovered.`, body, drone: z.id === 'cryo-archive', out: `zones/${z.id}.html` });
});

/* zone + shell index (L3) */
function indexPage({ url, title, rows, rail, fileId, out, extra = '' }) {
  const body = `<section class="ix" aria-label="${esc(title)}"><div class="rail"><div class="rh">${esc(title)}</div>
  <ul role="tablist" data-rail aria-orientation="vertical">${rows.map((r, i) => r.sep ? `<li role="presentation" class="hr">${esc(r.sep)}</li>` : r.slot ? `<li role="presentation"><span class="slot">${esc(r.slot)}</span></li>` : `<li role="presentation"><button role="tab" id="t-${r.id}" aria-controls="p-${r.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${r.thumb || `<span class="n">${esc(r.n)}</span>`}<span>${esc(r.name)}</span></button></li>`).join('')}</ul></div>
  <div class="ixmedia">${rows.filter(r => r.id).map((r, i) => `<div role="tabpanel" id="p-${r.id}" aria-labelledby="t-${r.id}" data-pane${i === 0 ? '' : ' hidden'}>${r.media}
    <div class="copyblock" style="margin-top:0"><p class="micro">${esc(r.fileId)}</p><h2 class="name" style="font-size:var(--t-h1);font-family:var(--f-name);font-weight:400">${esc(r.name)}</h2><p class="detail" style="margin:12px 0 22px">${esc(r.line)}</p><a class="btn btn-nav" href="${r.href}">[ OPEN FILE ]</a></div></div>`).join('')}</div></section>
  <div class="wrap">${extra}${exfil(url)}</div>`;
  pageHtml({ url, page: 'index', title, desc: `${title}: index of recovered files.`, body, out });
}
indexPage({ url: '/zones/', title: 'ZONES', fileId: 'TC4-IX-00-000', out: 'zones/index.html',
  rows: [...zones.map(z => { const s = z.states[0]; return { id: z.id, n: z.num, name: z.name, fileId: z.fileId, line: `${z.states.map(x => x.label).join(' / ')}`, href: `/zones/${z.id}.html`,
    media: s.hero ? `<div class="hero" data-rf="${z.id === 'cryo-archive' ? 'FEED FROZEN' : 'FEED LIVE'}">${img(s.hero.file, { alt: s.hero.alt, sizes: '74vw' })}${z.id === 'cryo-archive' ? '' : '<i class="grain"></i>'}</div>` : '' }; }),
  { slot: 'MARCH 2027 ZONE [DATA PENDING]' }] });
indexPage({ url: '/shells/', title: 'SHELLS', fileId: 'TC4-IX-00-000', out: 'shells/index.html',
  rows: shells.flatMap((s, i) => { const r = { id: s.id, name: s.name, fileId: s.fileId, line: s.frame ? `FRAME // ${s.archetype}` : s.archetype, href: `/shells/${s.id}.html`,
    thumb: s.hero ? img(s.hero.file, { aspect: [1, 1], focal: s.hero.focal, widths: [640], sizes: '44px', alt: '' }) : img(s.splash.file, { aspect: [1, 1], widths: [640], sizes: '44px', alt: '' }),
    media: s.hero ? `<div class="hero" data-rf="FEED LIVE">${img(s.hero.file, { alt: s.hero.alt, sizes: '74vw' })}<i class="grain"></i></div>` : `<div class="hero" style="padding:6svh 0;background:var(--void)"><figure class="plate native" style="width:min(70%,960px);margin:0 auto">${img(s.splash.file, { alt: s.splash.alt, sizes: '50vw' })}</figure></div>` };
    return s.frame ? [{ sep: 'FRAME // NOT A SHELL' }, r] : [r]; }) });

/* ═════════════ SHELLS (§4.4, E14, motifs) ═════════════ */
shells.forEach((s, si) => {
  const url = `/shells/${s.id}.html`;
  const render = s.hero ? `<div class="render" data-rf="FEED LIVE">${img(s.hero.file, { alt: s.hero.alt, sizes: '66vw', eager: true, focal: s.hero.focal, cover: true })}${s.id === 'recon' ? '' : '<i class="grain"></i>'}${s.id === 'recon' ? `<i class="ring" style="left:${s.hero.focal[0]}%;top:${s.hero.focal[1]}%"></i>` : ''}${s.id === 'sentinel' ? '<div class="mine" aria-hidden="true"></div>' : ''}</div>`
    : `<div class="render"><figure class="plate native">${img(s.splash.file, { alt: s.splash.alt, sizes: '50vw', eager: true })}<figcaption><span class="pn">OFFICIAL SPLASH</span><span>IMG: ${esc(credit(s.splash.file))}</span></figcaption></figure></div>`;
  const kit = s.kit.map(k => `<dt>${esc(k.k)}</dt><dd class="v">${k.badge === 'DATA PENDING' ? `<span data-pending-due>${esc(k.v)}</span>` : esc(k.v)}</dd><dd class="bd">${badge(k.badge)}</dd>`).join('');
  const caps = s.captures; const capCols = caps.length === 1 ? '' : caps.length === 2 ? '7fr 5fr' : '5fr 3fr 4fr';
  const capHtml = caps.length === 1 ? `<div class="grid12"><div style="grid-column:1/9;max-width:960px">${plate(caps[0], { idc: s.idConfidence !== 'confirmed' ? 'VISUAL MATCH ' + s.idConfidence : null, native: true })}</div>
    <div class="card" style="grid-column:9/13"><div class="hdr">CAPTURE LOG</div><p class="detail">SOURCE: ${esc(credit(caps[0].file))}</p><p class="detail" style="margin-top:8px">FILE: ${esc(caps[0].file)}</p><p style="margin-top:8px">${badge('OFFICIAL')}</p></div></div>`
    : `<div class="mosaic" style="grid-template-columns:${capCols}">${caps.map(c => plate(c, { native: true, sizes: '40vw' })).join('')}</div>`;
  const roster = shells.map(r => (r.frame ? `<span class="sep" aria-hidden="true"></span>` : '') + `<a href="/shells/${r.id}.html"${r.id === s.id ? ' aria-current="page"' : ''}>${r.hero ? img(r.hero.file, { aspect: [1, 1], focal: r.hero.focal, widths: [640], sizes: '12vw', alt: '' }) : img(r.splash.file, { aspect: [1, 1], widths: [640], sizes: '12vw', alt: '' })}<span class="rn">${esc(r.name)}${r.frame ? ' // FRAME' : ''}</span></a>`).join('');
  const t = s.threat;
  const body = `<div class="boot" aria-label="Boot line"><span class="bl" data-type="boot-${s.id}" data-type-now data-text="“${esc(s.tagline.quote)}”">“${esc(s.tagline.quote)}”</span>${badge(s.tagline.badge)}</div>
<section class="chapter" style="--spot:${s.spot};--spot-ink:${s.ink}" aria-labelledby="h-sh">
<div class="shead${s.hero ? '' : ' bishop'}">
  <div class="micro-col">FILE ${esc(s.fileId)} // THREAT EVAL</div>${render}
  <div class="tblock"><h1 id="h-sh" class="sn" data-fit data-max="400" data-min="24" data-box="parent" data-share=".5">${esc(s.name)}</h1>
    <div class="tcbox" aria-hidden="true">${TC4}<span class="signal">TC4</span></div><div class="arch" aria-hidden="true">${esc(s.frame ? 'FRAME // ' + s.archetype : s.archetype)}</div>
    <div class="glyphs" aria-hidden="true">${glyphs(s.fileId)}</div>
    <span class="pl" style="left:3%;top:8%">${plus}</span><span class="pl" style="left:60%;top:8%">${plus}</span><span class="pl" style="left:3%;top:88%">${plus}</span><span class="pl" style="left:60%;top:88%">${plus}</span></div>
</div>
<div class="wrap sbody"><div class="grid12 sec">
  <article class="card threat" data-rec="t"><div class="hdr"><span>UESC THREAT EVALUATION</span>${t.fileRef ? `<span>// ${esc(t.fileRef)}</span>` : ''}${badge(t.badge)}</div>${t.quote ? `<blockquote class="quote">“${esc(t.quote)}”</blockquote>` : `<p class="read">${esc(t.body)}</p>`}${src(t.src)}</article>
  <article class="pale kit" data-rec="k"><div class="hdr micro">SPEC SHEET // ${esc(s.name)}${s.frame ? ' // FRAME' : ''}</div><p class="wide h3" style="margin:12px 0 18px">${esc(s.archetype)} ${badge('OFFICIAL')}</p><dl>${kit}</dl></article>
  <div class="bio" style="margin-top:6svh">${plate({ file: s.bioart.file, alt: s.bioart.alt, caption: 'BIO ART // AS ISSUED' }, { native: true, x2: s.id === 'assassin', sizes: '40vw' })}</div>
  <div class="liv" style="margin-top:6svh">${swatches(s.livery, 'LIVERY', s.liverySrc)}</div>
</div>
<div class="sec caps"><div class="sec-h"><h2>FIELD CAPTURES</h2><span class="micro">${caps.length} ON FILE</span></div>${capHtml}</div>
${dossier(DOS.shells[s.id], 'shell-' + s.id)}
<div class="sec"><div class="sec-h"><h2>ROSTER</h2><span class="micro">SHELL SELECT</span></div><nav class="roster" aria-label="Shell roster">${roster}</nav></div>
${exfil(url)}</div></section>`;
  pageHtml({ url, page: 'shell', title: s.name, desc: `${s.name}: ${s.archetype.toLowerCase()} shell, as recovered.`, body, bodyClass: `m-${s.motif}`, bodyData: ` data-shell="${s.id}"`, out: `shells/${s.id}.html` });
});

/* ═════════════ FACTIONS (§4.5, E15) ═════════════ */
{
  const six = factions.filter(f => !f.opposing), u = factions.find(f => f.opposing);
  const body = `<section class="wrap sec" style="padding-top:6svh" aria-labelledby="h-fx"><div class="sec-h"><h1 id="h-fx" style="font:600 var(--t-detail)/1 var(--f-mono);letter-spacing:.12em">FACTIONS // SIX EMPLOYERS, ONE ENEMY</h1><span class="micro">TC4-IX-00-000</span></div>
  <div class="lineup">${six.map(f => `<a href="/factions/${f.id}.html">${img(f.agent.file, { alt: f.agent.alt, widths: [317], sizes: '240px' })}<span class="cap">${esc(f.short)} // AGENT: ${esc(f.agent.name)} ${badge(f.agent.badge)}</span></a>`).join('')}</div>
  <div class="opp"><p class="hl micro">OPPOSING FORCE</p><a href="/factions/${u.id}.html">${plate(u.plate, { ratio: '16/9', sizes: '66vw' })}<span class="micro">${esc(u.fullName || u.name)} // OPEN FILE</span></a></div>
  ${exfil('/factions/')}</section>`;
  pageHtml({ url: '/factions/', page: 'index', title: 'Factions', desc: 'The six corporations that hire runners on Tau Ceti IV, and the UESC.', body, out: 'factions/index.html' });
}
factions.forEach((f, fi) => {
  const url = `/factions/${f.id}.html`;
  const strip = f.agent ? `<div class="agent"><figure class="plate native nodes" data-rf="AGENT // ${esc(f.agent.name)}">${img(f.agent.file, { alt: f.agent.alt, widths: [317], sizes: '317px', eager: true })}<figcaption><span class="pn">AGENT FILE</span><span>IMG: ${esc(credit(f.agent.file))}</span></figcaption></figure>
      <div><p class="aname">AGENT: ${esc(f.agent.name)} ${badge(f.agent.badge)}</p><p class="micro" style="margin-top:10px">${esc(f.fullName || f.name)}</p>${f.quote ? `<div style="margin-top:28px">${quote(f.quote)}</div>` : ''}
      ${f.icon ? `<figure class="plate native" style="width:96px;margin-top:40px">${img(f.icon.file, { alt: f.icon.alt, widths: [640], sizes: '96px' })}<figcaption><span>OFFICIAL ICON</span></figcaption></figure>` : ''}</div></div>`
    : `<div class="agent" style="grid-template-columns:7fr 5fr">${plate(f.plate, { ratio: '16/9', sizes: '60vw' })}<div><p class="aname">OPPOSING FORCE</p><p class="micro" style="margin-top:10px">${esc(f.fullName || f.name)}</p>${f.quote ? `<div style="margin-top:28px">${quote(f.quote)}</div>` : ''}</div></div>`;
  const body = `<section class="chapter" style="--spot:${f.spot};--spot-ink:${f.ink}" aria-labelledby="h-f">
<div class="opener">${spine({ name: f.short || f.name, pol: 'a', fileId: f.fileId, ch: `CH ${pad(fi + 1)}/07`, badgeTxt: f.agent?.badge || 'OFFICIAL' })}<div class="field"><h1 id="h-f" class="vh">${esc(f.fullName || f.name)}</h1>${strip}</div></div>
<div class="wrap sec"><div class="sec-h"><h2>DOSSIER</h2><span class="micro">${esc(f.fileId)}</span></div><div class="cards">${f.dossier.map((d, i) => `<article class="card" data-rec="d${i}"><div class="hdr"><span>${esc(d.title)}</span>${badge(d.badge)}</div><p class="read">${esc(d.body)}</p>${src(d.src)}</article>`).join('')}</div>
${[f.agent ? f.plate : null, ...(f.plates || [])].filter(Boolean).length ? `<div class="sec"><div class="sec-h"><h2>WORLD PLATES</h2></div><div class="plates">${[f.agent ? f.plate : null, ...(f.plates || [])].filter(Boolean).map(p => plate(p)).join('')}</div></div>` : ''}
${dossier(DOS.factions[f.id], 'faction-' + f.id)}
${exfil(url)}</div></section>`;
  pageHtml({ url, page: 'faction', title: f.name, desc: `${f.fullName || f.name}: faction file.`, body, out: `factions/${f.id}.html` });
});

/* ═════════════ SHIP (E16–E19) ═════════════ */
{
  const shipHero = (file, crop, alt) => `<div class="hero ship-hero" data-rf="FEED FROZEN">${img(file, { alt, crop, sizes: '80vw', eager: true })}</div>`;
  const ais = ship.ais.map(a => a.gated
    ? `<article class="card" data-rec="ai-${a.id}" style="grid-column:span 1"><div class="hdr"><span>ITEM: ${esc(a.name)}</span>${badge(a.badge)}</div>${gate({ title: a.name, body: a.body, src: a.src, badge: a.badge }, 'ship-durandal')}</article>`
    : `<article class="card" data-rec="ai-${a.id}"><div class="hdr"><span>ITEM: ${esc(a.name)} // TRILOGY HERITAGE</span>${badge(a.badge)}</div><p class="terminal">${esc(a.body)}</p>${src(a.src)}</article>`).join('');
  const vault = v => `<div class="vault" data-n="${v.n}" data-rec="v${v.n}"><span class="vt">${esc(v.title)}</span>${badge(v.badge)}<button class="btn btn-nav" type="button">[ OPEN VAULT ${pad(v.n)} ]</button><div class="vbody"><p class="read" style="font-size:15px">${esc(v.body)}</p>${src(v.src)}</div></div>`;
  const v7 = ship.vaults.find(v => v.n === 7);
  const NARROW = ['environments/ref-artblast-mayle-cryo-cargo-lighting.jpg', 'environments/ref-artblast-casey-cryo-revival.jpg', 'environments/cryo-archive-05.jpg', 'environments/ref-artblast-saleemi-cryo.jpg', 'environments/cryo-archive-06.jpg', 'environments/ref-artblast-astra-cryo-control.jpg'];
  const WID = [92, 72, 56, 42, 30, 20];
  const steps = NARROW.map((f, i) => `<figure class="step plate native" data-i="${i}" style="--w:${WID[i]}vw" data-rf="CAPTURE ${pad(i + 1)}/06"><div class="frame">${img(f, { alt: manifest.get(f)?.depicts || '', sizes: WID[i] + 'vw' })}</div><figcaption><span class="pn">DECK 01 // CAPTURE ${pad(i + 1)}/06</span><span>IMG: ${esc(credit(f))}</span></figcaption></figure>`).join('')
    + `<div class="step" data-i="6" style="--w:12vw"><div class="door"><span data-door>VAULT 07 // ACCESS WITHHELD</span></div><p class="micro" style="margin-top:8px">DECK 01 // VAULT 07</p></div>`;
  const body = `
<section class="chapter" aria-labelledby="h-s1"><div class="opener">${spine({ name: 'UESC MARATHON', pol: 'b', fileId: 'TC4-SP-01-000', ch: 'CH 01/03' })}<div class="field">
  ${shipHero('keyart/standard-keyart-16x9.jpg', [20, 0, 100, 58], 'Key art crop: a vast interior with a towering machine, figures dwarfed below.')}
  <div class="copyblock"><p class="micro">KEY ART // LOCATION UNCONFIRMED</p><h1 id="h-s1" data-fit data-max="112" data-min="33" data-lines="2">${esc(ship.ch1Copy.title)}</h1><p class="read">${esc(ship.ch1Copy.body)}</p>${quote(ship.ch1Copy.quote)}</div></div></div></section>
<section class="chapter" aria-labelledby="h-s2"><div class="opener" style="min-height:auto">${spine({ name: 'THE AIS', pol: 'b', fileId: 'TC4-SP-02-000', ch: 'CH 02/03', badgeTxt: 'COMMUNITY' })}<div class="field wrap" style="padding-top:8svh;padding-bottom:8svh">
  <h2 id="h-s2" class="wide h2" style="margin-bottom:28px">THE AIS</h2><div class="cards">${ais}</div></div></div></section>
<section class="chapter" aria-labelledby="h-s3"><div class="opener">${spine({ name: 'CRYO ARCHIVE', pol: 'b', fileId: 'TC4-SP-03-000', ch: 'CH 03/03' })}<div class="field">
  ${shipHero('environments/cryo-archive-07.jpg', null, manifest.get('environments/cryo-archive-07.jpg')?.depicts)}
  <div class="copyblock"><p class="micro">TC4-SP-03-001 // DECK 01</p><h2 id="h-s3" data-fit data-max="112" data-min="33" data-lines="2">${esc(ship.ch3Copy.title)}</h2><p class="read">${esc(ship.ch3Copy.body)}</p>${quote(ship.ch3Copy.quote)}</div></div></div>
  <div class="wrap sec"><div class="sec-h"><h2>VAULTS 01–06</h2><span class="micro">OPEN IN THE DOSSIER'S ORDER</span></div><div class="vaults">${ship.vaults.filter(v => v.n < 7).map(vault).join('')}</div></div>
  <div class="narrow" aria-label="The narrowing: six captures, each farther away, ending at vault 07"><a class="btn btn-sec skipn" href="#vault-7">[ SKIP TO VAULT 07 ]</a><div class="stage">${steps}<div class="gut"><p class="rdo">DECK 01</p></div></div></div>
  <div class="wrap sec" id="vault-7"><div class="sec-h"><h2>VAULT 07</h2><span class="micro">REQUIRES 01–06 AND THE DURANDAL RECORD</span></div>
  <div class="vaults" style="grid-template-columns:1fr">${vault(v7).replace('<div class="vault"', '<div class="vault" style="min-height:260px"')}</div>
  <noscript><p class="micro" style="margin-top:12px">SCRIPTS DISABLED: ALL VAULT RECORDS ARE SHOWN BELOW.</p><p class="read">${esc(v7.body)}</p></noscript>
  ${exfil('/ship/')}</div></section>`;
  pageHtml({ url: '/ship/', page: 'ship', title: 'The UESC Marathon', desc: 'The derelict colony ship above Tau Ceti IV, its AIs and its vaults.', body, drone: true, fx: '', out: 'ship/index.html' });
}

/* ═════════════ CODEX (E20) ═════════════ */
{
  const sorted = [...codex].sort((a, b) => a.title.localeCompare(b.title));
  const letters = [...new Set(sorted.map(e => e.title[0].toUpperCase()))];
  const tick = sorted.map(e => `<span class="unk" data-cx="${e.id}" data-title="${esc(e.title)}">ITEM: ░░░░</span>`).join('');
  const linkName = l => { const m = ORDER.find(o => o.u.replace(/^\/|\.html$|\/$/g, '') === l || o.u === '/' + l + '/'); return m ? m.n : l.toUpperCase(); };
  const linkUrl = l => l.includes('/') ? `/${l}.html` : `/${l}/`;
  const body = `<div class="ticker" aria-label="Codex index feed"><div class="tk">${tick}${tick}</div></div>
<section class="chapter"><div class="opener" style="min-height:auto">${spine({ name: 'CODEX', pol: 'b', fileId: 'TC4-CX-00-000', ch: 'CH 01/01' })}<div class="field wrap" style="padding-top:6svh">
  <h1 class="wide h2">CODEX</h1><p class="read" style="margin-top:14px">The archive carries over between wipes. These are its entries, graded by source.</p>
  <div class="cx-tools"><label class="vh" for="cx-q">Search the codex</label><input id="cx-q" type="search" placeholder="SEARCH  [ / ]" autocomplete="off">
    <div class="flt" role="group" aria-label="Filter by classification">${['ALL', 'OFFICIAL', 'REPORTED', 'COMMUNITY', 'SPECULATION'].map((f, i) => `<button type="button" data-f="${f}" aria-pressed="${i === 0}">${f}</button>`).join(' ')}</div>
    <span class="micro" id="cx-n">${pad(sorted.length, 3)} ENTRIES</span></div>
  <nav class="az" aria-label="Jump to letter">${letters.map(l => `<a href="#L-${l}">${l}</a>`).join('')}</nav>
  ${sorted.map((e, i) => { const first = i === 0 || sorted[i - 1].title[0].toUpperCase() !== e.title[0].toUpperCase();
    return `<article class="cxe" id="${e.id}" data-rec="${e.id}" data-badge="${e.badge}" data-s="${esc((e.title + ' ' + e.body).toUpperCase())}"${first ? ` data-letter="${e.title[0].toUpperCase()}"` : ''}>${first ? `<span id="L-${e.title[0].toUpperCase()}" class="vh">${e.title[0]}</span>` : ''}
      <div><p class="ih">ITEM: ${esc(e.title)} [${pad(i + 1, 3)}/${pad(sorted.length, 3)}]</p><p style="margin-top:8px">${badge(e.badge)}</p></div>
      <div><p class="terminal">${esc(e.body)}</p>${src(e.src)}${(e.linked || []).length ? `<p class="links">${e.linked.map(l => `<a href="${linkUrl(l)}">${esc(linkName(l))}</a>`).join('')}</p>` : ''}</div></article>`; }).join('')}
  ${exfil('/codex/')}</div></div></section>`;
  pageHtml({ url: '/codex/', page: 'codex', title: 'Codex', desc: 'Glossary of Tau Ceti IV: places, factions, AIs and terms, graded by source.', body, out: 'codex/index.html' });
}

/* ═════════════ ABOUT (A22) — written after all other pages so credits are complete ═════════════ */
function about() {
  const rows = [...used.keys()].sort().map(f => { const m = manifest.get(f) || {}; const link = m.page_url || m.source_url;
    return `<tr><td>${esc(f)}</td><td>${esc(m.credit || 'Bungie')}</td><td>${esc(m.tier || 'official')}</td><td>${link ? `<a href="${esc(link)}" rel="noopener">${esc(new URL(link).hostname)} ↗</a>` : '—'}</td></tr>`; }).join('');
  const body = `<section class="chapter"><div class="opener" style="min-height:auto">${spine({ name: 'SOURCES', pol: 'b', fileId: 'TC4-AB-00-000', ch: 'CH 01/01' })}<div class="field wrap" style="padding-top:6svh">
  <h1 class="wide h2">SOURCES, CREDITS, DISCLAIMER</h1>
  <div class="sec" style="padding-top:5svh"><p class="read">${DISCLAIMER}</p><p class="read">This dossier is a fan reconstruction. Classification badges show real-world canon status: ${badge('OFFICIAL')} Bungie's own words or images, ${badge('REPORTED')} press, ${badge('COMMUNITY')} fan wikis transcribing in-game text, ${badge('SPECULATION')} inference. Nothing here is endorsed by Bungie.</p>
  <p class="micro" style="margin-top:18px">${used.size} OFFICIAL IMAGES USED // EVERY ONE CREDITED BELOW</p></div>
  <div class="sec"><div class="sec-h"><h2>IMAGE CREDITS</h2><span class="micro">FROM ASSETS/OFFICIAL MANIFESTS</span></div>
  <div class="locker"><div class="tape t1" aria-hidden="true">${'-SOURCE'.repeat(30)}-</div><div class="tape t2" aria-hidden="true">${'-SOURCE'.repeat(30)}-</div><div class="tape t3" aria-hidden="true">${'-SOURCE'.repeat(30)}-</div><div class="tape t4" aria-hidden="true">${'-SOURCE'.repeat(30)}-</div>
  <div style="overflow-x:auto"><table class="credits"><thead><tr><th>FILE</th><th>CREDIT</th><th>TIER</th><th>SOURCE</th></tr></thead><tbody>${rows}</tbody></table></div></div></div>
  <div class="sec"><div class="sec-h"><h2>PROVENANCE LOG // MARKS WE DREW</h2></div><ul class="regions" style="grid-column:auto">${['TC4 mark: a square with a vertical slot (our own; not the Marathon keyhole)', '+ registration marks and corner nodes', 'L-bracket focus marks', '45° hatch tile (6px pitch)', 'Bayer 8×8 dither masks (X2, transfer)', 'The lamp tile (E11) and the 30,000-cell tile (E5)', 'Pixel-glyph strips: FNV-1a hashes of our own file IDs', 'Edge tape: our own words only'].map(t => `<li><span>${esc(t)}</span></li>`).join('')}</ul></div>
  <div class="sec"><div class="sec-h"><h2>RESEARCH</h2></div><p class="read">The style ruling, lore research and design documents behind this site live in the project's <span class="mono">docs/</span> folder (research files 00–13 and the design specification).</p></div>
  <div class="sec" id="removal"><div class="sec-h"><h2>REMOVAL</h2></div><p class="read">Rights holders can request removal of any image or excerpt. Open an issue at <a href="https://github.com/Sayandeep1013/tau-ceti-iv-dossier/issues" rel="noopener">github.com/Sayandeep1013/tau-ceti-iv-dossier/issues</a> and the material will be taken down.</p></div>
  <div class="sec"><div class="sec-h"><h2>LOCAL RECORD</h2></div><p class="read">This site stores what you have read (decrypted records, opened vaults, codex entries) in your browser only. Nothing is sent anywhere.</p><p style="margin-top:16px"><button class="btn btn-sec" id="purge" type="button">[ PURGE LOCAL RECORD ]</button></p></div>
  ${exfil('/about/')}</div></div></section>`;
  pageHtml({ url: '/about/', page: 'about', title: 'Sources', desc: 'Sources, image credits and the disclaimer for this unofficial Marathon fan site.', body, out: 'about/index.html' });
}

/* ═════════════ 404 (E21) ═════════════ */
pageHtml({ url: '/404.html', page: 'error', title: 'File not recovered', desc: 'File not recovered.', fx: 'scatter',
  body: `<section class="err"><div class="sc" aria-hidden="true"></div><h1 class="t">FILE NOT RECOVERED</h1><p class="m micro">TC4-ER-00-404 // [NOT RECOVERED]</p><a class="btn btn-nav" href="/">[ RETURN TO BRIEFING ]</a></section>`, out: '404.html' });

about();
fs.writeFileSync(path.join(CACHE, 'images.json'), JSON.stringify([...jobs.values()], null, 1));
console.log(`built ${pages.length} pages; ${used.size} distinct images, ${jobs.size} image jobs`);
