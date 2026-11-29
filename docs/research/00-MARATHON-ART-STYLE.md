# Marathon (Bungie, 2026): the art style in 15 points

Master study, compiled 2026-11-29 from nine research files (`research/01`–`09`) and the official image library in `assets/official/` (221 image files: 90 press-kit, store and site images catalogued in `assets/official/manifest.json`, and 131 references catalogued in `assets/official/manifest-refs.json`, one of which is our own derived swatch sheet). This file is the **ruling on the art style**: what it is and why. It supersedes `STYLE-STUDY.md`. The numbered research files hold the evidence and URLs.

**Binding site rules live in `DESIGN-SPEC.md` §3.** Where a "Site implication" below and the spec differ, the spec wins.

**Status of the game on this date:**
- Launched 2026-03-05.
- Season 2 "Nightfall" began 2026-06-02.
- Nightfall Refresh wipe on 2026-10-06.
- "Symbiosis" ships 2026-12-08 and has not shipped yet. It brings a fungal Perimeter, the Bishop shell and permanent PvE.
- A new zone and the return of the Pfhor are planned for March 2027.

**Evidence tags used below:**

| Tag | Meaning |
|---|---|
| **[OFFICIAL]** | Bungie's own words or files |
| **[MEASURED]** | Read from official CSS, SVG or pixels |
| **[REPORTED]** | Press |
| **[OBSERVED]** | Our reading of an official image |
| **[COMMUNITY]** | Fan wiki or guide (often transcribing in-game text) |
| **[INFERENCE]** | Our interpretation |

**Quotation marks.** Text in quotation marks is verbatim. For the ArtStation Art Blast, only the excerpts listed as verified in `research/sources/artstation-art-blast-2026-06-18.txt` are quoted; everything else from that page is paraphrased without quotation marks.

**Point structure.** Each point gives:
- **What**: the evidence;
- **Why**: the developers' stated intent, or our marked [INFERENCE];
- **In the work**: where it shows in official images, where useful;
- **Site implication**: how the spec applies it (binding text in DESIGN-SPEC §3).

---

## What we got wrong before (corrections to `STYLE-STUDY.md`)

| Old belief | Corrected by evidence | Source |
|---|---|---|
| Acid `#CFFF04` | **`#C0FE04`**, from the site CSS `--primary` and all 78 fills in the official logo SVG | 04 §1a, 07 §1.3 [MEASURED] |
| Warm paper `#E4E6DF` as the base | The brand base is **pure black `#000`**. The pale register is cool or neutral (`#FFFFFF`, `#D4DDE8`, `#DFEDDD`) and is a minority, under 10% of the library | 04 §0, 01 §5 [MEASURED] |
| Steel `#9A9E97`, cobalt `#2440FF`, signal `#FF2E4C` | Pure greys (`#717171`, `#555`, `#1C1C1C`). World cobalt is **`#2F52AE`/`#13309C`**. Red is **crimson `#B50D30`–`#BA1A26`**; promo red is `#F40042` | 01 §5, 04 §1 [MEASURED] |
| "High fashion" influence | Cross wrote **"Product and apparel design"**; "high fashion" was 80.lv's paraphrase. His list also includes Death Stranding, God of War and The Last of Us | 02 §2 [OFFICIAL] |
| Archivo plus Martian Mono | The real system is three in-game voices plus a brand face: IvyPresto Headline (serif), custom **Marathon Shapiro Wide 65** (wide grotesk), **PP Fraktion Mono**, and **KH Interference** (Kurppa Hosk's KH Type) | 03 §1 [MEASURED/OFFICIAL] |
| Serif reserved for Durandal | In-game the serif sets **proper names and screen titles**: shell names, EXFILTRATED, ONI | 03 §4 [OBSERVED] |
| Sentinel role unknown | **Defensive Strategist**, Season 2 | 05 §1 [OFFICIAL] |
| (missing) | **Bishop**, the "Hunter Killer", ships with Symbiosis. Rook is a no-loadout scavenger **"frame"** | 05 §1 [OFFICIAL] |
| Procedural art only | The style is defined by **official renders**. Procedural dither is an ornament layer, not a replacement for art | user brief; this study |
| The 2023 high-key look is "the" look | The shipped look (Dec 2025 onward) is **"dark, gritty, and grounded"**: graphic product objects inside a dark, photographic world | 02 §3 [OFFICIAL] |

---

## The 15 points

### 1. Graphic Realism: two halves held in tension
- **What.** Bungie's production term, from Joseph Cross, 2023 [OFFICIAL]. One half is "a simplified/deconstructed universal design language, strong graphic design and color statements, and limited materials". The other is "realistic proportions & scale, implied functional & detail, and a generally grounded world". The goal is a visual "brand" of science fiction, achieved through "freedom in limitation through a defined set of executional constraints".
- **Why.** In a genre of familiar mechanics, "art had potentially more of a responsibility for creating interest" (Cross, 2026) [OFFICIAL via press].
- **In the work.** Flat-painted shells and props in lifelike scale and light: `runners/destroyer-ranked-skin-01.jpg` and `environments/dec2025-press-10.jpg` (Marsh).
- **Site implication.** Two layers, always:
  - **Graphic layer:** type, marks, colour slabs and UI chrome. It is crisp, flat and constrained.
  - **World layer:** official renders and key art. It is atmospheric and photographic.
  - The site never fakes the world layer with illustration, and never textures the graphic layer.

### 2. "Make weird cool": the core tension
- **What.** The art team's rallying cry, from the ArtStation Art Blast, 2026-06-18, signed by Vinton and Sussman [OFFICIAL]. Its three pillars are "product design realism, graphic design boldness, and … Marathon weirdness". The intended mood is "tense, mysterious, and occasionally unsettling". The core tension, in paraphrase: functional against abstract, familiar against strange, beautiful against unsettling. The thesis: "**The goal is coherence, not simulation**".
- **Lineage.** Brian Vinton describes the same idea as "graphic retro futurism": retro roots, oddball cool, modern tech [OFFICIAL via press, Space.com and Game*Spark interviews; excerpt not saved in research/sources].
- **Why.** "Make the weird and unexpected look cool, in a uniquely Bungie and Marathon way" (Vinton) [OFFICIAL]. Strangeness is the brand's point of difference, and it must stay controlled ("coherence") so the world reads as one designed thing.
- **Site implication.** Every page gets one deliberately strange element, rendered with full polish. Examples:
  - an organic image intruding on the grid;
  - a misregistered layer;
  - one oversized cropped numeral.

  Never two on one page. Coherence wins over spectacle.

### 3. Product-design realism
- **What.** The team treats color, materials, finish and function as one discipline (CMF): "Restrained palettes, purposeful accents, and clear material relationships" [OFFICIAL, verified excerpt]. Implied functionality is described in paraphrase. Press reports that Cross's style guide drew on **IKEA flat-pack and Nike sneaker culture**, and that it allowed no screws or bolts, little rust and very little metal [REPORTED, Kotaku's framing of the ReaderGrev interview, not a verified direct quote; 02 §2]. Philip Asher names **translucent DualShocks** and 90s PlayStation ads as "huge influences" [REPORTED].
- **In the work.**
  - **Matte appliance plastics:** white, acid and red panels. Seen on `runners/thief-collectors-statue-01.jpg` and the Destroyer ranked skin.
  - **Satin black rubber.**
  - **Translucent tarps and film.**
  - **Emissive pixel eyes.**
  - Metal reads as painted or anodised.
- **Why.**
  - Runners are consumer-grade bodies sold by corporations [OFFICIAL fiction: "moddable biosynthetic bodies"].
  - Treating gear as product design makes the satire legible: cool kit, disposable people [INFERENCE].
  - The material limits also give the realism half (point 1) a clean surface to read against.
- **Site implication.** UI surfaces behave like product parts:
  - flat fills with a 1px edge;
  - no gloss, no bevels, no drop shadows;
  - translucency only as a solid at reduced opacity (e.g. `rgb(255 255 255 / .04)` panels, as on the Creators portal [MEASURED]);
  - never glassmorphism blur.

### 4. Graphic design is the worldbuilding
- **What.** "Graphic design became one of our most powerful worldbuilding tools." [OFFICIAL, Art Blast, verified excerpt]. In paraphrase, the same text says labels, markings, patterns and graphic hierarchy are what set readability, scale, mood and identity. The world is drawn the way corporations would draw it.
  - Kurppa Hosk built the six faction identities and the "world document" website [OFFICIAL, kurppahosk.com].
  - Runners carry sponsor-style livery because they are illegal contractors who still want sponsor visibility. Cross cites *The Running Man* [REPORTED].
- **In the work.**
  - The NuCaloric "187" drink ad (`factions/nucaloric-187-ad-yt.jpg`).
  - UESC hull lettering (`environments/uesc-colony-night-landscape.jpg`).
  - Stencil numerals on architecture (`runners/sentinel-s2-media-03.jpg`, the giant "08").
  - Hazard-stripe livery, part codes, QR patches.
- **Why.**
  - Graphics replace surface complexity: a label explains a machine without modelling it (implied functionality, paraphrased from the Art Blast).
  - In a corporate proxy war, branding is how power shows, and the setting is a satire of that [REPORTED, Aftermath; Cross on runners wanting sponsor visibility].
- **Site implication.** Every label on the site must mean something in the fiction: a file ID, a zone code, a faction, a classification. **No decorative fake text.** All marks are our own inventions; see the guardrails section.

### 5. Black, white, and one spot colour
- **What.** The official web system uses exactly `#000`, `#FFF`, `#717171`, `#1C1C1C`, `#555`, **`#C0FE04`** and `#F24723`. It has no decorative gradients, no drop shadows and only `border-radius: 0` [MEASURED, site CSS]. The only gradient is one transparent-to-black edge fade (`linear-gradient(90deg,#0000 0%,#000 100%)`). `box-shadow` appears only as 1px rings (`0 0 0 1px var(--primary)` / `var(--foreground)`), which are outlines, not shadows.
  - The accent is **one swappable variable**:
    - `--primary` is acid by default;
    - white in some sections;
    - Nightfall violet **`#5200FF`** in Season 2. A deeper violet `#3F01FB` is the Creators portal accent [MEASURED, CSS, 07 §1.3]. An earlier `#3F01FC` "Deluxe band" value was withdrawn: re-measurement found no such band;
    - orange-red `#F24723` on error pages.
  - **Acid always carries black type.** The contrast is about 17:1 [MEASURED].
  - **In-game, lime is a state colour** [MEASURED, 09 §4]. In-game lime is `#AFE705`. It appears only on **run, commit and success**: PREPARE, CONVERT ITEMS, the EXFILTRATED band, region labels and energy counters. Navigation CTAs are **near-white `#E5E5E5`**.
- **Why.** Cross's "strong graphic design and color statements" [OFFICIAL, thread], and the Art Blast's stark colour accents (paraphrase), use colour as signal, like livery and safety colour, not as general saturation.
- **Site implication.**
  - **Two tiers** (DESIGN-SPEC §3.1, D12).
    - **Tier 1:** one **surface** colour (`--spot`) per page chapter (DESIGN-SPEC C1).
      - Black on neutral pages.
      - The subject flood on shell, zone and faction pages.
      - Violet on the Story page's Act 4 only.
    - **Tier 2:** **acid as the state colour**. It marks commit and progress: BEGIN DEBRIEF, the Exfil band, "you are here" marks. There is at most one acid control per page (DESIGN-SPEC D18; DECRYPT is a near-white nav button).
      - Acid is also the **identity ink** of black spines.
      - It is never placed on pale or white surfaces.
  - Acid stays at or below 10% of screen area.
  - Ordinary navigation buttons are near-white.
  - Context swaps the spot: Nightfall violet (Story Act 4), faction or shell hue.
  - Error orange appears on the 404 page as its scatter block; the 404 spot stays black (DESIGN-SPEC §4.10).

### 6. One room, one hue
- **What.** Interiors are lit as single-hue floods, and the HUD names the sector. Red-orange "MAINTENANCE", green "BIO-RESEARCH", blue interiors and a magenta lounge [MEASURED, HUD and environment samples].
  - Shell cinematics flood the whole frame with one hue: Thief is chartreuse, Recon crimson, Sentinel red with lime [OBSERVED, `runners/*-cinematic-yt.jpg`].
  - Shell bio art uses **one monochrome wash per shell** [OBSERVED, 05 §2].
  - Faction screens take over the palette with the faction pair (CyberAcme: `#0000E8` plus green) [OBSERVED, 03 §4].
- **Why [INFERENCE].** This is point 5 at room scale: monochrome plus one spot, applied to space.
- **Site implication.**
  - Each zone, shell and faction page owns **one flood hue**, used on its spine or title block and as its `--spot`.
  - Story acts use black spines, except Act 4 (violet).
  - Body text never sits on a flood. It returns to black or the pale register.

### 7. The world palette: cobalt and crimson under the acid
- **What [MEASURED across 90 images, 01 §5].**
  - **Blue/cobalt is the dominant world hue:** 24% of all pixels and 30% of environments. Centres are `#2F52AE` and `#13309C`; navy deeps are `#080714` and `#0D162D`.
  - **Crimson is the second signal:** `#B50D30`–`#BA1A26`; armour reds `#9D122E`/`#C0032D`.
  - Lime is about 9% of all pixels but 48% of logos and type.
  - Hazard yellow is `#B2AF25`. Teal is `#369F8B`/`#52BCB2` (NuCaloric architecture). NuCaloric magenta is `#CD0F60`.
  - **UI is near-black panels.** The near-black category is about 40% of UI pixels. `#131316` itself is about 19%, or about 27% together with `#121316` (`palette-aggregate.json`). Colour appears only in thin chips.
- **Key art.** Hard-edged mosaics of red, cobalt and lime panels: `keyart/standard-keyart-16x9.jpg`, `keyart/reveal-keyart-16x9.jpg`.
- **Why [INFERENCE].**
  - Cobalt is the UESC and night; crimson is danger and the alien interior.
  - Keeping the world in two deep hues lets the acid brand layer and the one-hue rooms read as signal against it.
- **Site implication.** The brand layer is acid on black. The world layer brings cobalt and crimson through the official images themselves. Do not invent new saturated hues; take floods from the measured table in the design spec.

### 8. Three typographic voices, and "fontslop" by design
- **What [MEASURED/OBSERVED, 03].**

| Voice | Typeface | Used for |
|---|---|---|
| (a) Editorial / name | **IvyPresto Headline** caps (high-contrast serif) | Proper names and screen titles |
| (b) Industrial / action | **Marathon Shapiro Wide 65** caps (wide grotesk) | Nav, buttons, labels |
| (c) Machine / data | **PP Fraktion Mono** (sentence case for descriptions, caps for labels) | Everything readable |
| Brand signal | **KH Interference** (KH Type; caps-only, monospaced, 45° grid) | Small labels and CTAs on the web |

  - UI designer Elliott Gray: "Don't think for a second that we're gonna remove the SAUCE" (#fontsloptakeover). The mix is deliberate [OFFICIAL via press].
  - Bungie fixed **legibility and navigation, not the style** [REPORTED].
- **Why [INFERENCE from 03].** Each voice is a register of the fiction:
  - serif = editorial and fashion (the authored character);
  - wide grotesk = industrial product;
  - mono = the machine reading you.

  The clash is the corporate-machinery feel the UI is meant to have.
- **Site implication.**
  - Use open-licence stand-ins:

| Role | Stand-in |
|---|---|
| Serif | Instrument Serif |
| Wide grotesk | Anybody at wdth 130, wght 600 |
| Mono | Geist Mono |
| Brand signal | Share Tech Mono (chosen in DESIGN-SPEC §3.3 for its squared construction; Space Mono is the metric-closer fallback) |
| Long-form lore reading | Geist sans, an addition the game doesn't need |

  - Keep the voices strictly separate. Never self-host Bungie's font files; they are licensed retail fonts and a custom cut.

### 9. Extreme scale contrast and Swiss asymmetric composition
- **What.**
  - Display type on the official site reaches **141px against 15px body (9.4:1)**, at **80–85% line-height and −0.02em tracking**, all caps [MEASURED].
  - Key art has almost no middle sizes: type is enormous (wordmark, stencil numerals) or microscopic (meta columns, codes) [OBSERVED].
  - The **vertical wordmark slab takes 25.0% of the width** of the 2025 reveal key art (998/4000 px), but **one-fifth in launch-era art**: 20.0% standard, 19.6% deluxe. In 9:16 it becomes a horizontal band of 19.3% of the height. Its polarity is lime with black type or black with lime type, never on a photo [MEASURED, 09 §1a].
  - The in-game Shell Select **left rail is 25.6%** [MEASURED].
  - A narrow **meta column** of micro-marks runs **inside the slab, at its left edge, left of the wordmark** [MEASURED, 09 §1a]:
    - In the standard art it sits at x 2.1–3.0% of the frame, within the 0–20% slab; in the reveal art at x 3.8–5.0%, within 0–25%.
    - Its order is barcode, X, square target, "28 93", checker glyph, then the vertical slogan.
  - The wordmark **reads top to bottom**, with letters rotated clockwise (verified by eye on `keyart/standard-keyart-16x9.jpg`). In the standard art the bottom 30% of the slab is left empty apart from "TM", "+" and the emblem.
  - **Panels butt with 0px gutters.** Each panel gets its own scale (macro face, medium figure or wide tableau) and its own temperature [MEASURED, 09 §1b].
  - **The camera is low**, at the runner's waist or below, looking up [OBSERVED].
  - Compositions are asymmetric, with large empty fields (60–80% empty on merch and Collector's Edition shots), hard-edged panel mosaics, and oversized numerals cropped by the frame.
  - Vinton traces the original Marathon's DNA to **Swiss graphic design** plus Bungie's industrial sci-fi [OFFICIAL, Game*Spark].
- **Why.** Swiss lineage [OFFICIAL]: scale contrast does the work illustration would otherwise do. One huge mark plus fine print reads as both poster and document, which is the brand's two-layer idea (point 1) [INFERENCE].
- **Site implication.**
  - A 12-column grid.
  - A full-height colour **spine** (vertical slab) on hero and chapter openers, at 20% of the width as in launch-era art. Its name reads top to bottom.
  - A meta strip inside the spine's left edge, with **our own content and order** (file ID, chapter code, record counter, classification). Never Bungie's barcode / X / target / '28 93' sequence.
  - Two type sizes dominate each composition: giant and micro.
  - Crop type off the edge on purpose.
  - Keep emptiness generous.

### 10. Technical marks and hairline construction
- **What [OBSERVED/MEASURED].**
  - "+" registration crosses at panel corners.
  - Small filled squares at viewport and banner corners.
  - **L-shaped corner brackets** as the focus state.
  - **45° hatching** for empty, depleted or locked.
  - Boxed keybind glyphs; bracketed readouts `[ E 073 ]`.
  - 1px hairlines.
  - Footer grids built with `gap: 1px` so the background shows through as rules.
  - Rounded pills only for status counters.
  - Radius 0 everywhere else.
  - **Repeating edge-tape text:** one word repeated along an edge as a border, like "-SEAL-SEAL-SEAL-" or "ATTACH ATTACH" [OBSERVED, `runners/vandal-runner-blog-03.jpg`, `runners/triage-runner-blog-04.jpg`].
  - Repeating rotated label strips; ghost words such as "UNIQUE UNIQUE" behind vault tiles.
- **Why [INFERENCE].** These are the marks of print production and CAD: registration, crop, hatch. They make every screen feel like a technical document or a manufactured part, and they replace decoration with information.
- **Site implication.**
  - These marks are the site's whole ornament vocabulary.
  - Hatching means **unavailable, locked, redacted or unverified** (the `[COMMUNITY]` / `[SPECULATION]` / `[DATA PENDING]` badges), and nothing else.
  - L-brackets mean **focused, selected or current**, and nothing else.

### 11. Telemetry grammar and the in-world voice
- **What.** The official site is "a world document, with fragmented transmissions and restricted zone data" (Kurppa Hosk) [REPORTED]. Example copy: "TAU CETI IV // SURFACE DATA … Accuracy is not guaranteed. Information is limited." [OFFICIAL].
  - **Boilerplate syntax** [OBSERVED, in-game]:
    - `[RETAINED]`-style status flags
    - `//` breadcrumbs
    - dot leaders `CORE 1 . . . .OK`
    - dotted IDs `N9.37726153.B2.8T7`
    - `NN/NN` fractions
    - `×97` counts
    - `K` abbreviations
    - zero-padded bearings
    - `±` tolerances (`-16.68±0.05[5] KM/S`)
    - bracketed versions `[1.20]`
  - **Codex format:** `Item: ENTRY TITLE [n/N]`.
  - **Shell bios** are written as **UESC threat-evaluation dossiers** ending in a file ID, e.g. `rnnr.dstryr.fileID…` [COMMUNITY transcription].
  - Glitched copy is a copywriting device too: `TRANSMISSION INTERFER~~~~%^&*` [OFFICIAL].
  - **Tone:** clinical and bureaucratic on top; dread or deadpan corporate cheer underneath. ONI: "you have been reset".
- **Why.** The colony's fate is a mystery told through fragments (06 §1). Presenting everything as recovered, partial records makes not-knowing part of the experience; the site copy says "Accuracy is not guaranteed" [OFFICIAL]. It also echoes the 1994 game's terminals [REPORTED, 06 §6].
- **Site implication.**
  - The whole site is a recovered dossier.
  - Every lore card carries a document header (file ID, date in 28xx, classification).
  - Canon status is shown as an in-world classification ([OFFICIAL] / [COMMUNITY] badges).
  - We write our own strings in this grammar. We quote official lines only with attribution.

### 12. Rendering artifacts as ornament: dither, pixels, lattice
- **What.** Vinton: "digital dithering that you see when rendering" and "lattice structures seen with 3D printing" [OFFICIAL].
  - **On faces and transitions:**
    - Visor and eye glyphs are low-res pixel art: magenta square pupils, Destroyer's "VD"/"NS" visor glyphs, 3×3 dot-matrix chest pads on `runners/destroyer-symbiosis-art.jpg`.
    - Shell bio art and the Shell Select render carry a "+" registration grid (pitch about 8–9% of width), glitch-mosaic blocks and red/cyan chromatic offset [OBSERVED, 09 §5].
    - The bio art also carries **vertical** CRT lines. Their measured period depends on the crop: about 0.74% of width on the bottom-right quadrant of `runners/ref-wiki-bioart-rook.png`, about 2% (28px) on the full frame [MEASURED, `tools/measure/period.py`; crop sensitivity noted by the round-2 review].
  - **On key art:** a regular **dot grid** (pitch about 2.75% of width, not halftone; there is no true halftone in the library) plus film grain.
  - **In the world:** dither and voxels become matter. The Cradle's "tree" is a white voxel cloud grown from cables (`environments/the-cradle-environment.jpg`). The official site's hero fallback is a pixel-block mosaic (`web-refs/mtg-hero-fallback.jpg`).
    - Correction: `runners/runner-cutout-dither-mtg.png` is neither a cut-out nor dithered [MEASURED].
  - **Lattice:** Symbiosis's fungal "lattice" forms are the lattice made literal (`environments/perimeter-expedition-symbiosis.jpg`).
  - **Heritage:** 1-bit Mac rendering, since the original Marathon was a 1994 Mac game.
- **Why.** Vinton: modern rendering and 3D-printing artefacts fused with retro roots [OFFICIAL]. In the fiction, bodies are printed or woven and minds are copied, so the texture of making *is* the theme [INFERENCE, supported by the WEAVEworm "printing" imagery in 08 §4].
- **Site implication.**
  - Dither (X2) is the site's image and page transition treatment, with a brief chromatic offset (X3). Scanline and pixel-mosaic are not used.
  - Dither never sits on static text or permanently on an official image (DESIGN-SPEC §3.6).
  - The one exception: a full-viewport page-change transition may dither the whole screen, text included, for under 500ms (DESIGN-SPEC §3.6).
  - Lattice appears as a background pattern we generate ourselves.

### 13. Runners as authored products
- **What.** Shells moved from a generic "kit of parts" to authored characters: going from "one vehicle in a fleet" to "the Millennium Falcon" (Cross) [REPORTED].
  - "Distinct silhouettes" let players read threats [OFFICIAL].
  - **Shared grammar** [OBSERVED]:
    - synthetic faces or full helmets with glowing **pixel or square eyes**;
    - large flat appliance panels;
    - stencilled micro-type and serials;
    - **one high-chroma accent per shell**;
    - toy-like chunky modules for ability hardware (missile pods, comm blocks, drone cubes).
  - **Presentation:**
    - The shell cinematic thumbnails share one measured grid [09 §1d]:
      - the render owns the left 68%;
      - the shell name sits **vertically** at x 71.5–77.7%;
      - a boxed vertical wordmark sits at x 78–85%;
      - a lime 45° hatch block sits under the name;
      - corner crop ticks frame the title block;
      - giant pixel glyphs bleed off the right 7%;
      - one flood colour sits behind each shell.
    - On the thumbnails the shell name is set in a **wide sans**. In-game Shell Select sets it in the **serif** (IvyPresto) [OBSERVED]. DESIGN-SPEC chooses the serif (D14).
    - The bio art shares another template: a 3/4 portrait under scan overlay with `01 Set / ID-P / SN-C / MOD` reticle labels [OBSERVED].
- **Why.** When generic mercenaries became authored characters, art "had potentially more of a responsibility for creating interest" (Cross) [OFFICIAL via press]. Silhouette and one accent per shell serve readability in combat [OFFICIAL: "distinct silhouettes"].
- **Site implication.** Each shell page is a product-and-dossier spread:
  - official hero render;
  - archetype line;
  - kit;
  - a UESC threat-eval excerpt;
  - livery swatches sampled from official art;
  - the shell's flood hue as page spot.

  No invented personalities or backstories.

### 14. The shipped mood: dark, gritty, grounded, and the alien growth
- **What.** After the 2025 alpha (flat, hazy, milky light), Bungie went "dark, gritty, and grounded" [OFFICIAL, Dec 2025].
  - **What changed** [OBSERVED in the official BEFORE // AFTER video]: hard directional sun, deep shadows, god-rays, warmer grade, denser foliage.
  - **What stayed:** the graphic layer (props, hazard stripes, HUD).
  - **Measured, the colony vs the alien** [09 §3b]: man-made structures score a 52–63% orthogonality index (the share of strong edges within ±10° of horizontal or vertical; random is 22%). Alien growth scores 23–31%.
  - **The five lighting keys** [MEASURED, 09 §3a]:
    - hard sun through haze (Marsh, forest);
    - diffuse overcast fog (Perimeter at launch);
    - monochrome room flood (interiors, Cryo);
    - night with a moon key (Night Marsh, colony);
    - high-key pastel haze (Symbiosis).
  - **The colony vs the alien:** the colony is a clean, labelled prefab kit. The alien is iridescent Anomaly curtains, bioluminescence and, from Symbiosis, fungal lattices and magenta moss (`environments/symbiosis-extraction.jpg`). The 2026 story is a **steady escalation of alien takeover**: launch, then Night Marsh, then fungal Perimeter, then the March 2027 zone [OBSERVED/OFFICIAL].
- **Why.**
  - Bungie's stated aims were "dark, gritty, and grounded", "immersion" and "danger of the world" [OFFICIAL, Dec 2025]; also "Everything is potentially dangerous" (Ziegler) [OFFICIAL].
  - The growing alien takeover is the live story itself: "the unknown pushes back" [OFFICIAL, Future of Marathon].
- **Site implication.**
  - UI and type are drawn orthogonal and hard.
  - Organic shapes appear only inside official imagery (alien and Symbiosis content). Our own marks stay at 0°/45°/90°; DESIGN-SPEC C10 lists the stated exceptions.
  - The base is dark (black and near-black).
  - The pale "clinical" register is reserved for one product-like moment: the shell KIT spec sheet. Dossier cards are `--panel`.
  - The site's chrome "infects" as the reader goes deeper in the Story timeline, through four chrome states (DESIGN-SPEC §3.7). It never touches official images or static text:
    - clean;
    - damaged hairlines;
    - dense telemetry;
    - violet spine plus lattice.

### 15. Digital-material motion and anti-cliché sound
- **Motion [OBSERVED, 08; MEASURED, 07].**
  - Gameplay marketing cuts at least once a second. Narrative cinematics hold shots for several seconds.
  - Transitions are **digital-material, not optical**: dither dissolves, pixel mosaics, scanline tears, vertical-bar wipes.
  - Titles are **typed** (block cursor), **corrupted then resolved**, **slab-revealed**, **built from vertical stems**, or **slid in over-scale and settled**.
  - The official site's intro:
    - an acid square travels along the nav (0.8s ease-in-out);
    - the nav reveals via `clip-path` wipe;
    - the logo snaps in over 50ms;
    - the CTA **blinks** in opacity steps.
  - Hover is **colour inversion, never elevation**.
  - A custom bordered cursor appears over video.
  - All of it is gated behind `prefers-reduced-motion`.
- **Sound [REPORTED, 08].** Composer Ryan Lott, audio director Chase Combs:
  - "blur the line between score and sound";
  - manipulated **voice fragments**;
  - **prepared piano** cut into granular loops;
  - an Osmose MPE synth;
  - deliberately **not synthwave**, not orchestral, not Halo or Destiny.
- **Why.**
  - Motion borrows the medium's own artefacts, as the art does (point 12).
  - The score stays out of the way of gameplay information: it is mixed so it never masks footsteps or timers [REPORTED].
  - Avoiding genre clichés keeps the brand "fresh" (Cross's stated goal, point 1).
- **Site implication.**
  - Cut, don't tween. Use stepped states and dither transitions; one long "filmic" ease is reserved for hero imagery.
  - Sound is opt-in only, short granular and FM ticks, never music loops from the OST.

---

## Per-subject quick reference

### Shells (official look; details and sources in 05 and 09)

**Columns:**
- **Flood / wash** describes the official presentation hue: cinematic thumbnail, then bio-art wash.
- **Signature accents** are [OBSERVED].
- **Tagline** text is [OFFICIAL].

| Shell | Archetype [OFFICIAL] | Flood / wash | Signature accents | Tagline |
|---|---|---|---|---|
| Destroyer | Combat specialist | Cobalt (bio) | White appliance panels, red visor band, missile-pod blocks | "Initiating consciousness transfer to DESTROYER SHELL" |
| Assassin | Shadow agent | Ultramarine/indigo with pink bars | Deep hood, single red eye pinpoint | "Neural sync initiated with ASSASSIN SHELL" |
| Recon | Intel specialist | Crimson (cinematic), orange-red (bio) | Smoked visor dome, red scanner slit | "YOU CAN RUN, BUT YOU CAN'T HIDE" |
| Vandal | Combat anarchist | Pale grey-blue haze (cinematic), darker steel blue `#224259` (bio) | White blunt fringe, magenta square pupils, orange chevrons | "CYBERNETICS TUNED, READY TO RUN" |
| Thief | Covert acquisitions; hero shell (Collector's statue) | Chartreuse (cinematic), slate `#213246` (bio) | Black topknot, white headband with a pixel display, white padded hood, **blue quadcopter "butterfly" drone flown with a handheld controller** (`thief-runner-blog-05.jpg`) | "ARCHETYPE: COVERT ACQUISTIONS" [sic] |
| Triage | Field medic | Night cobalt/cyan (cinematic), medic lime `#66AA4E` (bio) | Vertically split white/purple face, green eyes, red ear modules, **twin-cube Med-Drone** with a face on the centre cube (`triage-runner-blog-04.jpg`; identified in 09 §2b, corrected in 05 §2.5) | "SURVIVAL IS VIOLENCE" |
| Rook | Scavenger "frame" | Cobalt/violet glitch | Egg head, cross visor, collaged stencils and marker | "ROOK ONLINE // ARCHETYPE: SCAVENGER" |
| Sentinel | Defensive strategist (S2) | Red with lime (cinematic), crimson–violet (bio) | Red camo-blotch visor "0/2", pink chip-glyph column | "ZONE CONTROL TECH PREPPED, PRIMED, AND READY" |
| Bishop | Hunter killer, "robot samurai" (Symbiosis) | Warm grey with lacquer red | White egg head "99", translucent kabuto fins | "STRIKE ONCE, STRIKE FAST" |

### Zones (06 §4) [OBSERVED in official stills]

| Zone | Palette | Light |
|---|---|---|
| Perimeter (launch) | Blue-grey fog, basalt black, white pods, teal relay | Rain, overcast |
| Perimeter (Symbiosis) | Lavender, magenta moss, bone-white lattice fungus, safety orange | Spore haze |
| Dire Marsh | Grey-green fog, olive canopy, lime and cobalt NuCal modules, red spheres, a violet planet overhead | Humid haze, god-rays |
| Night Marsh | Teal-black, cyan motes, amber scan-lines | Darkness, lightning |
| Outpost | Night teal, UESC cobalt, chartreuse hoses, coral/cyan checker | Dusk, artificial light |
| Cryo Archive | Ultramarine, frost white, coral-pink cables, crimson Compiler chamber | Cold interior |

### Factions (05 §3)
Handlers (ONI, Gaius, Vulcan, _Gantry, Charter, Nona) are mostly community-sourced; only _Gantry is confirmed in Bungie text.

| Faction | Colour identity | Notes |
|---|---|---|
| CyberAcme / ONI | Electric blue `#0000E8` + green; data strands | Deadpan system voice |
| NuCaloric / Gaius | Hot pink/magenta `#CD0F60` + teal architecture; candy packaging | |
| Traxus / Vulcan | Orange on black | All-caps imperium |
| MIDA / _Gantry | Cobalt, orange and white marker graffiti | Fragmented transmissions |
| Arachne / Charter | Blood red, black and white | Latin liturgy |
| Sekiguchi / Nona | Porcelain white, red eye | WEAVEworm biology |
| UESC (enemy) | Cobalt `#2F52AE`–navy `#0D162D` + white stacked wordmark; commanders lavender with hazard chevrons | |

---

## Guardrails: originality, IP and the 2025 plagiarism case

1. **Never copy the Antireal motifs** (02 §4, 04 §7):
   - "ALEPH / Dark-space haulage logistics" and its slash-box lockup;
   - "28" plus "ANTIREAL DAILY SERIES";
   - the black double chevron with a yellow offset;
   - rows of seven boxed pictograms;
   - boxed logo strips;
   - the ANTIREAL "A" mark;
   - dense dot-matrix "glyph maps" built from circle, ring, cross, square and target glyphs, including Bungie's "Code Fragments" field.
2. **Don't rebuild Bungie's marks as our own branding.** That means the keyhole emblem, the MARATHON wordmark, the "UE/SC" stacked mark, the faction logos, and the "28 93 81" meta column.
   - Official marks may appear **only inside official images, shown as images**.
   - The masthead is our own title.
3. **Official images are used non-commercially, with credit.** Bungie's IP policy: "Bungie strongly supports … non-commercial content using … assets from our games" but "nothing in these guidelines should be interpreted as permission". Soliciting donations "in any form" counts as commercial [OFFICIAL, help.bungie.net].
   - No ads, donations or affiliate links.
   - Credit every image in its caption.
   - Use the site-wide disclaimer (design spec §12).
   - Don't redistribute ZIPs or 16k masters; ship web-resized derivatives only.
4. **Provenance log.** Every glyph, icon and texture we draw is logged as ours. This mirrors Bungie's own fix: "stricter checks to document all artist contributions".
5. **No closed-alpha (April–May 2025) gameplay footage or in-game textures.** The plagiarised decals lived there.
   - Official key art from the April 2025 Gameplay Reveal press kit is allowed, because it is still in Bungie's current press room (DESIGN-SPEC D11).
6. **Every image used must have a manifest entry** with source URL and credit: `assets/official/manifest.json` or `manifest-refs.json`.

---

## Open questions (carried forward)
- **Bishop's kit and the Symbiosis lore** are unknown until 2026-12-01 (Dev Insights) and 2026-12-08. Re-check then.
- **Contraband rarity colour**, and whether the shield bar colour follows rarity: unconfirmed.
- **No official faction logo vectors or faction key art** exist in our library (only 128px wiki icons). Faction pages lean on agent portraits and colour.
- **No image confidently identified as Outpost** in the press kits. Use the ArtStation Outpost stills (`environments/ref-artblast-markham-outpost.jpg`, `ref-artblast-falk-outpost-pinwheel.jpg`).
- **Durandal's exact 2026 role** is press-summarised only. Keep the site's wording neutral.
- **In-game UI motion timings** are not published. Our motion tokens are derived; see the design spec.
- **Japanese/katakana type mixing** is not confirmed in official art. Don't add it.

## Source map
| File | Covers |
|---|---|
| `01-assets-and-palettes.md` | Library, sources, measured palettes |
| `02-art-direction.md` | People, statements, evolution, plagiarism |
| `03-typography-ui.md` | Type system, HUD/menus, UI colours, CSS |
| `04-color-graphics.md` | Palette, semantics, motifs, logo |
| `05-runners-factions.md` | Shells, factions, UESC |
| `06-world-lore.md` | Canon, timeline, zones, voice |
| `07-web-marketing.md` | Official site teardown, fan policy |
| `08-motion-sound.md` | Trailers, motion, sound |
| `09-visual-analysis.md` | Composition measurements, image usage plan |
