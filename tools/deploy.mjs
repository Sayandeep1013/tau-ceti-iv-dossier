// Build the GitHub Pages copy of the site into dist/ (pushed to the gh-pages branch).
// Usage: node tools/deploy.mjs [/base-path]      default base: /tau-ceti-iv-dossier
// Local preview stays root-served: plain `node tools/build.mjs` is unaffected.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.argv[2] || '/tau-ceti-iv-dossier';
const DIST = path.join(ROOT, 'dist');

// keep dist/.git (the gh-pages checkout) but clear everything else
if (fs.existsSync(DIST)) for (const f of fs.readdirSync(DIST)) if (f !== '.git') fs.rmSync(path.join(DIST, f), { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

execFileSync('node', [path.join(ROOT, 'tools', 'build.mjs')], { stdio: 'inherit', env: { ...process.env, SITE_BASE: BASE, SITE_OUT: 'dist' } });

// only what the pages serve: no official masters, no docs, no tools
for (const d of ['assets/css', 'assets/js', 'assets/masks', 'assets/img']) fs.cpSync(path.join(ROOT, d), path.join(DIST, d), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'favicon.svg'), path.join(DIST, 'favicon.svg'));
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');

// sanity: no root-absolute site URL may survive without the base
const bad = [];
const walk = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.name === '.git') continue; if (f.isDirectory()) walk(p); else if (f.name.endsWith('.html')) { const h = fs.readFileSync(p, 'utf8'); const m = h.match(new RegExp(`(?:href|src|srcset|data-next|data-prev)="/(?!/|${BASE.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/)`, 'g')); if (m) bad.push(`${path.relative(DIST, p)}: ${m.length}`); } } };
walk(DIST);
if (bad.length) { console.error('Unprefixed root URLs:\n' + bad.join('\n')); process.exit(1); }
console.log(`dist ready for base ${BASE}`);
