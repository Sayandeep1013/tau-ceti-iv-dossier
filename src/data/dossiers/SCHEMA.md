# Dossier files

One file per entry: `src/data/dossiers/<zones|shells|factions>/<id>.mjs`. The `id` must match the entry's `id` in `src/data/<cat>.mjs`.

`tools/build.mjs` renders the dossier on the entry's page:
- **Shells:** below FIELD CAPTURES.
- **Zones:** below REGIONS / ATMOSPHERE.
- **Factions:** below DOSSIER / WORLD PLATES.

Validate a file with `node tools/check-dossier.mjs <cat>/<id>`, then build with `node tools/build.mjs`.

```js
export default {
  lede: { kicker: 'FILE SUMMARY', text: 'One or two sentences, max 45 words.', src: 'BUNGIE / …', badge: 'OFFICIAL' },
  sections: [ /* 6–10 sections, from the types below */ ]
};
```

## Rules (binding)

1. **Images.** Use only files listed in `assets/official/manifest.json` or `assets/official/manifest-refs.json`, with paths as written there (for example `runners/ref-wiki-bioart-thief.png`). Never download, generate or draw images.
   - **Crops** are `[x0, y0, x1, y1]` in percent of the source.
   - A crop must be at least 480 source pixels wide; the validator checks this.
   - For `ref-artblast-*` files, keep `y1 ≤ 94`, because the bottom 6% carries a watermark.
2. **Badges.** Every fact carries a badge:
   - `OFFICIAL`: Bungie's own words or images.
   - `REPORTED`: press.
   - `COMMUNITY`: fan wikis transcribing in-game text.
   - `SPECULATION`: inference, labelled as such.
   - `DATA PENDING`: due after 2026-12-08.

   `src` is an upper-case citation, for example `BUNGIE / MARATHONTHEGAME.COM`, `FANDOM WIKI / RUNNERS`, `IGN / 2026-03-04`. Never invent a source.
3. **Copyright.**
   - Write in your own words.
   - A `quotes` item is at most 25 words, the shortest excerpt that makes the point. No more than 4 quotes per dossier.
   - Never paste long passages from Bungie, wikis or press.
4. **Voice.** These are recovered UESC case files: terse, factual and declarative.
   - Section titles are short UPPER-CASE labels (`PAINT AND MATERIAL`, `KIT IN THE FIELD`), never marketing copy.
   - No exclamation marks, no "iconic", no "stunning".
   - Write in sentence case, in English.
5. **Style study is the point.** Every dossier explores the entry's own visual language using its official images:
   - its palette;
   - its silhouette and helmet or visor geometry;
   - its graphic marks (numbers, glyphs, stencils, logos);
   - its materials (gloss, matte, cloth, chrome, organic);
   - how its light and colour behave.

   Point at real, visible things in the images. A note must be checkable by looking at the plate.
6. **No repetition.** Do not repeat what the page already shows: the hero, the existing captures, plates, kit and threat quote listed in `src/data/<cat>.mjs`. Reusing an already-used image is fine only inside `details` or `style`, where you zoom into it to show something new.
7. **Pins.** `x` and `y` are percentages of the displayed image, *after* any crop. Place each pin on the thing its note describes; open the image and check. Use 3–6 pins.

## Section types

Every section has `type`, `title` (UPPER CASE, at most 28 characters) and an optional `kicker` (micro label, UPPER CASE).

| type | fields | renders as |
|---|---|---|
| `brief` | `lede` (≤ 8 words, shown in a spot-colour slab), `paras: [{ text, src?, badge? }]` (2–5 paragraphs, 40–110 words each) | Long-form lore prose |
| `style` | `image: { file, crop?, alt, caption? }`, `pins: [{ x, y, label, note }]` (3–6), `notes?: [{ k, v }]` | One large official image with numbered square pins, plus a callout list |
| `details` | `file`, `items: [{ crop, caption, note?, ratio? }]` (3–4; ratio default `'1/1'`) | Zoomed crops of one image: materials, marks, gear |
| `gallery` | `layout: 'pair' \| 'triptych' \| 'wide' \| 'strip'`, `plates: [{ file, crop?, caption, alt }]`, `note?` | Image plates. Pair is 2 plates, triptych 3, wide 1, strip 4–8 tall cropped tiles |
| `compare` | `a: { file, crop?, caption, label, alt }`, `b: { … }`, `note` | Side-by-side (default vs skin, day vs night, concept vs in-game) |
| `palette` | `groups: [{ label, file, hexes: [5–7 '#RRGGBB'], note? }]` | Measured swatches. Hexes must come from `python -I tools/measure/dominant.py assets/official/<file>[@x0,y0,x1,y1]` or the manifest's `palette` field, never invented |
| `spec` | `rows: [{ k, v, badge }]` | Pale spec sheet |
| `timeline` | `rows: [{ when, text, src, badge }]` | Dated rows (release history, lore chronology) |
| `quotes` | `items: [{ quote, src, badge }]` (≤ 25 words each) | Pull quotes |
| `notes` | `items: [{ kicker?, title, body, src?, badge }]` (2–6) | Field-note cards |
| `gate` | `gateTitle`, `body`, `src`, `badge` | Spoiler record, revealed on DECRYPT |
| `related` | `items: [{ href, label, kicker?, note? }]` | Links to other files: `/shells/<id>.html`, `/zones/<id>.html`, `/factions/<id>.html`, `/codex/#<id>`, `/story/`, `/ship/` |

## A good dossier, in shape

```
lede      1–2 sentence case summary
brief     WHO / WHAT IT IS: lore, 3–4 paragraphs, graded
style     the signature image, pinned: helmet, marks, material, light
details   3–4 zoomed crops: graphic marks, material, gear
palette   2 groups: default vs a variant (skin, night, season)
compare   default vs variant, or concept vs in-game
notes     in the field: how it plays or behaves (graded)
timeline  appearances: reveal, cinematic, season, skins
related   3–5 linked files
```

Vary the order and the selection per entry; siblings must not read as copies.
