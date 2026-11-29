// Validate dossier files against src/data/dossiers/SCHEMA.md.
// Usage: node tools/check-dossier.mjs [cat/id ...]   (no args = every dossier on disk)
// Exit 0 = valid; 1 = errors (printed). Warnings do not fail.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OFF = path.join(ROOT, 'assets', 'official');
const manifest = new Map();
for (const m of ['manifest.json', 'manifest-refs.json']) {
  const j = JSON.parse(fs.readFileSync(path.join(OFF, m), 'utf8'));
  for (const e of (Array.isArray(j) ? j : j.items || [])) manifest.set(e.file, e);
}
const dimsFile = path.join(ROOT, 'tools', '.cache', 'dims.json');
const dims = fs.existsSync(dimsFile) ? JSON.parse(fs.readFileSync(dimsFile, 'utf8')) : {};
const imp = async f => (await import('file://' + f.replace(/\\/g, '/') + '?t=' + Date.now())).default;
const lists = {
  zones: (await imp(path.join(ROOT, 'src/data/zones.mjs'))).map(e => e.id),
  shells: (await imp(path.join(ROOT, 'src/data/shells.mjs'))).map(e => e.id),
  factions: (await imp(path.join(ROOT, 'src/data/factions.mjs'))).map(e => e.id)
};
const codexIds = (await imp(path.join(ROOT, 'src/data/codex.mjs'))).map(e => e.id);
const BADGES = new Set(['OFFICIAL', 'REPORTED', 'COMMUNITY', 'SPECULATION', 'DATA PENDING']);
const TYPES = { brief: ['paras'], style: ['image', 'pins'], details: ['file', 'items'], gallery: ['layout', 'plates'], compare: ['a', 'b'], palette: ['groups'], spec: ['rows'], timeline: ['rows'], quotes: ['items'], notes: ['items'], gate: ['body', 'badge'], related: ['items'] };

let targets = process.argv.slice(2);
if (!targets.length) for (const c of Object.keys(lists)) { const d = path.join(ROOT, 'src/data/dossiers', c); if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) if (f.endsWith('.mjs')) targets.push(c + '/' + f.replace('.mjs', '')); }

let failed = false;
for (const t of targets) {
  const [cat, id] = t.split('/');
  const errs = [], warns = [];
  const E = m => errs.push(m), W = m => warns.push(m);
  const file = path.join(ROOT, 'src/data/dossiers', cat, id + '.mjs');
  if (!lists[cat]) { E(`unknown category ${cat}`); }
  else if (!lists[cat].includes(id)) E(`id ${id} is not in src/data/${cat}.mjs`);
  let d;
  try { d = await imp(file); } catch (e) { E('cannot import: ' + e.message); }
  const checkImg = (f, crop, where) => {
    if (!f) return E(`${where}: missing file`);
    if (!manifest.has(f)) return E(`${where}: ${f} is not in the manifests`);
    if (!fs.existsSync(path.join(OFF, f))) return E(`${where}: ${f} missing on disk`);
    if (crop) {
      if (!Array.isArray(crop) || crop.length !== 4 || crop.some(v => typeof v !== 'number' || v < 0 || v > 100) || crop[0] >= crop[2] || crop[1] >= crop[3]) return E(`${where}: bad crop ${JSON.stringify(crop)}`);
      const wh = dims[f];
      if (wh) { const pw = wh[0] * (crop[2] - crop[0]) / 100; if (pw < 480) E(`${where}: crop is only ${Math.round(pw)}px wide (min 480)`); }
      if (/ref-artblast-/.test(f) && crop[3] > 94) E(`${where}: artblast crop must keep y1 <= 94`);
    }
  };
  const checkBadge = (b, where, required = true) => { if (b == null) { if (required) E(`${where}: missing badge`); return; } if (!BADGES.has(b)) E(`${where}: bad badge ${b}`); };
  const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
  const upper = (s, where) => { if (s && s !== s.toUpperCase()) E(`${where}: title/kicker must be UPPER CASE`); };
  if (d) {
    if (d.lede) { if (!d.lede.text) E('lede: missing text'); else if (words(d.lede.text) > 45) E(`lede: ${words(d.lede.text)} words (max 45)`); if (d.lede.badge) checkBadge(d.lede.badge, 'lede'); }
    else W('no lede');
    const S = d.sections || [];
    if (S.length < 6) W(`only ${S.length} sections (aim 6–10)`); if (S.length > 12) E(`${S.length} sections (max 12)`);
    let nq = 0; const seenTypes = {};
    S.forEach((s, i) => {
      const w = `s${i + 1}(${s.type})`;
      if (!TYPES[s.type]) return E(`${w}: unknown type`);
      for (const k of TYPES[s.type]) if (s[k] == null) E(`${w}: missing ${k}`);
      if (!s.title) E(`${w}: missing title`); else { upper(s.title, w); if (s.title.length > 28) E(`${w}: title over 28 chars`); }
      upper(s.kicker, w + ' kicker');
      seenTypes[s.type] = (seenTypes[s.type] || 0) + 1;
      switch (s.type) {
        case 'brief': (s.paras || []).forEach((p, j) => { if (!p.text) E(`${w} para ${j}: no text`); const n = words(p.text); if (n > 130) E(`${w} para ${j}: ${n} words (max 130)`); if (p.badge) checkBadge(p.badge, `${w} para ${j}`); else W(`${w} para ${j}: no badge`); }); if (s.lede && words(s.lede) > 8) E(`${w}: lede over 8 words`); break;
        case 'style': checkImg(s.image?.file, s.image?.crop, w); if (!s.image?.alt) W(`${w}: no alt`); if ((s.pins || []).length < 3 || s.pins.length > 6) E(`${w}: needs 3–6 pins`); (s.pins || []).forEach((p, j) => { if (!(p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100)) E(`${w} pin ${j}: x/y out of 0–100`); if (!p.label || !p.note) E(`${w} pin ${j}: needs label and note`); }); break;
        case 'details': (s.items || []).forEach((it, j) => checkImg(s.file, it.crop, `${w} item ${j}`)); if ((s.items || []).length < 2 || s.items.length > 4) E(`${w}: needs 2–4 items`); (s.items || []).forEach((it, j) => { if (!it.crop) E(`${w} item ${j}: needs a crop`); if (!it.caption) E(`${w} item ${j}: needs a caption`); }); break;
        case 'gallery': if (!['pair', 'triptych', 'wide', 'strip'].includes(s.layout)) E(`${w}: bad layout`); (s.plates || []).forEach((p, j) => { checkImg(p.file, p.crop, `${w} plate ${j}`); if (!p.alt) W(`${w} plate ${j}: no alt`); }); { const n = (s.plates || []).length, want = { pair: [2, 2], triptych: [3, 3], wide: [1, 1], strip: [4, 8] }[s.layout]; if (want && (n < want[0] || n > want[1])) E(`${w}: ${s.layout} wants ${want.join('–')} plates, has ${n}`); } break;
        case 'compare': for (const k of ['a', 'b']) { checkImg(s[k]?.file, s[k]?.crop, `${w}.${k}`); if (!s[k]?.label) E(`${w}.${k}: needs label`); } break;
        case 'palette': (s.groups || []).forEach((g, j) => { checkImg(g.file, null, `${w} group ${j}`); if (!Array.isArray(g.hexes) || g.hexes.length < 5 || g.hexes.length > 7) E(`${w} group ${j}: needs 5–7 hexes`); (g.hexes || []).forEach(h => { if (!/^#[0-9A-F]{6}$/.test(h)) E(`${w} group ${j}: bad hex ${h} (use #RRGGBB upper case)`); }); }); break;
        case 'spec': case 'timeline': (s.rows || []).forEach((r, j) => checkBadge(r.badge, `${w} row ${j}`)); break;
        case 'quotes': (s.items || []).forEach((q, j) => { nq++; if (words(q.quote) > 25) E(`${w} quote ${j}: ${words(q.quote)} words (max 25)`); if (!q.src) E(`${w} quote ${j}: no src`); checkBadge(q.badge, `${w} quote ${j}`); }); break;
        case 'notes': (s.items || []).forEach((c, j) => { if (!c.title || !c.body) E(`${w} item ${j}: needs title and body`); checkBadge(c.badge, `${w} item ${j}`); }); break;
        case 'gate': checkBadge(s.badge, w); break;
        case 'related': (s.items || []).forEach((r, j) => {
          const h = r.href || ''; let ok = false;
          let m;
          if ((m = h.match(/^\/(shells|zones|factions)\/([a-z-]+)\.html$/))) ok = lists[m[1]].includes(m[2]);
          else if ((m = h.match(/^\/codex\/#([a-z0-9-]+)$/))) ok = codexIds.includes(m[1]);
          else ok = ['/story/', '/ship/', '/codex/', '/zones/', '/shells/', '/factions/'].includes(h);
          if (!ok) E(`${w} item ${j}: dead link ${h}`);
        }); break;
      }
    });
    if (nq > 4) E(`${nq} quotes in total (max 4)`);
    if (!seenTypes.style && !seenTypes.details) E('needs at least one style or details section (style study is the point)');
  }
  if (errs.length) failed = true;
  console.log(`${errs.length ? 'FAIL' : 'OK  '} ${t}${errs.length ? '\n  - ' + errs.join('\n  - ') : ''}${warns.length ? '\n  ~ ' + warns.join('\n  ~ ') : ''}`);
}
process.exit(failed ? 1 : 0);
