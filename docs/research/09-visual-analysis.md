# 09: Visual analysis of the official image library

Researched 2026-11-29. This doc covers what you can learn from **looking at and measuring** the images in `assets/official/`. It does not repeat palettes, lore, type or the motif list already in 01, 04, 05 and 06. Where those docs are wrong about an image, I say so.

**Tags**
- **[OBSERVED file]** = I viewed the image (full frame plus crops).
- **[MEASURED file]** = a Python/PIL measurement. Every percentage is a share of the full frame (x from left, y from top) unless stated otherwise.
- **Scripts** (seam detection, slab and ink bounding boxes, a 5×5 luminance/edge grid, hue-band shares, FFT periods, an edge-orientation index) are copied into the project at `tools/measure/` (`seams.py`, `slab.py`, `quiet.py`, `ortho.py`, `period.py`, `light.py`). The shell flood sampler is `tools/measure/floods.py`. Run them with `python -I tools/measure/<script>.py <image paths>`.
  - Note: `ortho.py` folds angles mod 90° and counts those within ±10° of an axis, a 20/90 window, so random orientation gives 22%. Its code comment originally said 44%; it was corrected on 2026-11-29.
- **How to read the "L/E" numbers:** L is the mean luminance (0–255) of a cell in a 5×5 grid. E is the percentage of edge pixels in that cell. A cell with **L ≤ 60 and E ≤ 5%** takes white text at roughly 11:1 or better with no scrim. A cell with **L ≥ 190 and E ≤ 5%** takes black text at 11:1 or better.

**Library state at time of writing.** Other agents have restored 23 `ref-artblast-*` / `ref-bnet-*` files into `environments/`, 16 `fiu-*` / `press-*` files into `ui/`, and 29 files into `motion-refs/`. None of these are in `manifest.json`. I used them where they help.

**Byte-identical duplicates [MEASURED, md5]:**

| Duplicate pair | |
|---|---|
| `keyart/reveal-keyart-16x9.jpg` | `color-refs/press25_keyart_reveal_16x9.jpg` |
| `factions/ref-site-uesc-landscape.png` | `color-refs/mtg_marathon.bungie.uesc.landscape.png` |
| `factions/ref-site-character-gantry-mida.png` | `color-refs/mtg_marathon.bungie.character.png` |
| `misc/collectors-edition-hero.jpg` | `color-refs/press26_CE_hero_static.jpg` |
| `runners/midnight-decay-cosmetics-composite.jpg` | `color-refs/press26_midnight_decay_composite.jpg` |
| `weapons-gear/moll-peashooter-preorder-art.jpg` | `color-refs/press26_moll_peashooter.jpg` |
| `weapons-gear/pink-hand-weapon-s2-media.jpg` | `color-refs/mtg_S2-Media_Desktop_Slide-05.jpg` |
| `environments/perimeter-expedition-symbiosis.jpg` | `environments/ref-bnet-symbiosis-perimeter-fungal.jpg` |
| `runners/thief-cinematic-yt.jpg` | `motion-refs/2026-thief-shell-wr6Q9J4Z8dQ.jpg` |
| `runners/bishop-cinematic-yt.jpg` | `motion-refs/2026-bishop-shell-HPpil08YIRc.jpg` |
| `logos-type/launch-gameplay-trailer-titlecard-yt.jpg` | `motion-refs/2026-launch-gameplay-MXhQbF7TlbA.jpg` |
| `color-refs/steam_header.jpg` | `web-refs/steam-header.jpg` |

**Same render, different file:**
- `color-refs/mtg_S2-Media_Desktop_Slide-01.jpg` is the S2 key art.
- `ref-bnet-symbiosis-cg-still.jpg` is the Symbiosis key art at 1920.
- `runners/ref-site-death-dealers.jpg` (5760) is the same scene as `environments/dec2025-press-10.jpg` (3840).
- `keyart/steam-library-hero.jpg` is the bottom panel of the reveal key art, extended left with a pale fade.

---

## 1. Composition rules in the key art

### 1a. The "spine" slab is one-fifth at launch, and a quarter only in the 2025 reveal

Seams were found by column and row colour-jump detection and confirmed by eye.

| File | Slab (x) | Slab colour | Wordmark ink box | Meta column | Panel seams |
|---|---|---|---|---|---|
| `keyart/reveal-keyart-16x9.jpg` (4000×2250) | **0–25.0%** | black on lime `#C0FE05` | x 5.95–20.3% (14.35% of W, 57% of the slab) · y **4.5–95.5%** (full height, 4.5% margins) | x 3.8–5.0% · y 8.3–63.5% | vertical at 25.0% and 70.9% (top row only) · horizontal at 53.2% |
| `keyart/standard-keyart-16x9.jpg` (3840×2160) | **0–20.0%** (768 px) | lime on black | x 3.75–14.6% (10.9% of W, 54% of the slab) · y **3.8–69.7%**. The slab's bottom 30% is empty except for "TM", "+" and the emblem | x 2.1–3.0% · y 3.8–45.2% | vertical at 20.0% and 47.4% (bottom row only) · horizontal at 58.0% |
| `keyart/deluxe-edition-keyart-ps.jpg` | **0–19.6%** | lime on black | x 6.4–17.3% · y 5.2–94.2%. A second vertical column "DELUXE_EDITION" sits at x 1.9–3.8%. The "DE" lockup and "##002893" are at the slab foot, y ≈ 87–94% | x 3.8–6.4% | none: one full-bleed panel |
| `keyart/standard-keyart-9x16.jpg` (2160×3840) | the slab turns **horizontal**: band y **51.5–70.8%** (19.3% of H) | lime on black | horizontal wordmark, with the meta line *under* it | below the wordmark | horizontal at 51.5% and 70.8% · vertical at 36.1% (bottom row) |

All [MEASURED] from the named files.

**Correction to 04 §3.1.** 04 says the slab is "exactly a quarter". That is true only of the 2025 reveal. The launch-era layout is **one-fifth** (20.0% / 19.6% / 19.3%) in landscape, deluxe and portrait alike [MEASURED].

**Inversion rule.** The slab is either lime with black type (reveal) or black with lime type (launch, deluxe). It is never lime type on lime, and never on a photo.

**Slogan per edition** [OBSERVED]:
- Standard: "DEATH IS THE FIRST STEP".
- Reveal and deluxe: "ESCAPE WILL MAKE ME GOD".

### 1b. Panel mosaic: three scales, three temperatures, zero gutters

- **Butted panels.** Every panelled key art butts its panels together with **0 px gutters** [MEASURED: a single-column colour jump at each seam].
- **Scale is assigned per panel** [OBSERVED]:
  - **Macro:** a face fills the full panel height.
    - The Vandal face in reveal x 70.9–100%. The magenta square pupils sit at y ≈ 20% of the frame.
    - The Thief face in standard x 20–47%. The eyes sit at y ≈ 73% of the frame, about 37% of the way into the bottom panel.
  - **Medium:** one runner fills 70–100% of the panel height.
    - The Assassin shot from below in reveal x 25–71%.
    - The Destroyer behind its lime Riot Barricade in standard x 47–100%.
  - **Wide tableau:** figures are under 35% of the panel height inside an environment, or a giant non-human dominates.
    - The red room in standard and deluxe. The giant red-cloaked figure holds a lime glowing core, with its centroid at x ≈ 54%, y ≈ 13%. This is a **S'pht Compiler**: it matches `runners/ref-wiki-enemy-spht-compiler.png` (glossy red cloak, green emissive core). Confidence about 80%.
- **Temperature is assigned per panel too:**
  - Standard: crimson top, pale cyan-white face, cobalt with a lime slab-shield.
  - Reveal: grey-teal fading to hot pink; cobalt; high-key white.
  - Measured hue shares: standard is red 59%, blue 18%, lime 9% of saturated pixels; reveal is lime 38%, teal 28%, blue 23% [MEASURED].

### 1c. Textless key art: hero right of centre, quiet left and bottom

**`keyart/s2-nightfall-keyart-16x9.jpg`**
- **Hero placement** [OBSERVED/MEASURED]:
  - The Sentinel helmet is at x ≈ 63%, y ≈ 19%.
  - The figure spans x 47–78% and is cropped by the bottom edge at mid-thigh.
  - The muzzle flash is pushed toward the right edge (x ≈ 85%, y ≈ 42%).
- **Depth:** two squadmates recede left (x 30–45%) into red/orange haze.
- **Quiet zones:**
  - The bottom row (y 80–100%) is L 14–40 with E ≤ 3.8%.
  - The x 0–20% column is L 12–64 with E ≤ 9.8%.
  - The top-right corner is L 10 with E 0%.

**`keyart/symbiosis-keyart-16x9.jpg`**
- The creature is centred at x ≈ 43%, spanning y 0–65%.
- Runners frame it at left (x 10–20%) and right (x 55–95%).
- A foreground grass silhouette occupies y 80–100%.
- The **top-right is a bright, flat pink haze** (L 187–199, E 3.6–5.2%). This is the only key art where black text can sit on the image.

**Camera.** All runner key art is shot from a **low camera**, at the runner's waist or below, looking slightly up [OBSERVED: reveal Assassin panel, S2, standard Destroyer panel, `runners/destroyer-ranked-skin-01.jpg`]. The exception is `destroyer-runner-blog-01.jpg`, a high camera looking down over colony rooftops to sell the thruster jump.

### 1d. Cinematic-thumbnail template (one grid, reused nine times)

Measured on the 1280×720 thumbnails for Triage, Sentinel and Bishop. Vandal, Thief and Recon match by eye, and so does the Rook thumbnail in `motion-refs/2026-rook-cinematic-Nertr9Lt9Ic.jpg`.

| Element | x | y |
|---|---|---|
| Left microtext column (vertical lime boilerplate: SHELL PROVISIONING / DATASET DOWNLOADING / GEOLOGICAL SURVEY…) | 1.3–1.9% | 8–97% |
| Shell name, white, vertical | 71.5–77.7% | from 10.3% |
| Lime boxed "MARATHON" (vertical) | 78.4–85.3% | 10.3–46.8% |
| Lime 45° hatched block under the name | 71.5–77.6% | ≈ 63–88% |
| Corner crop ticks framing the title block | ≈ 69% and 87% | ≈ 8% and 88% |
| Giant pixel glyphs bleeding off the right edge | 93–100% | 0–100% |

All [MEASURED / OBSERVED].

- **The render owns the left ≈ 68%.** The shell sits at x ≈ 40–50%, except Thief (x ≈ 26–52%, re-measured on `thief-cinematic-yt.jpg` by the round-3 review) and Sentinel (x ≈ 68%).
- **The title block owns x 69–87%.**
- **Background:** each thumbnail carries **one flood colour** behind the shell, and the flood differs per shell:
  - Recon: red-pink.
  - Vandal: pale steel-blue.
  - Thief: acid green.
  - Triage: navy and cyan.
  - Sentinel: crimson.
  - Bishop: warm grey.
  - Rook: pale sky with a pink moon.

This is the strongest ready-made template for **shell dossier page headers** (see §6). Rebuild it with our own glyphs.

### 1e. Overlay layering over renders

Order from back to front [OBSERVED]:
1. Render.
2. Film grain.
3. Optional mosaic or glitch blocks (bio-art).
4. Registration grid ("+" or dots).
5. Microtype, set vertical (rotated 90°).
6. Reticle or crop ticks.

| Layer | Measured or observed values | Example files |
|---|---|---|
| "+" registration grid | pitch ≈ 8–9% of frame width | `runners/ref-wiki-bioart-*.png`, `ui/cradle-menu-sentinel.jpg` |
| Dot grid | pitch ≈ 110 px at 4000 w (2.75% of W) horizontally and ≈ 103 px vertically, over heavy blue grain [MEASURED: crop of reveal x 71–80%] | `keyart/reveal-keyart-16x9.jpg` (Vandal face panel) |
| Microtype on that dot grid | vertical runs "Alpha ● A1 T#", "ID Module 3.2", "Identity / Retinal Fix / S9 K9 Y3 M25 / High / xxxxx" | `keyart/reveal-keyart-16x9.jpg` (Vandal face panel) |

Microtype placement:
- In key art and bio-art it **hugs one edge of the face panel** at x ≈ 1–5% of the panel width.
- In menus it sits **next to the reticle**, e.g. "01 Set / ID-P / SN-C / MOD / #" beside a circle-in-brackets reticle at the Sentinel's hip [OBSERVED `ui/cradle-menu-sentinel.jpg`].

---

## 2. Runner presentation

### 2a. Shared rules

- **Pose.**
  - Every press shot is mid-action or mid-ability, never a turnaround.
  - The pose names the kit:
    - Destroyer: airborne on its thrusters.
    - Vandal: point-blank arm cannon.
    - Thief: crouched with a drone controller.
    - Triage: commanding the drone over a downed runner.
    - Recon: walking a red holographic footprint trail.
    - Assassin: hiding behind a wall edge.
    - Rook: kneeling in a heap of discarded parts.
  - [OBSERVED: the seven `runners/*-runner-blog-0N.jpg`]
- **One flood plus one accent.**
  - In 5 of 9 shell press shots one hue band holds **≥ 60% of saturated pixels** [MEASURED]:
    - Assassin: magenta 99%.
    - Vandal: blue 96%.
    - Recon: teal 86%.
    - Thief: blue 74%.
    - Triage: lime 61%.
  - The shell's livery supplies the counter-accent:
    - Destroyer's orange armour against night blue.
    - Sentinel's red helmet against pastel violet.
- **Darkness is a stealth signifier.** `assassin-runner-blog-02.jpg` has the lowest mean luminance in the set (L 20), with 52.6% of pixels below L 20 [MEASURED]. Its left 40% is an occluding wall.
- **Backdrops.**
  - In-world shots use the zone flood.
  - Bio-art and menus use a **flat monochrome wash plus a glitch mosaic** (see 05).
  - Thumbnails use one flood per shell (§1d).
- **Silhouette is carried by the head.** The in-game portrait grid in `ui/cradle-menu-sentinel.jpg` is the canonical head sheet. Its order is Destroyer, Vandal, Recon, Assassin, Triage, Thief, Sentinel, then an empty slot, plus a separate Rook card. Each head reads at thumbnail size:

| Shell | Head and silhouette key [OBSERVED in the portrait grid and press shots] |
|---|---|
| Destroyer | Round full helmet with a wraparound reflective visor that carries a 2-letter glyph ("VD" cyan on `destroyer-ranked-skin-01.jpg`; "NS" green on the main menu). Oversize boxy shoulder and forearm pods. |
| Vandal | Spiked white crest over a blunt fringe, black headset blocks marked "X"/"+", blue lip. |
| Recon | Dark helmet with a **lime top-mounted sensor block** ("A/O") and a big smoked/iridescent dome visor. |
| Assassin | Deep hood, pale blue-grey face, red eye pinpoints, pixel "8 8" brow marks. |
| Triage | **Vertically split face** (white and purple-dark), green eyes, **red ear modules**, "+" on the crown. |
| Thief | Black topknot, white headband with a blue pixel display, white padded hood, ink lines on the cheek. |
| Sentinel | Boxy red helmet with black camo blotches, "0/2" on the crown. |
| Rook | Pale egg dome stencilled "A/1" (or "V1"), **red cross-shaped visor**, "UESC" chest plate. The card is captioned "ROOK.PROTOCOL / SYS [ALERT] 5948-3940". |
| Bishop | Swept translucent fin crest (kabuto), white egg plate "99", lacquer-red angular plates. |

### 2b. Shell identifications: verdicts

**`runners/triage-runner-blog-04.jpg`, the twin-cube drone image: TRIAGE. Confidence about 95%.**

The same file exists as `ref-devinsights-thief-pickpocket-drone.png`. Evidence [OBSERVED]:
1. **Same body as the official Triage cinematic thumbnail** `runners/triage-cinematic-yt.jpg`:
   - yellow "+" on the chest;
   - "92EE/S WWW" with a "0" below it on the belly;
   - "S8" on the right thigh;
   - an "M" sticker with blue/purple squares on the left thigh.
2. **Same drone.** The cinematic shows the drone as a central white cube with an emissive smiley face between two blue cubes, flying beside Triage. The still shows the same cluster, with a speaker-grille "face" on the centre cube.
3. **The head matches the Triage portrait** in the in-game grid: split white/purple face, green eyes, red ear module.
4. **Narrative.** A downed runner lies behind; the Med-Drone/Reboot+ revive is the subject. There are red "+" medical labels on the green pipes.
5. **Thief's Pickpocket Drone is a different object.** It is a **blue quadcopter piloted with a handheld controller** in `runners/thief-runner-blog-05.jpg`, matching Bungie's own phrase "piloted butterfly drone".

What I can't settle: the cobalt "open hand" decal fits a "helping hand"/medic reading as well as "pickpocket", so it is not evidence either way.

Action:
- **05 §2.5 is wrong.** Its "Gameplay still" bullet describes Triage.
- The filename `ref-devinsights-thief-pickpocket-drone.png` is misleading. I left it as is, per instructions.
- Manifest "likely Triage" should become "Triage (confirmed visually)".

**Other identifications:**

| File | Manifest says | Verdict | Confidence | Why |
|---|---|---|---|---|
| `runners/assassin-runner-blog-02.jpg` | Assassin (visual) | **Assassin** | ~85% | Hood, twin red eye lights, lavender pixel-camo sleeve. Same suit as the reveal Assassin panel (hood, red visor band, knife, pixel camo). |
| `runners/recon-runner-blog-06.jpg` | likely Recon | **Recon** | ~75% | Lime top-mounted sensor block and a red dotted targeting box over the eye. Walks a **red holographic footprint trail**, which matches the Stalker Protocol text. Female body. The all-lime helmet is bulkier than the portrait, so it is probably a cosmetic variant. |
| `runners/rook-runner-blog-07.jpg` | likely Rook, "clear dome helmet", "under a UESC sign" | **Rook** | ~97% | Torso stencils match `ref-wiki-bioart-rook.png` letter for letter: "flek-shar 0158 601 477", "MT.", "CERT", "493sd 24949 PK 576D SDPOFAAC 0307", "READ NOTICE BEFORE USE". **Corrections:** the dome is opaque pale lavender stencilled "A/1", not clear. "UESC" is printed on the Rook's own chest plate under the cross visor; there is no sign. The black body with one acid-yellow arm matches the Rook cinematic thumbnail. |
| `keyart/reveal-keyart-16x9.jpg` | "a red-masked runner, Thief and Triage-style faces" | Top-left **Assassin**; top-right face **Vandal** (white fringe, magenta square pupils, checker headset); bottom trio, left to right: **Recon** (dark, lime-topped helmet), **Destroyer** (white, red visor, cyan crown glyph = `ref-wiki-bioart-destroyer.png`), **Thief** (white hood, cheek ink) | 80 / 90 / 75 / 90 / 95% | Head keys in §2a. No Triage appears. |
| `keyart/standard-keyart-16x9.jpg` | "red-lit runner, pale Thief face, …" | Red room: S'pht Compiler with a rack of hanging UESC loudspeaker heads whose **cross-shaped red visors** echo the Rook visor. Bottom-left face: **Thief**. Bottom-right: **Destroyer behind its Riot Barricade** (translucent lime slab). | 80 / 75 / 85% | |
| `ui/main-menu-shells-vault-fiu.png`, `ui/exfiltrated-perimeter-fiu.png` and their `fiu-*` twins | "green-armoured / green-helmeted runner" | **Destroyer** in a green cosmetic | ~95% | Slot 1 of the portrait grid in `ui/fiu-shell-select-destroyer.png` shows that exact green "NS"-visor helmet, checked. |
| `runners/runner-cutout-dither-mtg.png` | "transparent PNG… dithered/glitched body" | **Not a cut-out and not dithered.** The alpha channel is 255 everywhere [MEASURED]. A 300×200 crop at 3× zoom shows smooth depth-of-field blur, not dither. It is a high-angle shot of an unidentified runner: "DISRUPT" printed cap, white skull/graffiti face paint, cobalt pinstripe print, orange "19/0" shoulder tags. | identity unknown | Usable as a 2:1 banner, but not as a cut-out. |
| `environments/symbiosis-sunken-reservoir.jpg` | "red-armoured runner" | Unidentified **hooded** runner in red with checker trim and goggles, probably a Symbiosis cosmetic. Don't assign it to a shell page. | — | |
| `ui/fiu-hud-in-raid-outpost.png` | (filename says Outpost) | The compass label reads **"NORTH RELAY"**, a **Perimeter** region (06 §4.1). It is a Perimeter shot. 03 §3 inherited the name. | ~90% | |

### 2c. Per-shell visual signature: what to build each dossier page from

| Shell | Flood colour in official imagery | Key prop or effect | Best files |
|---|---|---|---|
| Destroyer | night blue with orange/red armour (blog-01); dark red with white armour (ranked) | thruster flames, lime Riot Barricade slab | `destroyer-runner-blog-01.jpg`, `destroyer-ranked-skin-01.jpg`, standard key art panel x 47–100% / y 58–100% |
| Assassin | magenta-crimson, near-black | smoke haze, pixel camo | `assassin-runner-blog-02.jpg`, reveal panel x 25–71% / y 0–53% |
| Recon | teal lab, red pings | red holographic footprints, targeting box | `recon-runner-blog-06.jpg`, `recon-cinematic-yt.jpg` |
| Vandal | cobalt | arm-cannon blast, spiked white crest | `vandal-runner-blog-03.jpg`, reveal panel x 71–100% / y 0–53%, `vandal-cinematic-yt.jpg` |
| Thief | grey rain with a cobalt/yellow block | blue quadcopter drone, controller | `thief-runner-blog-05.jpg`, CE statue shots, `thief-cinematic-yt.jpg` |
| Triage | acid-lime piping, teal suit | twin-cube Med-Drone, downed ally | `triage-runner-blog-04.jpg`, `triage-cinematic-yt.jpg` |
| Rook | teal/navy junk heap | heap of discarded parts, cross visor | `rook-runner-blog-07.jpg`, `motion-refs/2026-rook-cinematic-Nertr9Lt9Ic.jpg` |
| Sentinel | pastel violet with a huge stencil "08"; crimson night | camo helmet, number decals "19" and "0/2" | `sentinel-s2-media-03.jpg`, S2 key art, `environments/s2-nightfall-03.jpg` |
| Bishop | warm grey; red motion blur | kabuto fins, katana, "99" | `bishop-cinematic-yt.jpg` (1280), `ref-wiki-bishop-splash.jpg` (2000) |

---

## 3. Environment imagery

### 3a. Lighting keys, measured

Measurements are per image at 480 px wide. Columns:
- **chroma%** = share of pixels with saturation > 0.35.
- **black%** = pixels with L < 20.
- **clip%** = pixels with L > 240.
- **Top band** = share of saturated pixels in the leading hue band.

| Key | Files | Measured signature | Visual description |
|---|---|---|---|
| **Hard sun through haze (contre-jour)** | `dec2025-press-10.jpg` / `ref-site-death-dealers.jpg`, `forest-zone-ps-4k.jpg`, `ref-artblast-whitmeyer-marsh.jpg` | Lowest saturation in the set (mean sat 0.22–0.40, chroma 13–39%). Clip 1.6–5.1%. Yellow and lime bands hold 87–92% of saturated pixels. Sun at x 79%, y 39% (marsh) and x 44%, y 28% (forest). Horizon at y ≈ 51% (marsh) and 39% (forest). | Backlit, the only place the game looks "photographic". God-rays and wet reflections. |
| **Diffuse overcast fog** | `ref-artblast-markham-perimeter.jpg`, `ref-artblast-brennan-perimeter-north-relay.jpg`, `ui/fiu-hud-in-raid-outpost.png`, `factions/uesc-speaker-towers.jpg` | Blue band 79–92%. Chroma 15–33%, except the speaker towers at 86%, where the big blue tower is the colour. | Perimeter at launch. Grey-blue, low contrast, rain or snow streaks. |
| **Monochrome room flood** | Cryo Archive ×6, `dec2025-press-09/12`, `the-cradle-environment.jpg`, `launch-trailer-still-02.jpg`, `ref-artblast-saleemi-perimeter.jpg`, `ref-artblast-mayle-*` | One band takes 85–99% of saturated pixels: blue in 5 of 6 Cryo frames, red in `cryo-archive-04`, magenta in `dec2025-press-12` (85%), teal in the Cradle (98%), orange/yellow in the launch-trailer corridor (93%). Chroma reaches 66–98%. | Interiors are flooded by one coloured light. 04 and 06 already note this; the numbers here measure it. |
| **Night with a moon key** | `night-marsh-moon-s2.jpg`, `uesc-colony-night-landscape.jpg`, `s2-nightfall-02/03`, `ref-bnet-s2-nightmarsh-*` | `night-marsh-moon-s2`: 58.6% of pixels below L 20; blue band 99%; the moon is a violet disc centred at x ≈ 48%, y ≈ 25%. Colony landscape: moon at x ≈ 45%, y ≈ 34%; the "UESC" wordmark on the long building at x ≈ 31–48%, y ≈ 83–93%. | Low-key. Single cold source, red UESC practical lights. |
| **High-key pastel haze (Symbiosis)** | `perimeter-expedition-symbiosis.jpg`, `symbiosis-extraction.jpg`, `destroyer-symbiosis-art.jpg` | Mean L 114–133, the brightest exteriors in the library, with only 1.3–3.2% black. Bands are violet, magenta and red. | Symbiosis turns the game's dark exteriors into bright lilac fog. |

### 3b. Clean prefab vs. alien growth, measured

I measured an **orthogonality index**: the share of the strongest 10% of gradients that lie within ±10° of horizontal or vertical. Random orientation gives 22% [MEASURED, `ortho.py`].

| Region | Ortho index |
|---|---|
| `ref-artblast-maton-colony-architecture.jpg` (studio colony prefab) | **63%** |
| `the-cradle-environment.jpg` floor and walls (y 70–100%) | 54% |
| `cryo-archive-05.jpg` (cryo-pod racks) | 52% |
| `factions/uesc-speaker-towers.jpg` | 43% |
| `the-cradle-environment.jpg` voxel "tree" canopy (y 0–40%) | 31% |
| `forest-zone-ps-4k.jpg` / `ref-artblast-whitmeyer-marsh.jpg` | 31% / 30% |
| `symbiosis-extraction.jpg` growth (x 40–100%, y 0–70%) | 26% |
| `perimeter-expedition-symbiosis.jpg` fungal growth (top-left) vs. tiled prefab strip (bottom) | **23% vs. 33%** |

Reading:
- Human-made structures in Marathon are **2–3× more orthogonal** than random. The new alien growth is close to random.
- The Cradle shows both inside one frame: a rectilinear floor at 54% under a grown voxel lattice at 31%. Its "tree" is a **white pixel or voxel cloud grown from cables**, which is the dither/lattice motif made physical.
- Other prefab-vs-growth frames [OBSERVED]:
  - `cryo-archive-02/04/07`: coral-pink and red **organic conduit tentacles** coil through rectilinear halls.
  - `server-slam-04.jpg`: a red tick creature against flat lime wall panels.
  - `ref-artblast-saleemi-perimeter.jpg`: a green organic column inside a clean orange room.

**Site rule:** draw UI and type orthogonal and hard. Reserve organic, unconstrained shapes for alien and Symbiosis content.

### 3c. Signage and supergraphics visible in-world [OBSERVED]

- **UESC block lettering:**
  - huge red on a cube in `ref-bnet-s2-nightmarsh-003.jpg`;
  - white on the colony building in `uesc-colony-night-landscape.jpg`;
  - blue on speaker towers in `factions/uesc-speaker-towers.jpg` and `uesc-bombardier-drone.jpg`;
  - "ESC" on the mech in `cryo-archive-06.jpg`;
  - repeated "UESC" on the laser-fence tape in `uesc-tick-cordon.jpg`;
  - "UESC" on loudspeaker heads in the standard key art.
- **NuCaloric "nu" logotype:**
  - on lab counters in `vandal-runner-blog-03.jpg`;
  - on a pod in `ref-artblast-astra-marsh-complex.jpg`;
  - on hazmat suits in `ref-artblast-mayle-perimeter-lighting.jpg`;
  - as the HUD contract glyph in `ui/fiu-hud-in-raid-outpost.png`.
- **Repeating edge-tape text** (a word repeated along an edge as a border):
  - "-SEAL-SEAL-SEAL-" around a window frame, plus "LINK LINK LINK" and "ATTACH ATTACH" along counter and floor edges in `vandal-runner-blog-03.jpg`;
  - vertical "ATTACH ATTACH ATTACH" in `triage-runner-blog-04.jpg`;
  - "ATTACH" in the Rook thumbnail.
  - This device is **not in 03 or 04**, and it is a cheap, strong border treatment for the site.
- **Spec blocks** in mono on walls: "DSHVS102 / UC CARBON / O3t5 / VW ## 350 MM / SMP 0", with "+" registration crosses on the plaster [`vandal-runner-blog-03.jpg`].
- **Big stencil numerals:**

| Numerals | File |
|---|---|
| "08" | `sentinel-s2-media-03.jpg` |
| "354 / 309 / 465" | `ref-artblast-astra-marsh-complex.jpg` |
| "562 / 673" | `ref-artblast-mayle-cryo-cargo-lighting.jpg` |
| "758" | `ref-artblast-brennan-perimeter-north-relay.jpg` |
| "081" | `ui/fiu-hud-in-raid-outpost.png` |
| "124" | `cryo-archive-01.jpg` |
| "4BB AA2" | `destroyer-runner-blog-01.jpg`, `launch-trailer-still-02.jpg` |
| "02" | `ref-artblast-saleemi-cryo.jpg` |
| giant "A" and "G" | `ref-artblast-maton-colony-architecture.jpg` |
| "A" / "B" zone letters | `ref-artblast-bloom-marsh-concept.jpg` |

- **Pod glyph panels:** white "I"-beam glyphs on every cryo pod in `cryo-archive-05.jpg`.
- **Warning signage:** "CAUTION" panel in `perimeter-expedition-symbiosis.jpg`. Tarp print "A-CLASS THERMAL INSULATION 900 GSM /T6" in `thief-cinematic-yt.jpg`.
- **Hazard stripes:** black on lime barrier in `triage-runner-blog-04.jpg`; red/white diagonal in `ref-artblast-saleemi-perimeter.jpg`; chevron UESC tape in `uesc-tick-cordon.jpg`.
- **Hand marks:** "THANKGODITS…" neon-pink script repeated six times in `dec2025-press-12.jpg`; marker graffiti on the yellow corridor in `launch-trailer-still-02.jpg`; "RESIST…" graffiti in `weapons-gear/bully-inspect-ranked.jpg`.
- **Pixel pseudo-script** "ee2"-like glyphs on the Cradle walls [`the-cradle-environment.jpg`, `ui/fiu-lobby-main-menu-season2.png`, `ui/fiu-exfiltrated-banner.png`].

### 3d. Art Blast frame bar

All 17 `environments/ref-artblast-*` (1920 px) carry an official bottom bar about **5.5% of the height** (from y ≈ 1020 of 1080) [MEASURED on `ref-artblast-markham-perimeter.jpg`]. It holds "BUNGIE" at left and "||||| × ⊡ 28 93 ⊙ MARATHON" at right. **Crop the bottom 6%** before using any of them.

---

## 4. UI screenshots

03 already covers the anatomy in detail. These are the measured additions and the corrections.

**Measured grid and colour**

- **Left rail = 25.6% of width** on Shell Select, in both 16:9 (`ui/cradle-menu-sentinel.jpg`, 3840) and 16:10 (`ui/fiu-shell-select-destroyer.png`) [MEASURED seam at 25.6%]. The render panel starts there and runs to the right edge, between the bars (y 6.7–94.5%).
  - That matches the reveal slab's quarter, so a **25% left rail** is the single most reusable grid unit for the site.
- **Info panel:** x 75.3–96.6% on the Sentinel screen. It overlaps the render rather than sitting beside it.
- **Portrait grid:** 2 columns of square tiles about 7.7% of W, with about 0.4% gaps (x 5.2–12.9% and 13.4–21.1%).
  - The selected tile **inverts to light grey** with a ✓.
  - The empty slot is a single diagonal hairline.
  - The Rook card spans both columns below the grid.
- **Bottom bar:** y 94.5–100% (5.5% of the height).

| Element | Colour [MEASURED medians] |
|---|---|
| Page | `#131216` |
| Info panel | `#1C1C20` |
| Secondary button | `#30323A` |
| Primary button on menus ("ACCESS CRADLE") | **`#E5E5E5`, near-white, not lime** |
| NO CONTRACT chip | `#C50A1C` |
| In-game lime on PREPARE, CONVERT ITEMS and the EXFILTRATED band | **`#AFE705`** (the brand/key-art lime is `#C0FE05`) |

- **Lime is a state colour, not a decoration.** It appears only on run, commit and success:
  - PREPARE (`fiu-lobby-main-menu-season2.png`);
  - CONVERT ITEMS (`convert-matter-selection.jpg`);
  - the EXFILTRATED band;
  - the region label and energy counters.
  - Navigation CTAs are white.

**Exfil banner** [MEASURED, `fiu-exfiltrated-banner.png` and `exfiltrated-perimeter-fiu.png`]:
- x **21.0–78.9%** (58% of the width) by y **42.8–57.1%** (14.3% of the height).
- Divided by a dark hairline at y 54.2%: title zone 80%, subtitle strip 20%.
- Small square nodes sit at the four corners.
- The band passes **in front of the runner's torso**.
- "SHELL [RETAINED]" registration marks sit at 8 points: the 4 screen corners plus 4 around the band.

**Ghost text.** The repeated background word on vault tiles is legible: **"UNIQUE UNIQUE UNIQUE"** on the 6.3k tile in `convert-matter-selection.jpg`, plus partial "…ED P…" strings on lower tiles.

**Density.**
- The convert-matter grid holds 16 tiles in about 39% × 46% of the frame.
- Menus keep the item grid inside one bordered window with crop ticks. The rest of the screen stays empty: on `convert-matter-selection.jpg` about 55% of the frame is plain `#0A0A0C`–`#131316`.

**Where 03 is wrong or imprecise**
1. "Exfil result: a **full-width** lime band". It is **58% wide and centred**, not full-width.
2. HUD tracker "a faction glyph". It is the **NuCaloric "nu" logotype**.
   - The panel is perspective-tilted about 1–2°: its top edge rises about 14 px over about 530 px at 1920 w.
3. HUD source file. `fiu-hud-in-raid-outpost.png` shows **Perimeter (North Relay)**, not Outpost.
4. Shell Select "full-bleed glitch-composited render". It is a **framed panel from x 25.6%** that bleeds only off the right edge. The info panel overlaps it.
   - Rook is not in the 2-column grid. It has its own wide "ROOK.PROTOCOL" card.
   - The manifest's "column of eight shell portraits" is really 7 portraits, 1 empty slot and the Rook card.
5. "Ghosted repeated text… exact words unclear". The word is "UNIQUE" (see above).
6. 04 §3.1 "slab exactly a quarter". That holds for the reveal only; the launch layout is one-fifth (see §1a).

---

## 5. Graphic devices, with exact example files

All [OBSERVED] unless marked.

| Device | Where to see it best | Notes for the site |
|---|---|---|
| **Vertical wordmark slab plus meta column** | `keyart/standard-keyart-16x9.jpg` (crop x 0–20%), `keyart/reveal-keyart-16x9.jpg` | Geometry in §1a. The meta column order is barcode, X, square target, "28 93", checker glyph, then the vertical slogan. |
| **Stacked barcode** | meta column of every key art; `factions/nucaloric-187-ad-yt.jpg` (right edge); `logos-type/marathon-logo-complex-*.png` (strip under the wordmark) | Use it as a bar strip, never as a scannable code. |
| **Serial and edition numbers** | "##002893" and "TC_IV" in `keyart/deluxe-edition-keyart-ps.jpg`; "28 93" everywhere | |
| **"+" registration grid** | `runners/ref-wiki-bioart-*.png`; `ui/cradle-menu-sentinel.jpg` (red "+" grid over the render) | Pitch ≈ 8–9% of W. |
| **Dot grid** | reveal Vandal face panel | Pitch ≈ 2.75% of W [MEASURED]. Over film grain. |
| **Corner crop ticks / L-brackets** | cinematic thumbnails (title block); `ui/fiu-exfiltrated-banner.png`; `ui/convert-matter-selection.jpg` (item window) | |
| **Reticle with microtype** | `ui/cradle-menu-sentinel.jpg` (circle-"+" in four L-brackets plus "01 Set / ID-P / SN-C / MOD / #"); `ref-wiki-bioart-triage.png` (reticle over the temple) | |
| **Glitch mosaic blocks** | `ref-wiki-bioart-rook.png`, `ref-wiki-bioart-triage.png`, Sentinel render in `ui/cradle-menu-sentinel.jpg` | Rectangular tiles displaced or re-tinted. Rows snap to a grid. |
| **Vertical CRT line texture (scanlines run vertically)** | `ref-wiki-bioart-rook.png` | FFT period ≈ 10.4 px at 1409 w, about 0.74% of W [MEASURED]. The lines are vertical, not horizontal. |
| **Chromatic offset (red/cyan fringing)** | `ref-wiki-bioart-rook.png` (red/cyan doubled stencils), `ref-wiki-bishop-splash.jpg` (red smear with a blue fringe), the blue fringe on the S2 key-art flash | |
| **Film grain** | every key art panel at 100% (the reveal blue face panel is the heaviest) | |
| **Pixel and emissive faces** | magenta square pupils (reveal Vandal panel); Destroyer visor glyphs "VD"/"NS"; the pixel skull on the scope of the rifle in `cryo-archive-02.jpg`; glowing 3×3 dot-matrix chest pads on `destroyer-symbiosis-art.jpg` | |
| **Voxel or dither as matter** | the Cradle pixel-cloud tree (`the-cradle-environment.jpg`); the dark-grey pixel-block mosaic on black in the official site fallback `web-refs/mtg-hero-fallback.jpg` | This is the real "dither" in the library. `runner-cutout-dither-mtg.png` is **not** dithered (§2b). |
| **Repeating edge-tape text** | `vandal-runner-blog-03.jpg` ("SEAL-SEAL"), `triage-runner-blog-04.jpg` ("ATTACH") | New device (§3c). |
| **Repeating rotated label strip** | contract rewards (see 03); "UNIQUE" ghost text in `convert-matter-selection.jpg` | |
| **Hatched blocks** | cinematic thumbnails (lime 45° hatch under the shell name); HUD empty slots | |
| **Huge cropped pixel glyphs at a frame edge** | right 7% of each cinematic thumbnail | |
| **Sticker and livery decals** | Rook torso; Triage "S8", "M" and "92EE/S"; Bishop "MT." and "R"; `weapons-gear/moll-peashooter-preorder-art.jpg` | |
| **Boxed caps chip lockups** | `color-refs/mtg_Expedition_Header_1080x1080.jpg`: "NEW / PVE / MODE" in boxed cells over a magenta box with lime "EXPEDITION" | The only magenta-and-lime chip in the set. |
| **Tilted parallelogram lime panels** | `color-refs/mtg_Front_Page_Banner_1920x590.jpg` | |
| **Halftone** | **not found.** No true halftone (variable dot size) appears in any file. The reveal panel is a regular dot grid. | 04 §3.9's "halftone" should read "dot grid". |

---

## 6. Per-image usage plan

**Conventions**
- **Focal** = the point to keep in frame under `object-position`, as (x%, y%) of the full frame.
- **Text** = where copy can sit, with the measured L/E cell values from the 5×5 grid and the type colour.
- **"Scrim"** means the area is too busy (E > 8%) or mid-grey (L 90–180): put a solid panel or a 60–80% black gradient under the text.
- Never set text across a face or the focal point.
- **Avoid** reusing official logo slabs, wordmarks or the cinematic title blocks. **Crop them out.**

| # | File (resolution) | Section / page | Focal (x, y) and crop | Text placement and contrast |
|---|---|---|---|---|
| 1 | `keyart/steam-library-hero.jpg` (3840×1240, 0.95 MB) | **Home hero** (pale "clinical" register) | Destroyer helmet (59%, 42%). Keep the native 3.1:1 on desktop. Mobile: 4:5 crop centred at x 62%. | **Left 0–32%** is an empty pale field (L 231, E 1.2–5.2%). Black type is ≥ 15:1. The best text field in the library. |
| 2 | `keyart/s2-nightfall-keyart-16x9.jpg` (3840, 1.7 MB) | Alternate dark hero / Runners index / Night Marsh | Sentinel helmet (63%, 19%). 21:9 crop y 5–80%. | **Bottom 20%** (L 14–40, E ≤ 3.8%) and **left 20%** (L 12–64): white, about 12–16:1. |
| 3 | `environments/tau-ceti-iv-orbit-reveal-cinematic.jpg` (3840×1920, 1.15 MB) | **Synopsis** ("Tau Ceti IV") | Pod and satellite (53%, 50%). Full 2:1. | The surface texture is busy everywhere (E 14–23%). Use a **bottom 45% black gradient scrim** with white text, or put text top-right x 80–100%, y 0–20% (L 153, E 2.6) on a black panel. |
| 4 | `factions/ref-site-uesc-landscape.png` (**6666×3273**, 5.2 MB) / `environments/uesc-colony-night-landscape.jpg` (3840 copy) | **The colony** | Moon (45%, 34%); UESC building (40%, 88%). Crop 21:9 from y 10–100%. | **Top 20%** (L 26–41, E ≤ 2.8%): white, about 14:1. A large, calm sky band. |
| 5 | `keyart/standard-keyart-16x9.jpg`, crop x 20–100%, y 0–58% (gives 3072×1253) | **Cryo Archive / S'pht / Durandal** lead-in | Compiler core at (54%, 13%) of the full frame, which is (42%, 22%) inside the crop. | Crop-left x 20–40% of the full frame is dark red (L 22–31, E 0.8–4.9%): white, about 13:1. The logo slab is excluded by the crop. |
| 6 | `environments/cryo-archive-07.jpg` (3840) | **Durandal** page background | Studded machine and pink smoke (55%, 55%). | **Top-left and top-right corners** (L 14–24, E ≤ 1.3%) and the left column (L 15–34): white, ≥ 14:1. |
| 7 | `environments/ref-artblast-astra-cryo-control.jpg` (1920) | Durandal / Control hub inset | Central studded sphere (50%, 50%). Crop the bottom 6% (frame bar). | Inset only, no text. |
| 8 | `environments/cryo-archive-05.jpg` (3840) | **Zone: Cryo Archive** hero | Walkway (50%, 47%). Symmetric, so centre crops work at any ratio. | **Top 20%** (L 23–47, E ≤ 5.8%) and the bottom corners (L 10–13): white, ≥ 12:1. |
| 9 | `runners/ref-site-death-dealers.jpg` (**5760×3240**, 7.6 MB) | **Zone: Dire Marsh** hero | Wading squad (66%, 62%); sun (79%, 39%). 21:9 from y 15–90%. | **Top-right corner** x 80–100%, y 0–20% (L 19, E 2.3%): white. Bottom-left x 0–20%, y 80–100% (L 43, E 3.4%): white, about 11:1. Everything else is busy. |
| 10 | `environments/night-marsh-moon-s2.jpg` (3840) | **Zone: Night Marsh** | Moon (48%, 25%). | Almost anywhere outside the moon: the x 0–20% and 80–100% columns are L 2–13, E ≤ 5%. White, about 18:1. The best long-read background. |
| 11 | `environments/ref-artblast-markham-perimeter.jpg` (1920) | **Zone: Perimeter** (launch) | Relay tower (70%, 20%). Crop the bottom 6%. | Top-centre x 20–60%, y 0–40% is pale fog (L 155–219, E 0.7–6.9%): **black** text, 5–13:1. 1920 only, so not full-bleed at 4K. |
| 12 | `environments/perimeter-expedition-symbiosis.jpg` (1920×814) | Perimeter after Symbiosis | Fungal tower (25%, 30%). | L 133 overall, mid-tone, so use a scrim. Inset only (low res, has a first-person gun). |
| 13 | `environments/symbiosis-extraction.jpg` (3840, 4.9 MB) | **Symbiosis / Sunken Reservoir / alien growth** | Runner pair (69%, 82%). | **Top-centre** x 40–60%, y 0–20% (L 227, E 5.8%): **black**, about 16:1. |
| 14 | `keyart/symbiosis-keyart-16x9.jpg` (3840, 4.3 MB) | "What comes next" / Tick Queen | Creature mouth (43%, 45%). | **Top-right** x 60–100%, y 0–20% (L 187–199, E ≤ 5.2%): black, about 11:1. |
| 15 | `environments/the-cradle-environment.jpg` (3840, 4.7 MB) | **The Cradle / WEAVEworms / shells made** | Voxel tree (45%, 22%). | Left column x 0–20%, y 40–80% (L 29–34, E ≤ 4.4%): white, about 14:1. |
| 16 | `factions/uesc-speaker-towers.jpg` (3840) | **UESC** page | "UESC" tower (60%, 45%). | **Right column** x 80–100%, y 0–60% is pale fog (L 139–151, E 1.2–3.4%): black, about 6–7:1, so large type only. |
| 17 | `factions/uesc-bombardier-drone.jpg` (3840) | UESC threats | Drone (42%, 25%). | Use a scrim. Secondary image. |
| 18 | `factions/nucaloric-187-ad-yt.jpg` (1280) | **Factions: NuCaloric** | Pouch (75%, 50%). | Inset. It already holds official type; don't put text over it. |
| 19 | `factions/sekiguchi-shirt-merch.jpg` (1080²) | Factions: Sekiguchi / WEAVEworm | Worm graphic (55%, 40%). | Inset only. |
| 20 | `runners/destroyer-runner-blog-01.jpg` (3840) | **Dossier: Destroyer** | Helmet (67%, 15%); figure x 40–75%. Crop y 0–85%. | Right column x 80–100%, y 20–60% (L 21–33, E ≤ 0.4%): white, about 15:1. |
| 21 | `runners/assassin-runner-blog-02.jpg` (3840) | **Dossier: Assassin** | Face (30%, 30%). Keep the dark left. | Centre column x 40–60%, all rows (L 19–27, E ≈ 0%): white, ≥ 15:1. The background UESC trooper sits at x 80–90%. |
| 22 | `runners/recon-runner-blog-06.jpg` (3840) | **Dossier: Recon** | Helmet (72%, 12%); footprints (80%, 85%). | **Left 20%** (L 6–12, E ≤ 3.1%): white, ≥ 17:1. |
| 23 | `runners/vandal-runner-blog-03.jpg` (3840) | **Dossier: Vandal** | Vandal (63%, 55%). The figure is small: crop 16:9 to x 30–100%, y 15–100%. | **Top 20%** (L 24–33, E ≤ 1.5%): white, about 15:1. |
| 24 | `runners/thief-runner-blog-05.jpg` (3840) | **Dossier: Thief** (the mascot shell) | Face (68%, 33%); drone (32%, 28%). | Bottom-left x 0–40%, y 60–100% (L 20–69, E ≤ 5.2%; the x 0–20% cells are quietest at L 20–38, E ≤ 1.7%): white, about 9–15:1. |
| 25 | `runners/triage-runner-blog-04.jpg` (3840) | **Dossier: Triage** | Face (30%, 30%); drone (70%, 35%). | Busy and mid-lime: use a scrim panel. The quietest cell is the top-centre x 20–60%, y 0–20% (L 74–76, E ≈ 3.7%), white at about 7:1, large type only. |
| 26 | `runners/rook-runner-blog-07.jpg` (3840) | **Dossier: Rook** | Visor (45%, 22%). | **Bottom 20%** (L 22–41, E ≤ 2.6%): white, ≥ 12:1. |
| 27 | `runners/sentinel-s2-media-03.jpg` (3840) | **Dossier: Sentinel** | Helmet (63%, 20%); "08" (15%, 45%). | Right column x 80–100% (L 25–98, E ≤ 2.8%): use a black panel, or white below y 60%. |
| 28 | `runners/ref-wiki-bishop-splash.jpg` (2000) + `bishop-cinematic-yt.jpg` (1280) | **Dossier: Bishop** | Head (35%, 30%). | Both carry text and HUD overlays and are low-res. Use them as a framed inset with no text on top. **Gap**: there is no hi-res textless Bishop. |
| 29 | `keyart/reveal-keyart-16x9.jpg`, panel crops: Assassin x 25–71%, y 0–53%; Vandal x 71–100%, y 0–53%; trio x 25–100%, y 53–100% (`steam-library-hero.jpg` is the wider version of the trio) | Dossier secondary images; Runners index | Per-panel faces | The Vandal panel's blue dot-grid field (x 71–80%) is a textured field, not a plain one; its existing microtype must be cropped out. |
| 30 | `ui/cradle-menu-sentinel.jpg` (3840, 6.7 MB), crop x 5–22%, y 19–90% | **Runners index: head sheet** | Grid of 7 heads plus the Rook card | Crop each 1:1 tile (≈ 300 px at 3840) for nav thumbnails. Official UI, so use it small and credit it. |
| 31 | `ui/fiu-exfiltrated-banner.png` (1920×1200) | **Exfil / ending** | Runner (50%, 45%). | Official UI banner in the centre. As a background, crop y 60–100% (L 9–38) and set our own band. Or use `environments/s2-nightfall-02.jpg` (lightning storm; the left column is L 35–64, E ≤ 9.8%, so use a scrim) as the closing image. |
| 32 | `misc/collectors-edition-hero.jpg` (1920) / `runners/thief-collectors-statue-01.jpg` (1920) | About / credits; Thief dossier secondary | Statue face (55%, 45%) | The white field takes black text: CE hero top-left (L > 220). |

**Resizing for the web**
- All 3840-wide masters are 0.4–7.6 MB. Export AVIF and WebP at **2560 / 1600 / 960 / 640** widths (AVIF q ≈ 55, WebP q ≈ 72). Keep the masters out of the build.
- **Must-resize** (≥ 3.5 MB or wider than 4000):

| File | Size |
|---|---|
| `runners/ref-site-death-dealers.jpg` | 5760, 7.6 MB |
| `keyart/reveal-keyart-16x9.jpg` | 4000, 7.3 MB |
| `factions/ref-site-uesc-landscape.png` | 6666, 5.2 MB PNG; convert to JPEG/AVIF |
| `environments/symbiosis-extraction.jpg` | 4.9 MB |
| `environments/the-cradle-environment.jpg` | 4.7 MB |
| `keyart/symbiosis-keyart-16x9.jpg` | 4.3 MB |
| `environments/server-slam-04.jpg` | 3.6 MB |
| `ui/cradle-menu-sentinel.jpg`, `ui/convert-matter-selection.jpg`, `ui/cradle-lvl50-stats.jpg` | 5.9–6.7 MB each |
| `factions/ref-site-character-gantry-mida.png` | 2.6 MB PNG |

- **Cap at native size** (never upscale): every 1920 Art Blast file, every 1280 YouTube thumbnail, the 1400×875 FIU captures, and the 2000-px Bishop splash. Use them as framed insets of at most about 960 CSS px.

---

## 7. Gaps: imagery the site needs that the library lacks

1. **Durandal.** There is no image of Durandal or its avatar. The Cryo Archive intro cutscene is not captured. Use the Compiler and Control-chamber frames plus type-only treatments.
2. **The colony before the fall.** There are no images of an inhabited colony, colonists, or Earth/Mars departure art. All we have is the night landscape, a studio prefab and the orbit shot.
3. **The UESC *Marathon* ship exterior.** No hull or orbit shot of the ship exists. The orbit still shows the planet and a pod.
4. **Outpost at 4K.** Only 1920 concept art and the Tau Ceti explorer map exist. **Dire Marsh by day** is fine; **Perimeter at launch** is 1920 only, with no clean 4K press still. Burrows and Reservoir interiors are only the Symbiosis shots.
5. **Factions.** There are no hi-res faction logos (the wiki PNGs are 638–1646 bytes) and no agent portraits above 1280. Only the NuCaloric ad and the Sekiguchi shirt are usable. MIDA has the site gantry PNG; Traxus and Arachne have no imagery at all.
6. **Assassin, Rook and Destroyer cinematic thumbnails** are not in `runners/`. Rook is in `motion-refs/` at 1280.
7. **Bishop above 2000 px.** We also have no clean, textless Bishop render.
8. **Clean shell renders** (turnarounds or cut-outs with alpha) for dossier spec modules do not exist. The cradle portrait grid has text-free 1:1 heads at about 300 px only.
9. **The Pfhor** (teased in 06) and **the Tick Queen** at hi-res: only the tick in `server-slam-04.jpg` and the Symbiosis key art creature.
10. **An exfil or death sequence** with no UI, for the ending page. `fiu-exfiltrated-banner.png` carries official UI.
11. **Textless versions of the standard and deluxe key art.** Every version has the logo baked in, so we can only crop panels out of it.
