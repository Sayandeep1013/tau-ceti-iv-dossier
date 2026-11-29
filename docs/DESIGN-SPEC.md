# TAU CETI IV // RECOVERED DOSSIER: design specification

An unofficial, non-commercial lore site for Marathon (Bungie, 2026). It tells the synopsis and the lore through Marathon's own visual system, using **official released imagery**.

The style ruling, covering what the style is and why, is `research/00-MARATHON-ART-STYLE.md`. The evidence behind it is in `research/01`–`09`. **This document holds the binding site rules.**

**Version 1.5**, 2026-11-29. v1.4 followed critical reviews 1–4 and deliberately reduced the number of interacting rules. v1.5 applies the round-5 findings; those fixes have not been re-reviewed.

**Pending amendments.** `EXPERIENCE-DIRECTION.md` v2.1 §8 lists amendments A1–A28, and its §9 audits each against the rules here (clause → test → result) and lists five items still open. Where they conflict with this document, they win. Phase 0 of `MOTION-IMPLEMENTATION-PLAN.md` merges them here as v1.6 and rebuilds §16.

**Structure.**
- **§3** states every global rule once, each with an ID: C\*, T\*, L\*, M\*, X\*.
- **§4–§15** apply those rules.
- **§16** audits every rule ID in §3 against every template. Each cell cites the section it summarises.

---

## 0. Decisions

| # | Decision | Reason |
|---|---|---|
| D1 | **Official imagery is the primary art.** Procedural graphics are limited to the §3.6 treatments (X1–X6), our own marks (§5.3) and our icons (§5.5). | User brief; 00 §1 |
| D2 | **We follow the shipped look:** a dark base with a graphic "product" layer on top. | 00 §14; 02 §3 |
| D3 | **We use the official acid `#C0FE04` exactly.** | Fidelity. We stay distinct from Bungie through masthead, disclaimer and layout (§12). |
| D4 | **We use our own masthead and TC4 mark.** Bungie's marks appear only inside official images. | Bungie IP guidance; 00 guardrail 2 |
| D5 | **We use open-licence stand-ins** for the game's three type voices. | 03 §9; 07 §3.2 |
| D6 | **The serif is the name voice.** Durandal speaks only in the Codex terminal voice. | 03 §4–5 |
| D7 | **Static site, no framework.** | Matches the repo |
| D8 | **Sound is opt-in and synthesised.** | 08 §7 |
| D9 | **Bishop and Symbiosis content is marked `[DATA PENDING 2026-12-08]`.** | 05 §2.9 |
| D10 | **The home hero is the dark Nightfall key art.** The pale Steam hero is the alternate. This reverses 09 §6 row 1. | D2 |
| D11 | **April 2025 reveal key art is allowed.** Closed-alpha footage and in-game textures are banned. | The key art is still in the current press room; the plagiarism concerned alpha textures (02 §4). |
| D12 | **Acid is only a state colour and spine ink.** The page's surface colour is `--spot`. | In-game lime marks run, commit and success only (09 §4). |
| D13 | **1920px sources may be full-bleed heroes** where nothing larger exists (Perimeter launch, Outpost). They are served at native width at most. | 09 §7 |
| D14 | **Shell names are set in the serif**, as in in-game Shell Select. | 03 §4 |
| D15 | **Shell pages use the measured cinematic-thumbnail grid.** | 09 §1d |
| D16 | **Official bio art is shown as-is**, with no added overlays. | It already carries Bungie's scan grid. |
| D17 | **No text is ever placed directly on a photograph.** Copy sits on solid `--void` or `--panel` blocks. Solid blocks may overlap images in exactly two ways: (i) a hero copy block may overlap the hero's bottom edge by up to 25% of the hero's height; (ii) the Exfil band is centred over the Story finale image; (iii) the media cursor (§5.4), a solid `--void` box with a 1px ring, may pass over plates and heroes. | Removes all dependence on crop-sensitive "quiet cell" measurements (review round 4). The measured cells stay in 09 §6 as reference only. |
| D18 | **Exactly two kinds of acid control exist:** BEGIN DEBRIEF (Briefing only) and the Exfil band (every other page except 404). DECRYPT and vault controls are near-white nav buttons. | Makes "one acid control per viewport" true by construction. |
| D19 | **The Briefing has no Exfil band.** Its entry grid closes the page. | D18: BEGIN DEBRIEF is its acid control. |

---

## 1. Concept

**The reader is an analyst opening a recovered field dossier on Tau Ceti IV.** The site is the dossier:
- fragmentary records with file IDs;
- a classification badge on every claim;
- official imagery shown as captured plates;
- an up-front admission of unreliability, as on the official site: "Accuracy is not guaranteed" (06 §7).

**Narrative arc.** The Story page's chrome degrades act by act (§3.7). Official images are never touched.

**The one memorable thing: the spine.** A full-height slab, 20% of the viewport width (the launch key-art proportion, 09 §1a), whose name reads top to bottom. Shell pages express the same idea through their thumbnail title block (D15).

---

## 2. Information architecture

```
/                 Briefing                                         §4.1
/story/           Story: Acts 1–4, then the finale                 §4.2
/zones/           Zone index                                       §4.6
  perimeter dire-marsh outpost cryo-archive  (.html)               §4.3
/shells/          Shell index                                      §4.6
  destroyer assassin recon vandal thief triage rook sentinel bishop §4.4
/factions/        Faction index                                    §4.6
  cyberacme nucaloric traxus mida arachne sekiguchi uesc           §4.5
/ship/            The UESC Marathon, its AIs, Durandal             §4.7
/codex/           Glossary                                         §4.8
/about/           Sources, credits, provenance, disclaimer         §4.9
/404.html         Lost-data page                                   §4.10
```

**Navigation**
- **Top bar:** fixed, 60px. It holds the TC4 mark and title; STORY / ZONES / SHELLS / FACTIONS / SHIP / CODEX; and the sound toggle.
- **Below 1024px:** a full-screen menu.

**Reading order**, which drives each Exfil band's previous and next links:
1. Briefing
2. Story
3. Zone index, then each zone
4. Shell index, then each shell
5. Faction index, then each faction
6. Ship
7. Codex
8. About. About's Exfil band links "next" back to the Briefing.

**Data**
- Content lives in `js/data/{zones,shells,factions,timeline,codex,images}.js`.
- Pages are generated by `tools/gen-pages.mjs`.
- Every record carries `{ id, fileId, classification, sources[] }`.
- Every image carries `{ file, focal: {x, y}, credit }`. Credits come from the manifests (§12).

---

## 3. Global rules and tokens

### 3.1 Colour

```css
:root {
  --void:#000000; --panel:#131316; --surface:#1C1C1C; --surface-2:#30323A;
  --fg:#FFFFFF; --fg-nav:#E5E5E5; --fg-muted:#8A8A8A; --fg-faint:#717171;
  --line:rgb(255 255 255 / .20); --line-strong:rgb(255 255 255 / .45);
  --pale:#D4DDE8; --pale-ink:#000000; --pale-muted:#555555;
  --acid:#C0FE04; --violet:#5200FF; --error:#F24723;
  --spot:#000000; --spot-ink:#FFFFFF;        /* set per chapter from §3.2 */
}
```

**Sources.**
- Official CSS: `#000`, `#FFF`, `#717171`, `#1C1C1C`, `#C0FE04`, `#F24723` (07 §1.3).
- In-game: `#131316`, `#30323A`, `#E5E5E5` (09 §4).
- Season 2 theme: `#5200FF` (04 §1a).
- Collector's Edition backdrop: `#D4DDE8` (04 §1b).

**Contrast, as measured.**

| Token | Ratio | Restriction |
|---|---|---|
| `--fg-muted` | 6.1:1 on void | — |
| `--fg-faint` | 4.3:1 | Only for text 24px and larger, or non-text use |
| `--violet` | 2.8:1 on black | Fill only. It carries white text at 7.5:1 |
| `--error` | 5.7:1 on black | — |

**C1. Two colour tiers.**

| Tier | What | Where | Limit |
|---|---|---|---|
| **1. Surface `--spot`** | The chapter's subject colour. Black on neutral chapters; the §3.2 flood on zone, shell and faction pages and Story Act 4 | Spines, the shell title block, `--spot-ink` marks, the Thief capture-plate outline (§6.3) | **One `--spot` per chapter.** A chapter is a top-level `<section>`. Adjacent chapters are never both non-black. |
| **2. Acid** | State colour and spine ink | (a) The two acid controls (D18). (b) Acid serif letterforms on a black spine. (c) State marks: the 2px current-page underline and the region label on zone pages. (d) The transient 20px square of the intro and page-change transitions (§5.1, §8) | **One acid control per page** (D18), so also one per viewport |

**C2. Acid area.** Acid covers at most 10% of any viewport. This is **enforced by measurement**, not by construction: `tools/acid-area.mjs` (§15).

- Estimates:
  - Exfil band: 58vw × 14.3svh on desktop, about 8.3%; `calc(100% − 2×gutter)` × `clamp(64px, 9svh, 84px)` on mobile, about 8.5% at 390×844.
  - Spine letterforms: about 4–7% of the viewport.
- **If a page fails:** a `--void` spacer of `50svh` is inserted before its Exfil chapter.

**C3. Acid placement.** Acid sits only on `--void` (the top bar is `--void`, §5.1), on a black spine, or as the Exfil band. The band is a solid block and may lie over a photograph.

- Acid **never** sits on a flood, `--pale`, `--fg` or `--fg-nav`.
- When the current nav link is hovered, its underline is hidden.

**C4. Floods.** Floods fill spines, the shell title block and mobile spine bands only. Text on a flood uses that flood's `--spot-ink`.

**C5. Finish.**
- No gradients, no shadows, no blur.
- Radius 0, except keybind boxes (2px).
- 1px rings via `box-shadow: 0 0 0 1px` are allowed. They match the official CSS (00 §5).

**C6. No rarity colours.** The site shows no items.

**C7. Livery swatches.**
- Shell and zone pages show the 7 livery swatches measured from the page's hero (§3.8): five hue bins, one shadow neutral and one highlight neutral.
- Each swatch has a 1px `--line` ring and is labelled with its hex value and its source file.
- Swatch colours are never used for text, motifs or chrome.
- Faction pages show no swatches.

**C8. Mark semantics.**

| Mark | Meaning | Where used |
|---|---|---|
| **45° hatch** | Unavailable, locked, redacted or unverified. Nothing else | Empty slots, locked vaults, image placeholders, the `[COMMUNITY]` / `[SPECULATION]` / `[DATA PENDING]` badges |
| **L-brackets** | Focused, selected or current. Nothing else | Focus and selection states |
| **`+` and corner nodes** | Frame furniture | Corners of plates, cards and bands |

**C9. Ambient motion.** "Ambient" means any animation that keeps running without input after the page settles.
- At most one ambient element per viewport.
- **Grain** on heroes is the default.
- The **Recon sonar ring** replaces grain on the Recon hero.
- The **Codex ticker** is the Codex page's ambient element, and the Codex page has no hero.

**C10. Geometry of our marks.** Our marks, icons and motif shapes use only 0°, 45° and 90° segments. There are exactly two exceptions:
- **(i)** the play triangle (§5.5);
- **(ii)** the Recon sonar ring (§3.6), a circle, from the in-game Echo Pulse.

Organic shapes appear only inside official images.

### 3.2 Subject floods

**Method.** Each value is the median of the dominant saturated hue bin of the cited official image (S > 0.45, V > 0.25, 12 bins, 160×90 sample). Reproduce with:

```
python -I tools/measure/floods.py assets/official
python -I tools/measure/dominant.py <file>[@crop]
```

Rows marked **exception** explain any departure from the method. Acid never sits on floods (C3).

| Subject | `--spot` | Source | ink, contrast |
|---|---|---|---|
| Destroyer | `#0A1F6F` | `runners/ref-wiki-bioart-destroyer.png` | `#FFF` 14.6 |
| Assassin | `#062EA7` | bioart-assassin | `#FFF` 10.7 |
| Recon | `#C32F04` | bioart-recon | `#FFF` 5.6 |
| Vandal | `#224259` | bioart-vandal | `#FFF` 10.5 |
| Thief | `#A3CF67` | `runners/thief-cinematic-yt.jpg@0,0,60,100` | `#000` 11.7 |
| Triage | `#66AA4E` | bioart-triage | `#000` 7.4 |
| Rook | `#162561` | bioart-rook | `#FFF` 14.3 |
| Sentinel | `#5C0415` | bioart-sentinel | `#FFF` 14.2 |
| Bishop | `#712028` | `runners/ref-wiki-bishop-splash.jpg` | `#FFF` 10.8 |
| Perimeter, launch | `#2A475D` | `environments/ref-artblast-markham-perimeter.jpg@0,0,100,94`. **Exception:** low chroma; the dominant bin covers only about 1% | `#FFF` 9.7 |
| Perimeter, Symbiosis | `#9D7FAD` | `environments/perimeter-expedition-symbiosis.jpg`. **Exception:** field median | `#000` 6.1 |
| Dire Marsh, day | `#5B602D` | `runners/ref-site-death-dealers.jpg` | `#FFF` 6.7 |
| Dire Marsh, night | `#1A3064` | `environments/night-marsh-moon-s2.jpg` | `#FFF` 12.7 |
| Outpost | `#263E4B` | `environments/ref-artblast-markham-outpost.jpg@0,0,100,94` | `#FFF` 11.2 |
| Cryo Archive | `#121C7C` | `environments/cryo-archive-05.jpg` | `#FFF` 14.2 |
| CyberAcme | `#163EBB` | `factions/ref-wiki-agent-cyberacme.png`. **Exception:** second bin; the first bin `#319CD9` gives white text only 3.05:1 | `#FFF` 8.6 |
| NuCaloric | `#E21E5F` | `factions/nucaloric-187-ad-yt.jpg` | `#FFF` 4.6 |
| Traxus | `#994110` | `factions/ref-wiki-agent-traxus.png` | `#FFF` 6.7 |
| MIDA | `#1E5880` | `factions/ref-wiki-agent-mida.png` | `#FFF` 7.6 |
| Arachne | `#7D0512` | `factions/ref-wiki-agent-arachne.png` | `#FFF` 11.0 |
| Sekiguchi | `#E6E2DA` | **Exception [ESTIMATE]:** the portrait has no saturated field (field `#939295`); porcelain per 05 §3 | `#000` 16.3 |
| UESC | `#0D162D` | **Exception:** region sample of the hull in `factions/ref-site-uesc-landscape.png` (04 §1d); the whole-frame bin is `#293651` | `#FFF` 18.0 |
| Story Act 4 | `#5200FF` | Official Season 2 theme (04 §1a) | `#FFF` 7.5 |
| Neutral | `#000000` | — | `#FFF` 21 |

Livery swatches come from §3.8, not from this table.

### 3.3 Typography

| Token | Game face | Stand-in (Google Fonts, OFL) | Setting | Used for |
|---|---|---|---|---|
| `--f-name` | IvyPresto Headline | **Instrument Serif** 400 | caps, `-.01em`, line-height .85 | Proper names, titles, spine and title-block names, the Exfil title |
| `--f-wide` | Marathon Shapiro Wide 65 | **Anybody** wdth 130, wght 600 (700 for display) | caps; display line-height .80–.85, `-.02em` | Display, nav, all buttons, labels |
| `--f-mono` | PP Fraktion Mono | **Geist Mono** 400/500 | caps (+.025em) for labels; sentence case for descriptions | Data, captions, badges, terminal, meta strip |
| `--f-signal` | KH Interference | **Share Tech Mono** 400 (fallback: Space Mono) | caps, 10–13px only | The "TC4" text, media-cursor label, edge-tape text |
| `--f-read` | (Shapiro 55 Middle) | **Geist** 400 | 17–18px, line-height 1.55, max 64ch | Long lore text |
| `--f-pixel` | in-world pixel lettering | **Doto** 700 | caps | Redacted states, `[DATA PENDING]` text |

**Globals:** `font-variant-numeric: slashed-zero tabular-nums; -webkit-font-smoothing: antialiased`.

**Scale.** Each step uses `clamp()` between 375px and 1024px.

| Token | Mobile → desktop | Line-height | Face |
|---|---|---|---|
| `--t-super` | 51 → 141px | .80 | wide 700 |
| `--t-super-sm` | 42 → 112px | .80 | wide 600 |
| `--t-h1` | 42 → 57px | .85 | name or wide |
| `--t-h2` | 33 → 39px | .85 | wide |
| `--t-h3` | 24px | .90 | wide |
| `--t-read` | 17 → 18px | 1.55 | read |
| `--t-body` | 15px | 1.45 / 1.2 | mono |
| `--t-detail` | 12px | 1.2 | mono caps |
| `--t-micro` | 10px | 1.2 | mono caps, +.1em, `--fg-muted` |

**T1.** Each composition is dominated by two sizes, one giant and one micro. Mid sizes appear only in reading zones.
**T2.** One voice per string.
**T3.** Caps everywhere, except in `--f-read` and in mono descriptions.
**T4. Headline fitting (`fitText`).**
- A display headline takes the largest size between `--t-h2` and `--t-super-sm`. At that size the text must fit its block in at most 3 lines.
- If it does not fit at `--t-h2`, the headline wraps freely at `--t-h2`.
- The same routine (`fitName`) sizes spine names (L1).

### 3.4 Layout

**Base metrics**
- **Spacing:** 4px base (`4 8 12 16 24 32 48 64 96 128 192`).
- **Breakpoints:** 520, 640, 768, 1024, 1280, 1536, 1920, plus `(min-height: 890px)`.
- **Grid:** 12 columns from 640px and 4 below. Gutters are 10, 16 and 24px.
- **Width:** content maxes out at 1920px. Side margin is `max(10px, 4.4vw)`.
- **Hairline grids:** `gap: 1px` on a `--line` background.

**L1. Spine.** Used on Briefing, Story, zone, faction, Ship, Codex and About pages. Geometry is measured on `keyart/standard-keyart-16x9.jpg` (09 §1a): W is the spine width and H its height.

| Part | Rule |
|---|---|
| Presence | **At 1024px and up only.** Below 1024px, the spine becomes a 56px band across the top of the chapter, with the name horizontal in `--t-h3` and the meta strip as one mono line under it |
| Size | 20vw wide, as tall as the chapter's **opener** (its first block, `min-height: calc(100svh − 60px)`). Below the opener, chapter content runs full width |
| Meta strip | Inside the spine, at x 10–15% of W and y 4–45% of H, in `--f-mono` micro, reading top to bottom. Content, in order: file ID, chapter code (`CH 01/04`), record counter (`07/23`), classification badge. **It never contains a barcode, ✕, target or date numerals** (§5.3) |
| Name | x 19–73% of W, from y 4% of H. `writing-mode: vertical-rl`, no rotation, so it reads top to bottom. `--f-name`, sized by `fitName`: starts at 0.77W and shrinks until the name runs no more than 66% of H |
| Foot | y 70–100% of H: the TC4 mark (48px) and one `+`, nothing else |
| Polarity | **(a)** The `--spot` flood with `--spot-ink` type: zone pages, faction pages, Story Act 4. **(b)** Black with acid type: Briefing, Story Acts 1–3, Ship, Codex, About. No other combination |

**L2. Images.**

| Image | Behaviour |
|---|---|
| **Hero, 1024px and up** | Fills the area beside the spine at its native aspect ratio, uncropped. All heroes in §6 are 16:9 or wider. The only crops are the ones listed in §7.1. **Exception:** the shell-header render (§4.4) uses `object-fit: cover` at its focal point. This crop is listed in §7.1, and the render carries no text |
| **Hero, below 1024px** | Full width, as a 4:5 crop centred on its focal point |
| **Plate** | `object-fit: cover` at its focal point. The caption sits below |
| **Text** | **Never on any image** (D17) |

**Hero copy block.** A solid `--void` block holds the hero's copy.
- **1024px and up:** 7 of the hero area's 12 columns wide. It overlaps the hero's bottom edge by up to 25% of the hero's height, aligned to the hero's left edge.
- **Below 1024px:** it sits directly below the image.
- Its headline is sized by T4.

**L3. Left rail** (index pages).
- A 25.6vw rail (the in-game Shell Select rail, 09 §4) with a 56px `--void` header carrying the name in white `--f-name`.
- The selected item's media sits right of the rail at its native aspect ratio:
  - zones and shells: the item's hero (§6);
  - Bishop: its framed splash inset;
  - factions: the agent strip;
  - UESC: the towers plate (`object-fit: cover`, 16:9).
- No spine.

**L4. Shell title grid.** See §4.4.

### 3.5 Motion

Derived from 07 §1.6 (measured) and 08 §7 (observed). These are not in-game values.

```css
:root{ --ease-std:cubic-bezier(.4,0,.2,1); --ease-io:cubic-bezier(.42,0,.58,1);
       --ease-hard:cubic-bezier(.7,0,.2,1); --ease-settle:cubic-bezier(.16,1,.3,1);
       --d-snap:50ms; --d-hover:150ms; --d-ui:250ms; --d-slab:320ms; --d-wipe:800ms;
       --d-settle:600ms; --d-dither:480ms; --type-char:22ms; --cursor:530ms; }
```

**M1.** Use stepped states and hard cuts. Eases are for movement only, never for opacity fades.
**M2.** No more than 3 flashes per second.
**M3.** Under reduced motion, everything resolves instantly (§8).

### 3.6 Treatments (the complete list)

A **treatment** is a texture, filter, overlay or pixel effect applied to an image or to chrome. Nothing outside this table may be applied.

Two things are **not** treatments:
- **Motion** (§3.5, §8), governed by M1–M3.
- **The nine per-shell motifs** (§6.3). That list is closed, and each motif is governed by the rules named in its row.

| ID | Treatment | Spec | Only on |
|---|---|---|---|
| X1 | Grain | Animated noise at 4%, 12fps, overlay blend. Ambient (C9). Static under reduced motion | Hero images |
| X2 | Dither | Bayer 8×8 threshold in 8 steps (`js/dither.js`) | Plates entering or leaving; the full-viewport page change, which may cover text for at most 500ms; the 404 scatter. Never on static text, never permanently on an image |
| X3 | Chromatic offset | Red and cyan channels offset ±2px, for at most 200ms | Decrypt and page-change transitions |
| X4 | Lattice | A 45° diamond lattice (rectilinear 3D-print infill turned 45°), 24px cells, 1px `--line`, static | The Story Act 4 chapter background; the Perimeter-Symbiosis spine |
| X5 | Recon sonar ring | A 1px `--fg` ring growing from 0 to 60vmin over 1.6s, every 6s, then removed in 4 opacity steps. Ambient, and replaces X1 (C9). The C10 exception | The Recon hero |
| X6 | Sentinel mine-grid | A 1px `--line` square grid at 8.5% pitch, static | The Sentinel hero |

### 3.7 Story chrome states

Each act is one chapter.

| Act | `--spot` / spine | Chrome |
|---|---|---|
| 1 Arrival | black, (b) | Clean: solid hairlines, the full mark set |
| 2 The Fall | black, (b) | **Damaged:** hairlines dashed (4px dash, 3px gap); every second `+` left out; a 45° notch cut into the spine foot |
| 3 The Gold Rush | black, (b) | **Telemetry:** edge-tape text (`-RECORD-RECORD-`) along the top edge of the chapter's text column, below the mosaic, never over an image (D17). Each timeline row gains a right-aligned mono `LINKED nn` count of the Codex records tied to it |
| 4 Ongoing | violet `#5200FF`, (a), white ink | **Overgrown:** the X4 lattice behind the content, and hairlines become `--line-strong` |

### 3.8 Livery swatches (C7)

Measured with `python -I tools/measure/livery.py <hero>`. Each row gives the five most populated saturated hue bins (S > 0.35, V > 0.20) with their pixel share, then the shadow and highlight neutrals (medians of the darkest and brightest 10% of pixels). Values are hex as printed by the script.

| Page | Hero measured | Swatches |
|---|---|---|
| Destroyer | `runners/destroyer-runner-blog-01.jpg` | `#591E0C` `#202E41` `#344E60` `#6B4F23` `#7A0D16` · `#060607` · `#9B6C68` |
| Assassin | `runners/assassin-runner-blog-02.jpg` | `#4D0837` `#3C021B` `#4A0150` `#352053` · `#1C010F` · `#700D48` (only 4 hue bins) |
| Recon | `runners/recon-runner-blog-06.jpg` | `#2B635F` `#256163` `#1D3E0C` `#9F4D3D` `#1E452B` · `#030504` · `#64A8A4` |
| Vandal | `runners/vandal-runner-blog-03.jpg` | `#193076` `#52428D` `#41A4E5` `#C562A0` `#744186` · `#080F32` · `#5A84CD` |
| Thief | `runners/thief-runner-blog-05.jpg` | `#2F3665` `#8B8737` `#5F6022` `#27253E` `#234655` · `#0D0F15` · `#A2A6A5` |
| Triage | `runners/triage-runner-blog-04.jpg` | `#425513` `#213A76` `#0F979E` `#4E432C` `#0F6E68` · `#0F110D` · `#9AA9B8` |
| Rook | `runners/rook-runner-blog-07.jpg` | `#006471` `#212B4E` `#007268` `#769022` `#302776` · `#07090D` · `#00A0AC` |
| Sentinel | `runners/sentinel-s2-media-03.jpg` | `#344588` `#642E54` `#581C2A` `#7E4E92` `#5C4E97` · `#190D18` · `#A3A9D8` |
| Bishop | `runners/ref-wiki-bishop-splash.jpg` | `#6A1F28` `#4A389A` `#5A2B4C` `#7A1F1D` `#5C6AB0` · `#261C20` · `#C3A5C3` |
| Perimeter, launch | `environments/ref-artblast-markham-perimeter.jpg@0,0,100,94` | `#2D374F` `#3E5F78` `#312138` `#242438` `#492C46` · `#05070A` · `#D1DADF` |
| Perimeter, Symbiosis | `environments/perimeter-expedition-symbiosis.jpg` | `#7F6DB2` `#A8628F` `#4D385C` `#AA587A` `#4B442B` · `#3D2E3B` · `#CDC0E2` |
| Dire Marsh, day | `runners/ref-site-death-dealers.jpg` | `#565B2E` `#5D5928` `#384C2A` `#582821` `#24403B` · `#0C0C06` · `#D1D4B9` |
| Dire Marsh, night | `environments/night-marsh-moon-s2.jpg` | `#142953` `#726AC0` `#182E3E` `#5E203A` `#431E38` · `#020202` · `#37529D` |
| Outpost | `environments/ref-artblast-markham-outpost.jpg@0,0,100,94` | `#1F343C` `#1C2938` `#213C37` `#294D36` `#3F5634` · `#101517` · `#4A5655` |
| Cryo Archive | `environments/cryo-archive-05.jpg` | `#121C7B` `#312490` `#6F209F` `#92095A` `#0C4F89` · `#040430` · `#8285DA` |

These are lit colours from the render, not paint chips, and are labelled that way on the page: `LIVERY // SAMPLED FROM <file>`.

---

## 4. Templates

Each template has one named strange element (00 §2).

### 4.1 Briefing (/). Strange element: the four-act mosaic
```
┌ top bar ─────────────────────────────────────────────────────────────────┐
├────────────┬─────────────────────────────────────────────────────────────┤
│ meta│  N   │ HERO keyart/s2-nightfall-keyart-16x9.jpg, native 16:9 (L2)  │
│ strip│ O   │                                                             │
│ TC4-BR-00-000│                                                           │
│ CH 01/01 │ S │                                                           │
│ 00/04    │ I │                                                           │
│ [OFFICIAL]│G │                                                           │
│          │ N ├───────────────────────────────────────┐                   │
│ black    │ A │ COPY BLOCK (--void, 7/12 columns, overlapping the hero by ≤25%) │
│ spine,   │ L │ FILE TC4-BR-00-001 // ACCURACY [NOT GUARANTEED]  (mono micro)  │
│ acid     │   │ 30,000 COLONISTS. ONE SILENCE.   (T4 fitText)          │
│ serif    │   │ "The UESC Marathon ship left Mars…" SRC line [OFFICIAL]  │
│ (foot TC4 +) │ [ BEGIN DEBRIEF ]   ← the page's only acid control      │
├────────────┴──────────────────────────┴──────────────────────────────────┤
│ FOUR-ACT MOSAIC: 4 plates butted with 0px gutters, columns 4/2/3/3,      │
│ each a different scale and temperature (09 §1b); act title in a --void   │
│ caption strip under each plate                                           │
│ ENTRY GRID (hairline): STORY · ZONES · SHELLS · FACTIONS · SHIP · CODEX  │
└──────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Story (/story/). Strange element: the chrome states (§3.7)

Each act is a chapter that opens with a spine; inside, the timeline rows sit between the act's plates and its dossier cards.

| Chapter | Spine | Contents |
|---|---|---|
| Act 1 | (b) "ARRIVAL" | Opener: hero (L2) with its copy block. Then the Act 1 colony plate, the timeline rows and the dossier cards |
| Act 2 | (b) "THE FALL" | A 3-plate mosaic (columns 5/3/4), then the timeline rows and the dossier cards |
| Act 3 | (b) "THE GOLD RUSH" | A 2-plate mosaic (columns 7/5), then the timeline rows and the dossier cards |
| Act 4 | (a) violet "ONGOING" | Opener: hero with its copy block, the lattice behind. Then the timeline rows and the dossier cards |
| Finale | none | `environments/s2-nightfall-02.jpg` full width at native 16:9. The Exfil band (§5.2) is centred over it as **hold-to-exfil** |

- **Spoiler gates** (Durandal, Pfhor) appear in Acts 1–3 only.
- **Timeline rows:** year in `--f-wide` 57px, then the event, then the classification badge.

### 4.3 Zone page. Strange element: the zone numeral
```
┌─────────────┬───────────────────────────────────────────────────────────┐
│ spine (a)   │ HERO (L2)                                                 │
│ flood       │ ┌ COPY BLOCK ───────────────────┐                          │
│ "DIRE MARSH"│ │ explorer blurb in quotes, SRC, [OFFICIAL]; region label  │
│             │ │ in acid mono micro (state mark, C1)                      │
├─────────────┴─┴────────────┬────────────────────────────────────────────┤
│ REGIONS (columns 1–5),     │ ATMOSPHERE (columns 6–12): lighting key,   │
│ mono, dot leaders          │ weather, LIVERY swatches (§3.8)            │
├────────────────────────────┴────────────────────────────────────────────┤
│ PLATES (hairline grid, §6.1) │ RECORDS (Codex cards) │ EXFIL BAND        │
└─────────────────────────────────────────────────────────────────────────┘
```
- **Numeral:** the zone's index number (`01`–`04`) in `--f-wide` 700 at 40vw, in `--fg` at 8% opacity, behind the REGIONS row, cropped by the chapter's bottom edge. It echoes the stencil numerals of the world (09 §3c).
- **Toggle:** `[ LAUNCH | SYMBIOSIS ]` on Perimeter, `[ DAY | NIGHT ]` on Dire Marsh.
  - It sits at the top of the copy block, never on the hero (D17).
  - In Perimeter's Symbiosis state there is no hero; the copy block sits on `--void` below the opener mosaic.
  - Behaviour:
    - swaps the hero, the plates and `--spot` together;
    - the plates leave and enter with X2;
    - only one flood is ever shown.

### 4.4 Shell page. Strange element: the signature motif (§6.3)
```
HEADER  height min(100svh − 60px, 56.25vw); percentages are of the header
 0  2.6%                                  68%  71.5%   77.6% 78.4%  85.3%  93%  100%
┌──┬──────────────────────────────────────┬─────────────────────────────────────┐
│▌ │ OFFICIAL SHELL HERO (§6.2)           │ --spot TITLE BLOCK          ▓▓▓▓▓▓  │
│▌ │ object-fit: cover at focal           │ + name (serif, --spot-ink,  ┌─────┐▓│
│▌ │ (no text; the stated L2 exception    │   top→bottom, fitName)      │ TC4 │▓│
│▌ │  for the shell header)               │                             │ box │▓│
│▌ │ X1 grain, or X5 for Recon            │   ┌──────────┐              └─────┘▓│
│▌ │                                      │   │ARCHETYPE │ box (y 63–88%)     ▓│
│  │                                      │ + └──────────┘                    ▓│
└──┴──────────────────────────────────────┴─────────────────────────────────────┘
```
**Header parts**
- **▌ Micro column:** a `--void` strip at x 0–2.6%, holding white mono micro text, vertical: `FILE TC4-SH-01-000 // THREAT EVAL`.
- **Name box:** x 71.5–77.6%, y 10.3–60% of the header (09 §1d). `fitName` uses this box as W × H.
- **TC4 box:** a 1px `--spot-ink` outline at x 78.4–85.3%, y 10.3–46.8%.
  - It contains the TC4 mark at 60% of the box width.
  - Below the mark, "TC4" in `--f-signal` at 12px.
- **Archetype box:** a 1px `--spot-ink` outline at x 71.5–77.6%, y 63–88%.
  - It contains the archetype in mono caps, vertical.
  - This replaces the thumbnail's lime hatch; acid never sits on floods (C3).
- **`+` marks:** at x 69% and 87%, y 8% and 88%.
- **▓ Pixel-glyph strip:** x 93–100%.
  - 5×5-bit glyphs from an FNV-1a hash of the file ID.
  - 0.6vw cells with 1-cell gaps.
  - Drawn in `--spot-ink` at 25%.
  - Bleeds off the right edge.
- **Mobile:**
  - a 56px `--spot` band with the name horizontal;
  - the hero as a 4:5 crop;
  - the micro text as one line;
  - the archetype as a mono line under the band.
  - The TC4 box, the archetype box and the glyph strip are dropped.

**Body** (12 columns, on `--void`)

| Block | Columns | Contents |
|---|---|---|
| Threat evaluation | 1–5 | `--panel` card: the quoted bio excerpt `[COMMUNITY]` with its in-game file ID |
| Kit spec sheet | 6–12 | `--pale` card with black text: archetype `[OFFICIAL]`, kit `[COMMUNITY]` or `[OFFICIAL]` per 05, dot leaders. No acid (C3) |
| Bio art | 1–5 | The official bio art (§6.2), as-is (D16), with caption |
| Livery | 6–12 | The 7 swatches from §3.8, each with hex, a 1px ring and its source file (C7) |
| Field captures | full width | Layout by plate count: **1 plate** = plate in columns 1–8 with `max-width: 960px` (§7.1) plus a `--panel` capture log (source, date, classification) in 9–12. **2 plates** = 7/5. **3 plates** = 5/3/4. Plates per §6.2 |
| Roster strip | full width | 9 tiles in a hairline grid, each a 1:1 crop of that shell's hero centred on its focal point (Bishop: `runners/ref-wiki-bishop-portrait.png`). The current tile has L-brackets |
| Exfil band | full width | On `--void` |

### 4.5 Faction page. Strange element: the agent strip
```
┌─────────────┬───────────────────────────────────────────────────────────┐
│ spine (a)   │ AGENT STRIP: ref-wiki-agent-<f>.png at its native 317×1012│
│ flood       │ (a 1:3.2 tall strip), framed and captioned, left of the   │
│ "TRAXUS"    │ content. Beside it, mono "AGENT: VULCAN [COMMUNITY]"      │
├─────────────┴───────────────────────────────────────────────────────────┤
│ DOSSIER CARDS: What it is / What it wants / What it trades (05 §3)       │
│ ICON: the official 128px icon, as an image, captioned                   │
│ WORLD PLATE where §6.1 lists one │ EXFIL BAND                           │
└─────────────────────────────────────────────────────────────────────────┘
```
- **UESC variant:** there is no agent file. The agent strip becomes a `factions/uesc-speaker-towers.jpg` plate (16:9, `object-fit: cover`, 7 columns), captioned `OPPOSING FORCE`. There is no icon.

### 4.6 Index pages (/zones/, /shells/, /factions/). Strange element: the empty slot (zones), the head-crop column (shells), the OPPOSING FORCE divider (factions)
```
┌ RAIL 25.6vw ─────────────┬ selected item's hero (native aspect, L3) ─────────┐
│ ▬ ZONES  (white serif)   │                                                   │
│ 01 PERIMETER         ✓   │ COPY BLOCK: item name (serif), one mono line,     │
│ 02 DIRE MARSH            │ [ OPEN FILE ]  (nav button, near-white)           │
│ 03 OUTPOST               │                                                   │
│ 04 CRYO ARCHIVE          │                                                   │
│ ▨▨ MARCH 2027 ZONE [DATA PENDING]  ← empty slot: a hatch-tile block (C8)    │
└──────────────────────────┴───────────────────────────────────────────────────┘
EXFIL BAND (on --void, below the rail and hero)
```
- **Rows:**
  - The selected row is filled `--fg-nav` with black text and a ✓ icon (§5.5).
  - Shell rows show 1:1 head crops, as in the roster strip.
  - On the faction index, UESC sits last, under a hairline labelled `OPPOSING FORCE`.
- **The empty slot** appears on the zone index only: the announced March 2027 zone.
- **Below 768px:** the rail becomes a row of horizontal tiles.

### 4.7 Ship (/ship/). Strange element: the seven-vault sequence

| Chapter | Spine | Contents |
|---|---|---|
| CH 1 | (b) "UESC MARATHON" | Opener: hero = `keyart/standard-keyart-16x9.jpg` cropped to x 20–100%, y 0–58% (the Compiler; the wordmark slab is excluded), plus its copy block |
| CH 2 | (b) "THE AIs" | Leela, Durandal and Tycho as Codex terminal blocks. Durandal's block is behind a spoiler gate whose DECRYPT is a nav button (D18) |
| CH 3 | (b) "CRYO ARCHIVE" | Opener: hero = `environments/cryo-archive-07.jpg` plus its copy block. Then the vault panels 01–07 (07 gated) and the Exfil band |

### 4.8 Codex (/codex/). Strange element: the ticker
- **The ticker** runs full width directly under the top bar, above the chapter; it is not part of the spine column. It is a mono marquee of entry titles, 16s linear, pausing on hover and focus. This is the page's ambient element (C9).
- **The opener** is spine (b) "CODEX" beside the search field (`/` key), the A–Z jump letters and the entry count.
- **Below the opener:** full-width Codex entries (§5.2), filterable by classification, then the Exfil band.
- There are no spoiler gates on this page.

### 4.9 About (/about/). Strange element: the edge-tape frame
- **The opener** is spine (b) "SOURCES" beside the disclaimer and a summary of image counts by tier.
- Contents, in order:
  - the disclaimer;
  - the image credits table, generated from both manifests and framed on four sides by `-SOURCE-SOURCE-` edge-tape text;
  - the provenance log;
  - the research sources;
  - the removal contact;
  - the Exfil band.

### 4.10 404 (/404.html). Strange element: the scatter
- A full-viewport `--void` page, with no spine and no Exfil band.
- A 240px block in `--error` `#F24723` scatters into dithered pixels on load (X2). The official site swaps its accent to this colour on error pages (07 §1.3). Under reduced motion the block is shown already scattered.
- Below it:
  - `FILE NOT RECOVERED` in `--f-name` at `--t-h1`, white;
  - `TC4-ER-00-404 // [NOT RECOVERED]` in mono;
  - a nav button back to the Briefing.

---

## 5. Components

Hover and focus invert colours; nothing lifts or glows (07 §1.6).

### 5.1 Chrome
- **Top bar.**
  - Links in `--f-wide`, 13px. Hover fills `--fg-nav` with black text, 150ms.
  - The current link carries a 2px acid underline, hidden while hovered (C3).
- **Intro.** Once per session, at 1024px and up, with full motion only.
  - At 0.5s a 20px acid square travels along the bar (800ms, `--ease-io`) while the bar wipes in (`clip-path`, 800ms).
  - The title snaps in (50ms).
  - On the Briefing only, BEGIN DEBRIEF blinks at 1.3s (opacity 0→1→0→1 in steps, 500ms).
- **Footer.** A 12-column hairline grid holding:
  - the disclaimer (§12);
  - a sitemap;
  - a Sources link;
  - our own epigraph;
  - a link to marathonthegame.com.

### 5.2 Content
- **Dossier card.**
  - `--panel` background with a 1px `--line` border and `+` marks at two opposite corners.
  - Header in mono micro: `FILE TC4-ZN-02-007 // 2893.03.20 // [OFFICIAL]`.
  - Title in `--f-wide` h3, or `--f-name` for proper names.
  - Body in `--f-read`, followed by a mono list of sources.
- **Codex entry.**
  - Header: `ITEM: ENTRY TITLE [n/N]`.
  - Body: a `--f-mono` terminal block, typed at 22ms per character on first view, with a block cursor blinking at `--cursor` until typing ends.
  - Durandal speaks only through this component.
- **Badges.** Mono micro chips; hatching follows C8. On `--pale`, the colours invert (solid black chip, black outline and hatch).

| Badge | Treatment |
|---|---|
| `[OFFICIAL]` | Solid white chip |
| `[REPORTED]` | 1px outline |
| `[COMMUNITY]` | Hatched |
| `[SPECULATION]` | Hatched with dashed outline |
| `[DATA PENDING]` | Hatched, `--f-pixel` text |

- **Image plate.**
  - A `<figure>` with corner nodes.
  - A mono-micro caption below: `PLATE 04 // DIRE MARSH // IMG: <manifest credit>`.
  - The desktop media cursor appears over it.
  - Motifs that rotate or transform a plate act on the `<img>` inside the figure; the frame stays orthogonal.
- **Mosaic.** Plates butted with 0px gutters, at unequal widths.
- **State toggle.** A `radiogroup`.
  - Selected option: `--fg-nav` fill.
  - Unselected: `--surface-2`.
- **Spoiler gate.**
  - Corrupted mono text, using the official `~~%^&*()` device, over a hatched panel.
  - A **nav button** `[ DECRYPT ]`. On press: 3 × 60ms of glyph corruption with X3, then the text resolves.
  - The decrypted state is remembered in `localStorage`.
- **Vault panels.**
  - Seven hatched panels.
  - Each opens in order when its nav button `[ OPEN VAULT 0n ]` is pressed, with a slab reveal.
  - Under reduced motion all panels start open.
  - Vault 07 is spoiler-gated.
- **Exfil band.**
  - Acid fill, sized per C2.
  - A title zone (80%) and a subtitle strip (20%), divided by a black hairline, with square nodes at the four corners.
  - Title in `--f-name`, black: `EXTRACT TO NEXT FILE`. Subtitle in mono: the previous and next file names.
  - On the Story finale only: hold-to-confirm, an 1100ms fill reading `CALIBRATING . . .`. Enter does the same.

### 5.3 Our marks (provenance-logged; all follow C10)
- **Basic marks:** `+`; corner node; L-bracket; hatch tile (45°, 6px pitch, 1px).
- **TC4 mark:** a square with a vertical slot rising from the bottom edge to 60% of its height; the slot is 1/8 of the square's width.
- **Edge-tape text:** our own words only.
- **Zone plan glyphs:** four.
- **Pixel-glyph generator:** §4.4.
- **The X4 lattice.**

**Forbidden:**
- every Antireal motif (00 guardrail 1);
- offset double chevrons;
- rows of boxed pictograms;
- circle/ring/cross/target dot-matrix glyph maps;
- Bungie's keyhole emblem, wordmark, "UE/SC" or faction logos, as vectors or as text;
- any meta column built from barcode, ✕, target and date numerals.

### 5.4 Controls
| Control | Look | Use |
|---|---|---|
| Commit (acid) | Acid fill, black `--f-wide` caps, padding `.9em 2.2em`. Hover: black fill, acid text, 1px acid ring. Focus: white L-brackets | **BEGIN DEBRIEF only** (D18) |
| Nav button | `--fg-nav` fill, black caps. Hover: black fill, white text, white ring | OPEN FILE, DECRYPT, OPEN VAULT, back links |
| Secondary | `--surface-2` fill, white text. Hover inverts | Minor actions |
| Keybind | Mono 11px in a 1px box, radius 2px | `←` / `→` previous/next, `D` decrypt, `M` sound, `/` search |
| Media cursor | 1px `--fg` box, 24px icon cell, `--f-signal` label | `pointer: fine` and 768px and up; off under reduced motion |

### 5.5 Icons
- **Construction:** 24px grid, 2px inset, 1.5px stroke, square caps, mitre joins. C10 applies.
- **Active state:** the bounding square fills.
- **Set:**

| Icon | Construction |
|---|---|
| menu | three bars |
| close | ✕ |
| sound on | block plus two vertical ticks |
| sound off | block plus ✕ |
| play | triangle (C10 exception) |
| external | 45° arrow |
| previous / next | 45° chevrons |
| check ✓ | a short 45° stroke plus a long 45° stroke |
| lock | rectangle plus squared shackle |
| info | "i" in a square |
| search | square lens plus a 45° handle |

- **Labels:** every icon has a text label or an `aria-label`.

---

## 6. Content-to-image mapping

Every file exists and has a manifest entry; `python -I tools/measure/check-manifests.py` exits 0. **No text is placed on any image** (D17). Some official images carry Bungie's own type; they are used only as captioned plates (§7.1). Focal points follow 09 §6.

### 6.1 Briefing, Story, zones, factions, Ship

| Use | Image | Focal (x%, y%) |
|---|---|---|
| Briefing hero | `keyart/s2-nightfall-keyart-16x9.jpg` | 63, 19 |
| Briefing hero, pale alternate | `keyart/steam-library-hero.jpg` | 59, 42 |
| Briefing mosaic: Acts 1–4 | `environments/tau-ceti-iv-orbit-reveal-cinematic.jpg` · `misc/reveal-cinematic-03.jpg` · `runners/ref-site-death-dealers.jpg` · `keyart/symbiosis-keyart-16x9.jpg` | 53,50 · 50,50 · 66,62 · 43,45 |
| Act 1 hero | `environments/tau-ceti-iv-orbit-reveal-cinematic.jpg` | 53, 50 |
| Act 1 colony plate | `factions/ref-site-uesc-landscape.png` | 45, 34 |
| Act 2 mosaic | `misc/reveal-cinematic-02.jpg` · `misc/reveal-cinematic-03.jpg` · `misc/reveal-cinematic-05.jpg` (each at most 960 CSS px) | 50, 50 |
| Act 3 mosaic | `keyart/reveal-keyart-16x9.jpg`, two crops: the Assassin panel (x 25–71%, y 0–53%) and the bottom trio (x 25–100%, y 53–100%). The Vandal panel is excluded because it carries official microtype | per panel |
| Act 4 hero | `keyart/symbiosis-keyart-16x9.jpg` | 43, 45 |
| Story finale | `environments/s2-nightfall-02.jpg` | 50, 50 |
| Perimeter, launch | Hero: `environments/ref-artblast-markham-perimeter.jpg` (bottom 6% cropped; D13). Plates: `environments/ref-artblast-brennan-perimeter-north-relay.jpg`, `environments/ref-artblast-saleemi-perimeter.jpg` | 70, 20 |
| Perimeter, Symbiosis | No hero; the opener holds a 2-plate mosaic of `environments/perimeter-expedition-symbiosis.jpg` and `environments/ref-bnet-symbiosis-perimeter-reservoir.jpg` (both 1920×814; insets) beside the X4 spine. Plate: `environments/symbiosis-extraction.jpg`, captioned "Symbiosis, location unconfirmed" | 25, 30 · 50, 50 |
| Dire Marsh, day | Hero: `runners/ref-site-death-dealers.jpg`. Plates: `environments/ref-artblast-markham-dire-marsh.jpg`, `environments/ref-artblast-brennan-marsh-uplink.jpg`, `environments/forest-zone-ps-4k.jpg` | 66, 62 |
| Dire Marsh, night | Hero: `environments/night-marsh-moon-s2.jpg`. Plates: `environments/ref-bnet-s2-nightmarsh-013.jpg`, `environments/ref-bnet-s2-nightmarsh-002.jpg` | 48, 25 |
| Outpost | Hero: `environments/ref-artblast-markham-outpost.jpg` (bottom 6% cropped; D13). Plate: `environments/ref-artblast-falk-outpost-pinwheel.jpg` | 50, 45 |
| Cryo Archive | Hero: `environments/cryo-archive-05.jpg`. Plates: `environments/cryo-archive-01.jpg`, `environments/cryo-archive-02.jpg`, `environments/cryo-archive-04.jpg`, `environments/ref-artblast-saleemi-cryo.jpg` | 50, 47 |
| Ship CH 1 hero | `keyart/standard-keyart-16x9.jpg`, cropped x 20–100%, y 0–58% | 42, 22 (of the crop) |
| Ship CH 3 hero | `environments/cryo-archive-07.jpg` | 55, 55 |
| Ship insets | `environments/ref-artblast-astra-cryo-control.jpg`; the gated vault shows `environments/ref-artblast-may-compiler.jpg` | — |
| CyberAcme, Traxus, Arachne | Agent strip `factions/ref-wiki-agent-<f>.png`, icon `factions/ref-wiki-logo-<f>.png` | — |
| NuCaloric | Agent strip and icon, plus world plate `factions/nucaloric-187-ad-yt.jpg` | 75, 50 |
| MIDA | Agent strip and icon, plus world plate `factions/ref-site-character-gantry-mida.png` | 50, 50 |
| Sekiguchi | Agent strip and icon, plus world plate `factions/sekiguchi-shirt-merch.jpg` | 55, 40 |
| UESC | `factions/uesc-speaker-towers.jpg` as the agent-strip plate (§4.5). Plates: `factions/uesc-bombardier-drone.jpg`, `environments/uesc-tick-cordon.jpg` | 60, 45 |

### 6.2 Shell pages

The caption shows `ID: VISUAL MATCH ~NN%` when confidence is below 90% (09 §2b).

| Shell | Hero (focal) | Bio art | Field captures (count) | ID |
|---|---|---|---|---|
| Destroyer | `runners/destroyer-runner-blog-01.jpg` (67, 15) | `runners/ref-wiki-bioart-destroyer.png` | `runners/destroyer-ranked-skin-01.jpg`, `runners/destroyer-symbiosis-art.jpg` (2) | confirmed |
| Assassin | `runners/assassin-runner-blog-02.jpg` (30, 30) | `runners/ref-wiki-bioart-assassin.png` | reveal Assassin panel crop (1) | ~85% |
| Recon | `runners/recon-runner-blog-06.jpg` (72, 12) | `runners/ref-wiki-bioart-recon.png` | `runners/recon-cinematic-yt.jpg` (1) | ~75% |
| Vandal | `runners/vandal-runner-blog-03.jpg` (63, 55) | `runners/ref-wiki-bioart-vandal.png` | `runners/vandal-cinematic-yt.jpg`, `runners/ref-devinsights-vandal-loadout-ui.png` (2) | confirmed |
| Thief | `runners/thief-runner-blog-05.jpg` (68, 33) | `runners/ref-wiki-bioart-thief.png` | `runners/thief-collectors-statue-01.jpg`, `runners/thief-collectors-statue-02.jpg`, `runners/thief-cinematic-yt.jpg` (3) | confirmed |
| Triage | `runners/triage-runner-blog-04.jpg` (30, 30) | `runners/ref-wiki-bioart-triage.png` | `runners/triage-cinematic-yt.jpg` (1) | ~95% |
| Rook | `runners/rook-runner-blog-07.jpg` (45, 22) | `runners/ref-wiki-bioart-rook.png` | `motion-refs/2026-rook-cinematic-Nertr9Lt9Ic.jpg` (1) | ~97% |
| Sentinel | `runners/sentinel-s2-media-03.jpg` (63, 20) | `runners/ref-wiki-bioart-sentinel.png` | `runners/sentinel-cinematic-yt.jpg`, `ui/press-s2-shell-select-sentinel.jpg` (2) | confirmed |
| Bishop | **No hero photo.** The render zone is `--void`, with `runners/ref-wiki-bishop-splash.jpg` centred as a framed inset | `runners/ref-wiki-bishop-portrait.png` | `runners/bishop-cinematic-yt.jpg` (1) | official splash |

- Cinematic thumbnails and UI captures carry official wordmarks or UI, so they appear only as captioned capture plates (§7.1).
- Single-plate shells use the one-plate capture layout (§4.4).

### 6.3 Shell signature motifs

Each shell has exactly one, and each complies with §3.

| Shell | Motif | Rule check |
|---|---|---|
| Destroyer | The hero enters with an over-scale settle (1.6 → 1, `--d-settle`). Then a 6px `--spot-ink` "barricade bar" draws along the header's bottom edge (`--d-slab`) | M1. It is a bar, not a bracket (C8) |
| Assassin | Capture plates resolve through X2 on entering. Their captions appear by slab reveal | X2 is on images only |
| Recon | X5 sonar ring on the hero | C9: replaces grain. The C10 exception |
| Vandal | Capture plates enter with a sideways overshoot (translateX −8% → 0, `--ease-settle`) | M1 |
| Thief | "X-ray": on hover or focus, capture plates get a 2px `--spot` (`#A3CF67`) outline | 11.7:1 on void; C6 |
| Triage | The title block inverts to white once (50ms) when the kit sheet enters the viewport | M2 |
| Rook | The capture plate's `<img>` sits rotated 1.5° and scaled 1.06 inside its orthogonal frame (`overflow: hidden`), so no wedge shows, like a taped print | C10 governs marks; the frame stays at 0° |
| Sentinel | X6 mine-grid on the hero | Static; grain remains the one ambient element |
| Bishop | The inset is revealed by one 45° clip-path cut (`--d-snap`). The kit reads `[DATA PENDING 2026-12-08]` | C10 |

---

## 7. Imagery

### 7.1 Pipeline
- **Derivatives.** `tools/derive-images.py` (using PIL) writes them to `img/`.
  - Widths: 640, 960, 1600 and 2560px.
  - Formats: AVIF at q55 and WebP at q72, with a JPEG fallback at q78.
  - No image is ever upscaled. Sources below 1920px are used only as insets of at most 960 CSS px.
- **The only crops:**
  - the bottom 6% of every `ref-artblast-*` image (Bungie's frame bar, 09 §3d);
  - the shell-header cover crop at each hero's focal point (§4.4, L2 exception);
  - the Ship CH 1 key-art crop (§6.1);
  - the Act 3 reveal panel crops (§6.1);
  - the 4:5 mobile hero crops at each focal point;
  - the 1:1 roster crops.
- **Official marks.** Images whose wordmark or UI is burned in appear only as captioned plates, never as heroes.
- **Distribution.** Masters and press ZIPs are never redistributed.

### 7.2 Credit and loading
- **Captions:** `IMG: <manifest credit> / <source>`. Alt text describes what the image shows.
- **Hero:** loaded with `fetchpriority="high"` and preloaded.
- **Everything else:** `loading="lazy" decoding="async"` with explicit sizes and a hatched placeholder (C8).

---

## 8. Motion

| Event | Behaviour |
|---|---|
| First load | The intro (§5.1) |
| Page change | A full-viewport X2 dither out (8 steps), a 20px acid square at screen centre for 120ms, then a dither in from top to bottom. X3 runs during both dithers. About 1.1s in total; text is covered for at most 500ms. Uses View Transitions, with an on-load fallback |
| Section titles | Mono titles are typed. Wide titles get a slab underline, then the text. No fades |
| Spine name | An over-scale (1.6) slide and settle |
| Hover | Colour inversion, 150ms |
| Decrypt | 3 × 60ms of corruption with X3 |
| 404 | The scatter |
| Ambient | X1 grain, the X5 ring or the Codex ticker; one per viewport (C9) |

**Reduced motion:**
- every transition becomes an instant swap;
- typed text appears in full;
- no intro, ticker, ring or blink;
- grain is static;
- the media cursor is off.

---

## 9. Sound

- **Defaults:** off until enabled; toggled with `M` and remembered.
- **Engine:** WebAudio synthesis at −20 LUFS. No game audio is used.

| Event | Sound |
|---|---|
| Tick | 20ms band-passed noise at 3kHz, ±50 cents |
| Commit | 100ms descending FM chirp plus a 55Hz thump |
| Typing | The tick at 30%, on every third character |
| Decrypt | 60ms bitcrush stutter |
| Page change | 900ms granular metallic swell, resolving to one detuned tone |
| 404 | 300ms tape-stop into hiss |
| Ambience (Ship, Cryo) | A sparse dissonant drone |

- **Never:** synthwave, orchestral hits, or Halo/Destiny pastiche (08 §5).

---

## 10. Copy

**Voice.** Clinical and bureaucratic on top; dread or deadpan corporate cheer underneath (06 §7). The reader is addressed as "Analyst".

**File IDs.** Format: `TC4-<CODE>-<NN>-<NNN>`.

| Code | Section |
|---|---|
| BR | Briefing |
| ST | Story |
| IX | Index pages |
| ZN | Zones |
| SH | Shells |
| FX | Factions |
| SP | Ship |
| CX | Codex |
| AB | About |
| ER | Errors |

- `NN` is the subject's position in reading order; index pages are `00`.
- `NNN` is the record number; `000` is the page itself.

**Formats.**
- Dates are written `2893.03.20`, only where canon gives a date; otherwise `28XX.--.--`.
- Breadcrumbs use `//`.
- Status flags: `[OK]`, `[NOT RECOVERED]`, `[REDACTED]`, `[DATA PENDING 2026-12-08]`.

**Quoting.**
- Official text: in quotation marks, with a `SRC: BUNGIE / <source>` line and the `[OFFICIAL]` badge.
- Wiki transcriptions: quoted, with `[COMMUNITY]`.
- Paraphrase never takes quotation marks.

**Don't:**
- invent lore;
- leave a wiki-only fact without its badge;
- use cyberpunk clichés or emoji;
- put arrows on internal links (`↗` marks external links only).

**Briefing copy block** (the only copy on the hero):
> `FILE TC4-BR-00-001 // ACCURACY [NOT GUARANTEED]`
> **30,000 COLONISTS. ONE SILENCE.**
> "The UESC Marathon ship left Mars for the Tau Ceti solar system in 2472. It arrived 300 years later. Then… silence."
> `SRC: BUNGIE / CRYO ARCHIVE OVERVIEW` `[OFFICIAL]`
> `[ BEGIN DEBRIEF ]`

---

## 11. Accessibility

- **Contrast.**
  - All text meets WCAG AA.
  - Acid only ever sits on black (17.4:1) or forms its own band (C3).
  - `tools/check-contrast.mjs` is a pre-publish script (the repo has no CI). It checks:
    - every token pair;
    - every §3.2 ink pair, at 4.5:1;
    - the Thief outline motif against void, at 3:1.
- **Focus.** White L-brackets, or `--spot-ink` L-brackets inside title blocks and spines. A skip link is provided.
- **Keyboard.** Everything is operable from the keyboard:
  - toggles are radiogroups;
  - gates are `<button aria-expanded>`;
  - Enter triggers hold-to-exfil.
- **Semantics.**
  - Vertical names are mirrored in a visually hidden `<h1>`.
  - Redacted text has an `aria-label` giving its true state.
  - Decorative marks are `aria-hidden`.
- **Motion.** As in §8.
- **Size.** Reading text is at least 17px. Micro text never carries essential information on its own.

---

## 12. Legal, credit, provenance

**Footer disclaimer** (verbatim):
> **Unofficial fan site.** Not affiliated with, endorsed, sponsored, or approved by Bungie, Inc. Bungie, Marathon, and the Marathon logo are trademarks or registered trademarks of Bungie, Inc. in the United States and other countries. Game images, footage, and lore excerpts © Bungie, Inc., used for non-commercial fan purposes. This site does not accept donations or advertising. Rights holders may request removal: [contact].

**Rules.**
- No monetisation of any kind.
- **Credits.** `/about/` credits every image used, drawing on two manifests:

| Manifest | Entries | Notes |
|---|---|---|
| `assets/official/manifest.json` | 90 | — |
| `manifest-refs.json` | 131 | Each entry has a `tier`. 78 lack a direct file URL; 77 of those have a page URL. The 78th is our own swatch sheet, which is never published |

- **Every image used must have a manifest entry**; `check-manifests.py` must pass.
- **Provenance.** The provenance log lists every mark and icon we drew.

---

## 13. Performance budget

| Metric | Budget |
|---|---|
| LCP | ≤ 2.5s (4G, mid-range phone) |
| CLS | ≤ 0.05 |
| INP | ≤ 200ms |
| Hero AVIF | ≤ 300KB at 1600px; ≤ 450KB at 2560px; ≤ 140KB for the 640px portrait crop |
| Initial weight | ≤ 1.2MB |
| JS | ≤ 60KB gzipped |
| Fonts | 6 families, Latin subset, `font-display: swap`; preload only `--f-wide` and `--f-mono` |

---

## 14. Build plan

| Action | Items |
|---|---|
| **Keep** | `tools/gen-pages.mjs`, `js/dither.js`, `fitName` (generalised into `fitText`, T4), the codex and memory ideas, the exfil ending |
| **Retire** | `js/figure.js` as primary art, the old palette and fonts, the eight improvised shell themes |
| **Add** | `tools/derive-images.py`, `tools/check-contrast.mjs`, `tools/acid-area.mjs`, `js/data/*`, the zones, factions, Ship, Codex and About sections, and `404.html` |
| **Already present** | The manifests, and `tools/measure/` (floods, dominant, seams, slab, quiet, ortho, period, light, check-manifests). Every script there has a usage docstring |

---

## 15. Acceptance (QA)

**Imagery and marks**
- [ ] `check-manifests.py` passes, and every image used carries a caption credit.
- [ ] No text sits on any image (D17). Copy blocks are solid.
- [ ] No Bungie mark is rebuilt. None of the §5.3 forbidden motifs appears. The meta strip holds only the file ID, chapter code, counter and badge.

**Colour**
- [ ] **C1.** One `--spot` per chapter, with no two adjacent non-black chapters. Acid controls: BEGIN DEBRIEF on the Briefing, the Exfil band elsewhere, and none on 404.
- [ ] **C2.** `tools/acid-area.mjs` counts pixels within ΔE 6 of `#C0FE04` in screenshots at 1440×900 and 390×844, one viewport at a time, on every page. Every frame must be ≤ 10%. If a page fails, apply the C2 spacer.
- [ ] **C3.** Acid appears only on void, on black spines, or as the band.

**Layout**
- [ ] **L1.** Spine names read top to bottom, the meta strip sits inside the spine, only polarities (a) and (b) are used, and there is no spine below 1024px.
- [ ] **§3.6.** Only X1–X6 are used, each only in its own row. §6.3 motifs appear only as listed. **C9:** no more than one ambient element per viewport. **C10:** only the two listed exceptions.

**Content**
- [ ] Every claim carries a badge, and paraphrase never appears in quotation marks.

**Motion and sound**
- [ ] Reduced motion: no animation and no content lost. No more than 3 flashes per second.
- [ ] Sound is off by default.

**Responsive and performance**
- [ ] No horizontal overflow at 390px.
- [ ] The §13 budget is met on the Briefing and on one shell page.

**Legal**
- [ ] The disclaimer is on every page, and there is no monetisation.

---

## 16. Rule audit (rule × template)

**How to read it.**
- There is one table per rule ID in §3. Each cell cites the section that applies the rule.
- "—" means the rule has no surface on that template; the reason follows in brackets where it isn't obvious.
- Templates:
  - Brief = Briefing (§4.1)
  - Story (§4.2)
  - Zone (§4.3)
  - Shell (§4.4)
  - Fact = Faction (§4.5)
  - Index (§4.6)
  - Ship (§4.7)
  - Codex (§4.8)
  - About (§4.9)
  - 404 (§4.10)

**Status.** These cells were written by reading the cited sections of v1.5. They have **not** been independently re-reviewed after the v1.5 changes, because round 5 was the last review round. The following can only be confirmed at build time:
- C2: `tools/acid-area.mjs`
- §11 contrast: `tools/check-contrast.mjs`
- §12 manifests: `tools/measure/check-manifests.py`
- T4 results: real font metrics

### C1: `--spot`, one per chapter

| Template | Cell |
|---|---|
| Brief | black (§4.1) |
| Story | black for Acts 1–3, violet for Act 4, black for the finale; never two adjacent non-black chapters (§4.2, §3.7) |
| Zone | the subject flood; the toggle swaps it in place (§4.3) |
| Shell | the title-block flood (§4.4); the Thief outline uses the same `--spot` (§6.3) |
| Fact | flood (§4.5) |
| Index | black (§4.6) |
| Ship | black (§4.7) |
| Codex | black (§4.8) |
| About | black (§4.9) |
| 404 | black (§4.10) |

### C1 / D18 / D19: acid controls, one per page

| Template | Cell |
|---|---|
| Brief | BEGIN DEBRIEF; no Exfil band, per D19 (§4.1) |
| Story | the band, as hold-to-exfil (§4.2); gates use nav-button DECRYPT (§5.2) |
| Zone | the band (§4.3) |
| Shell | the band (§4.4) |
| Fact | the band (§4.5) |
| Index | the band; OPEN FILE is a nav button (§4.6) |
| Ship | the band; DECRYPT and OPEN VAULT are nav buttons (§4.7, §5.2) |
| Codex | the band (§4.8) |
| About | the band (§4.9) |
| 404 | none (§4.10) |

### C1(b–d): other acid uses

| Template | Cell |
|---|---|
| Brief | spine ink (§4.1); nav underline (§5.1); intro square (§5.1) |
| Story | spine ink in Acts 1–3 (§4.2); nav underline (§5.1) |
| Zone | region label (§4.3); nav underline (§5.1) |
| Shell | nav underline (§5.1) |
| Fact | nav underline (§5.1) |
| Index | nav underline (§5.1) |
| Ship | spine ink (§4.7); nav underline (§5.1) |
| Codex | spine ink (§4.8); nav underline (§5.1) |
| About | spine ink (§4.9); nav underline (§5.1) |
| 404 | nav underline (§5.1) |

The page-change square (§8) appears on every template.

### C2: acid area ≤ 10%

| Template | Cell |
|---|---|
| All | Measured by `tools/acid-area.mjs` (§15). The spacer rule applies if a page fails (§3.1 C2). Estimates are in §3.1 C2 |

### C3: acid placement

| Template | Cell |
|---|---|
| Brief | button on the `--void` copy block (§4.1) |
| Story | spine ink on black (§4.2); band over the finale (§4.2) |
| Zone | label on the `--void` copy block (§4.3) |
| Shell | band on `--void`; no acid in the title block (§4.4) |
| Fact | band on `--void` (§4.5) |
| Index | band on `--void` (§4.6) |
| Ship | spine ink; band (§4.7) |
| Codex | spine ink; band (§4.8) |
| About | spine ink; band (§4.9) |
| 404 | — (no acid control, §4.10) |
| All | top-bar underline on `--void` (§5.1) |

### C4: floods

| Template | Cell |
|---|---|
| Brief | — |
| Story | Act 4 spine (§4.2) |
| Zone | spine (§4.3) |
| Shell | title block; mobile band (§4.4) |
| Fact | spine (§4.5) |
| Index | — (§4.6) |
| Ship | — (§4.7) |
| Codex | — (§4.8) |
| About | — (§4.9) |
| 404 | — (§4.10) |

### C5: finish

| Template | Cell |
|---|---|
| All | No gradients, shadows or blur. 1px rings on controls (§5.4) and borders on cards (§5.2). Keybind radius 2px (§5.4) |

### C6: no rarity colours

| Template | Cell |
|---|---|
| All | None used. The Thief motif uses `--spot` (§6.3) |

### C7: livery swatches

| Template | Cell |
|---|---|
| Brief | — |
| Story | — |
| Zone | 7 swatches (§4.3, §3.8) |
| Shell | 7 swatches (§4.4, §3.8) |
| Fact | — (§3.1 C7) |
| Index | — |
| Ship | — |
| Codex | — |
| About | — |
| 404 | — |

### C8: hatch and brackets

| Template | Cell |
|---|---|
| Brief | `[OFFICIAL]` badge on the copy block (§4.1, §5.2) |
| Story | badges on timeline rows; hatched gates (§4.2, §5.2) |
| Zone | badges; hatched image placeholders (§4.3, §7.2) |
| Shell | badges (§4.4 body); roster L-brackets (§4.4); archetype box instead of hatch (§4.4) |
| Fact | `[COMMUNITY]` agent badge (§4.5) |
| Index | empty-slot hatch on the zones index (§4.6); selected row ✓ (§4.6) |
| Ship | hatched vaults and gate (§4.7, §5.2) |
| Codex | badges and the classification filter (§4.8) |
| About | — (the tier labels are text, §4.9) |
| 404 | — (§4.10) |

### C9: one ambient element per viewport

| Template | Cell |
|---|---|
| Brief | X1 on the hero (§4.1) |
| Story | X1 on the Act 1 and Act 4 heroes (§4.2) |
| Zone | X1 (§4.3) |
| Shell | X1, or X5 instead of X1 on Recon (§4.4, §6.3) |
| Fact | — (no hero, §4.5) |
| Index | X1 on zone and shell heroes; none on the faction index (L3, §4.6) |
| Ship | X1 on the CH 1 and CH 3 heroes (§4.7) |
| Codex | ticker; no hero (§4.8) |
| About | — (§4.9) |
| 404 | — (the scatter runs once, §4.10) |

### C10: geometry

| Template | Cell |
|---|---|
| Brief | marks only (§5.3) |
| Story | 45° notch and the X4 diamond lattice (§3.7) |
| Zone | X4 on the Perimeter-Symbiosis spine (§4.3, §3.6) |
| Shell | X5 ring, the listed exception (§3.6); Destroyer bar, Bishop 45° cut, Rook rotates the `<img>` inside a 0° frame (§6.3) |
| Fact | marks only (§5.3) |
| Index | ✓ built from two 45° strokes (§5.5) |
| Ship | marks only (§5.3) |
| Codex | marks only (§5.3) |
| About | marks only (§5.3) |
| 404 | marks only (§5.3) |
| All | play triangle on the media cursor, the listed exception (§5.4, §5.5) |

### T1–T3: type voices

| Template | Cell |
|---|---|
| All | Each component names its one face (§3.3, §5). Caps everywhere except `--f-read` and mono descriptions (§3.3). Giant: spine or title-block names (L1, §4.4) or T4 headlines. Micro: meta strip, captions, file IDs (L1, §5.2) |

### T4: `fitText` / `fitName`

| Template | Cell |
|---|---|
| Brief | headline (§4.1) and spine name (L1) |
| Story | copy-block headlines on Acts 1 and 4 (§4.2) and spine names (L1) |
| Zone | copy block and spine name (§4.3, L1) |
| Shell | name box (§4.4) |
| Fact | spine name (L1) |
| Index | copy block (§4.6) |
| Ship | copy blocks and spine names (§4.7) |
| Codex | spine name (§4.8) |
| About | spine name (§4.9) |
| 404 | fixed `--t-h1` (§4.10) |

### L1: spine

| Template | Cell |
|---|---|
| Brief | polarity (b) (§4.1) |
| Story | (b) in Acts 1–3, (a) in Act 4 (§4.2) |
| Zone | (a) (§4.3) |
| Shell | — (D15) |
| Fact | (a) (§4.5) |
| Index | — (L3) |
| Ship | (b) (§4.7) |
| Codex | (b) (§4.8) |
| About | (b) (§4.9) |
| 404 | — (§4.10) |

### L2 / D17: images; no text on them

| Template | Cell |
|---|---|
| Brief | hero plus overlapping copy block, D17(i) (§4.1) |
| Story | heroes plus copy blocks; captioned mosaics; finale band, D17(ii) (§4.2) |
| Zone | hero plus copy block, with the toggle inside the block (§4.3) |
| Shell | header cover crop, the L2 exception (§4.4, §7.1); captioned plates (§4.4) |
| Fact | agent strip and captioned plates (§4.5) |
| Index | media plus copy block (L3, §4.6) |
| Ship | heroes plus copy blocks (§4.7) |
| Codex | — (§4.8) |
| About | — (§4.9) |
| 404 | — (§4.10) |
| All | media cursor, D17(iii), on desktop pages that carry plates or heroes (§5.4) |

### L3: left rail

| Template | Cell |
|---|---|
| Index | yes (§4.6) |
| All others | — |

### L4: shell title grid

| Template | Cell |
|---|---|
| Shell | yes (§4.4) |
| All others | — |

### M1–M3: motion

| Template | Cell |
|---|---|
| All | Stepped title reveals; hover inversion; page change (§8). Reduced motion (§8) |
| Brief | the intro blink is 0→1→0→1 in steps over 500ms (§5.1), within M2 |
| Shell | eases on movement only: Destroyer and Vandal motifs (§6.3). Triage makes a single flash (§6.3, M2) |

### §3.6: treatments

| Template | Cell |
|---|---|
| All | X2 and X3 via the page change (§8) |
| Brief | plus X1 (§4.1) |
| Story | plus X1, and X4 in Act 4 (§4.2, §3.7) |
| Zone | plus X1, and X4 on Perimeter-Symbiosis (§4.3) |
| Shell | plus X1; X5 on Recon; X6 on Sentinel; X2 on the Assassin plates (§6.3) |
| Fact | nothing more (§4.5) |
| Index | plus X1 on zone and shell heroes (§4.6) |
| Ship | plus X1; X3 on decrypt (§4.7, §5.2) |
| Codex | nothing more; no gates (§4.8) |
| About | nothing more (§4.9) |
| 404 | plus the X2 scatter (§4.10) |

### §3.7: Story chrome states

| Template | Cell |
|---|---|
| Story | Acts 1–4 (§4.2) |
| All others | — |

### Decisions

| Decision | Applied in |
|---|---|
| D1 | §3.6, §5.3, §5.5 |
| D2 | §3.1 |
| D3 | §3.1 |
| D4 | §5.3 |
| D5 | §3.3 |
| D6 | §4.7, §5.2 |
| D7 | §14 |
| D8 | §9 |
| D9 | §6.2 (Bishop), §6.1 (the Symbiosis caption), §4.6 (empty slot) |
| D10 | §6.1 |
| D11 | §6.1 (Act 3) |
| D12 | C1 |
| D13 | §6.1 (Perimeter, Outpost) |
| D14 | §4.4 |
| D15 | §4.4 |
| D16 | §4.4 body |
| D17 | L2 table above |
| D18 | C1 / D18 table above |
| D19 | §4.1 |
