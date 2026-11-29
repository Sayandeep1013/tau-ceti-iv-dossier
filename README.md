# TAU CETI IV // RECOVERED DOSSIER

An unofficial, non-commercial fan lore site for Bungie's **Marathon** (2026), built from official released imagery. The site tells the story through composition rather than effects: a colony of 30,000 went silent, a century passed, and the silence is being looted.

> Unofficial fan site. Not affiliated with or endorsed by Bungie, Inc. Game images and lore excerpts © Bungie, Inc., used for non-commercial fan purposes.

## Run it

```bash
node tools/build.mjs                  # generate all pages from src/data
python -I tools/derive-images.py      # AVIF/WebP derivatives into assets/img (skips existing)
python -m http.server 5180            # serve from the repo root, then open http://127.0.0.1:5180/
```

- Pages use root-absolute paths (`/assets/...`), so serve the repo root as the site root.
- Rebuild after any change to `src/data/` or `tools/build.mjs`.
- Run `python -I tools/make-masks.py` only if you change the procedural tiles.
- **Dossiers.** Each zone, shell and faction page has a long-form dossier in `src/data/dossiers/<cat>/<id>.mjs`: lore, a pinned style study, detail crops, measured palettes, comparisons, field notes, a timeline and links.
  - The format is in `src/data/dossiers/SCHEMA.md`.
  - Check a file with `node tools/check-dossier.mjs [cat/id]`.
  - Preview pin and crop placement with `python -I tools/pin-preview.py <file> <out.png> --pins x,y;… --boxes x0,y0,x1,y1;…`.
- CSS and JS links carry a content hash (`?v=`), so browsers pick up each rebuild.

## Live site and deploy

**Live:** https://sayandeep1013.github.io/tau-ceti-iv-dossier/. GitHub Pages serves the `gh-pages` branch.

```bash
node tools/deploy.mjs                 # builds dist/ with the /tau-ceti-iv-dossier base path and copies only served assets
cd dist && git add -A && git commit -m "Deploy" && git push origin gh-pages
```

- `dist/` is a checkout of the `gh-pages` branch and is ignored on `main`.
- Local preview is unchanged: plain `node tools/build.mjs` builds root-served pages.
- **Rebuilds need the masters.** The full-resolution official masters in `assets/official/` are not in the repo; only their manifests and credits are. Pages are rebuilt locally where the masters exist, and the derived `assets/img/` files are committed.

## Layout

```
index.html, story/, zones/, shells/, factions/, ship/, codex/, about/, 404.html   ← generated pages (do not hand-edit)
src/data/            content: shells, factions, zones, timeline, codex, ship (+ SCHEMA.md)
assets/css/site.css  all styles: tokens, templates, motion (stepped, no fades), reduced-motion
assets/js/           boot-inline.js (inlined into <head>), core.js, fx/lamp.js, fx/scatter.js
assets/masks/        our procedural tiles: Bayer dither states, lamp, 30,000-cell tile, hatch, 404 fallback
assets/img/          derived web images (generated)
assets/official/     official Bungie masters + manifest.json / manifest-refs.json (credits)
tools/               build.mjs, derive-images.py, make-masks.py, contact.py (QA sheets), measure/ (style measurements)
docs/                design spec, experience direction, motion plan, research 00–13, reviews
archive/legacy-site/ the earlier procedural prototype, kept for reference
```

## What is on the site

| Page | Signature (docs/EXPERIENCE-DIRECTION.md) |
|---|---|
| Briefing | **Cold open.** Black, a typed file ID, a small far planet, a giant `30,000 COLONISTS.` and a micro `ONE SILENCE.`. After you decrypt Durandal on the Ship page, the next session opens with his line |
| Story | **The 30,000 block and its empty outline.** Then the missing pre-fall picture, and a record that thins (Act 2) and floods back (Act 3). **The interval:** 45 years of black at 5svh per year |
| Zones | Toggles that change the record's health. On Dire Marsh at night, **the lamp**: plates stay dark until you inspect them |
| Shells | Bungie's own boot line typed above a measured title-block header, one motif per shell, and Rook set apart as a frame |
| Factions | **The lineup:** six agent strips butted into one wall, then the UESC, which breaks the format |
| Ship | A frozen feed (no grain), blast-door shutters, then **the narrowing**: six captures, each smaller, ending at the vault 07 door. Vault 07 opens only after vaults 01–06 and the Durandal decrypt |
| Codex | 52 graded entries, search (`/`), filters, and a ticker that hatches what you haven't opened |
| 404 | The dead file scatters into square fragments you can knock around |

**Global behaviour**
- **Page change:** a cross-document View Transition, Bayer dither out, an acid handshake, then print in bottom to top. Zone↔zone and faction↔faction moves keep the spine.
- **Rangefinder cursor:** labels what it is over.
- **Opt-in synthesised sound:** toggle with `M`.

**Reading state** stays in `localStorage` only; you can clear it from About.

## Accessibility and fallbacks

| Condition | Behaviour |
|---|---|
| Reduced motion | Every animation is removed and every feature still works |
| No JavaScript | All content is visible; spoiler gates become native `<details>` |
| Keyboard | `/` search, `←`/`→` previous/next file, `D` decrypt, `M` sound, `Esc` skip |

## Before publishing

- **Removal contact.** Requests go to the repo's GitHub Issues (set in `tools/build.mjs`, About page).
- **Re-check after 2026-12-08 (Symbiosis).** Bishop's kit and the Act 4 and Perimeter-Symbiosis copy are marked `[DATA PENDING]`.
