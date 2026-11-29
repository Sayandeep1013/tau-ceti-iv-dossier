# Content data schema (src/data/*.mjs)

The build (`tools/build.mjs`) reads these ES modules and generates every page. Each file has `export default` with the shape below. All strings are plain text (no HTML) unless the field name ends in `Html`.

## Rules for every string

**Copy rules** (docs/DESIGN-SPEC.md §10):
- Voice is clinical and bureaucratic. Caps for labels and titles; sentence case for `body`.
- Never invent lore. Paraphrase anything that isn't quoted.
- **Quotes** go in `quote` fields only. Keep them short, ≤ 30 words, and always pair them with `src` + `badge`.
- **Paraphrase** never takes quotation marks.

**Badges and sources:**
- `badge` is one of `OFFICIAL`, `REPORTED`, `COMMUNITY`, `SPECULATION`, `DATA PENDING`.
- `src` is a short source line without the "SRC:" prefix, e.g. `BUNGIE / CRYO ARCHIVE OVERVIEW` or `MARATHONWIKI / LORE:TIMELINE`.

**Images:**
- `file` is a path relative to `assets/official/`. It **must exist** and have a manifest entry.
- `focal` is `[x%, y%]`.
- `alt` describes what the image shows.

**IDs:**
- File IDs follow `TC4-<CODE>-<NN>-<NNN>` (DESIGN-SPEC §10).
- Use `---` for NNN on pending records.

## shells.mjs: `export default [Shell, …]`, in roster order

Roster order: destroyer, assassin, recon, vandal, thief, triage, sentinel, bishop, rook. Rook is last; it is a FRAME.

```js
{
  id: 'destroyer', name: 'DESTROYER', fileId: 'TC4-SH-01-000',
  frame: false,                 // true only for rook
  pending: false,               // true only for bishop (kit unrevealed)
  archetype: 'COMBAT SPECIALIST',
  tagline: { quote: 'Initiating consciousness transfer to DESTROYER SHELL. ///// ARCHETYPE: COMBAT SPECIALIST', src: 'BUNGIE / DESTROYER CINEMATIC', badge: 'OFFICIAL' },
  spot: '#0A1F6F', ink: '#FFFFFF',          // DESIGN-SPEC §3.2
  hero: { file, focal: [67, 15], alt },     // DESIGN-SPEC §6.2. Bishop: hero null, plus splash {file, alt}
  bioart: { file, alt },
  captures: [ { file, alt, caption, crop?: [x0, y0, x1, y1] } ],  // §6.2; crop in %, only where §6.1/6.2 says so
  idConfidence: 'confirmed' | '~85%' | …,   // §6.2 ID column
  threat: { quote, src, badge: 'COMMUNITY', fileRef: 'in-game file id if known, else null' },  // short excerpt from the UESC bio
  kit: [ { k: 'PRIME', v: 'Search and Destroy', badge }, { k: 'TACTICAL', … }, { k: 'TRAIT', … }, … ],
  livery: ['#591E0C', … 7 values], liverySrc: 'runners/destroyer-runner-blog-01.jpg',  // DESIGN-SPEC §3.8
  motif: 'destroyer'            // = id
}
```

## factions.mjs: `export default [Faction, …]`

Order: cyberacme, nucaloric, traxus, mida, arachne, sekiguchi, uesc (UESC last; it is the opposing force).

```js
{
  id: 'traxus', name: 'TRAXUS', short: 'TRAXUS', fullName: 'Traxus OffWorld Industries', fileId: 'TC4-FX-03-000',
  opposing: false,                          // true only for uesc
  spot, ink,                                // §3.2
  agent: { name: 'VULCAN', badge: 'COMMUNITY', file: 'factions/ref-wiki-agent-traxus.png', alt },  // uesc: null
  icon: { file: 'factions/ref-wiki-logo-traxus.png', alt } | null,
  plate: { file, alt, caption } | null,     // §6.1 world plate; uesc: the towers plate as its strip
  plates: [ … ],                            // uesc extra plates per §6.1, else []
  dossier: [
    { title: 'WHAT IT IS',     body, badge, src },
    { title: 'WHAT IT WANTS',  body, badge, src },
    { title: 'WHAT IT TRADES', body, badge, src }
  ],
  quote: { quote, src, badge } | null       // optional short official line
}
```

## zones.mjs: `export default [Zone, …]`

Order: perimeter (01), dire-marsh (02), outpost (03), cryo-archive (04).

```js
{
  id: 'dire-marsh', name: 'DIRE MARSH', num: '02', fileId: 'TC4-ZN-02-000',
  blurb: { quote, src, badge },             // official explorer text, short
  states: [                                 // 1 state for outpost/cryo; 2 for perimeter (launch, symbiosis) and dire marsh (day, night)
    { key: 'day', label: 'DAY', spot, ink, hero: { file, focal, alt } | null, opener: [ plates ] | null,
      plates: [ { file, alt, caption } ], livery: [7 hex], liverySrc, pending: false }
  ],
  regions: [ { name: 'REGION NAME', note: 'short note', badge } ],
  atmosphere: [ { k: 'LIGHTING', v: '…' }, { k: 'WEATHER', v: '…' }, { k: 'THREAT', v: '…' } ],
  quarantine: { quote, src, badge } | null, // dire marsh only (E12)
  records: [ 'codex-entry-id', … ]          // ids in codex.mjs
}
```

## timeline.mjs: `export default { acts: [Act ×4], finale }`

```js
{ acts: [ {
    n: 1, key: 'arrival', title: 'ARRIVAL', fileId: 'TC4-ST-01-000',
    rows: [ { year: '2472', event: 'Paraphrased event', badge, src } ],  // from research/06 §2. Act 2 rows hatched (COMMUNITY)
    cards: [ { fileId, title, body, badge, sources: ['…'] } ],           // 2–3 dossier cards per act
    gates: [ { id: 'gate-durandal-teaser', title: 'DURANDAL', body, badge, src } ]  // spoiler teasers, Acts 1–3 only, short
  } ],
  interval: { from: 2827, to: 2872 },       // E8: last Act 2 row year, first Act 3 row year
  finale: { file: 'environments/s2-nightfall-02.jpg', alt }
}
```

## codex.mjs: `export default [Entry, …]`

```js
{ id: 'new-cascadia', title: 'NEW CASCADIA', body: 'mono terminal text, 1–4 sentences', badge, src, linked: ['story', 'zones/perimeter'] }
```

Include ≥ 30 entries: places, factions, AIs, the Anomaly, Pfhor, S'pht, WEAVEworms, ONI, shells (as concepts), Codex itself, exfil, the wipe, Symbiosis (pending), and so on.

## ship.mjs: `export default Ship`

```js
{
  ais: [ { id: 'leela', name: 'LEELA', body, badge, src }, { id: 'durandal', name: 'DURANDAL', gated: true, body, badge, src }, { id: 'tycho', … } ],
  durandalMessage: { quote: 'SOMEWHERE IN THE HEAVENS, THEY ARE WAITING.', src: 'OPENING CUTSCENE (VIA MARATHONWIKI)', badge: 'COMMUNITY' },
  vaults: [ { n: 1, title: 'VAULT 01', body, badge, src } … 7 ],   // vault 07 body: what is known (an entity the UESC fears), badged
  ch1Copy: { title, body, quote? }, ch3Copy: { title, body, quote? }
}
```
