# 04: Color and the graphic-design layer

Researcher topic: palette, color semantics, decals, liveries, logos, the "brand" system.
Date: 2026-11-29.

Evidence tags: **[OFFICIAL]** Bungie, Sony or official-site material · **[REPORTED]** press coverage · **[MEASURED]** my own pixel or CSS sampling · **[OBSERVATION/COMMUNITY]** my visual reading or a fan source.

Launch check: Marathon launched on **5 March 2026** for PC, PS5 and Xbox Series X|S. The Steam appdetails API reports `release_date: 5 Mar, 2026, coming_soon: false` [MEASURED] (https://store.steampowered.com/api/appdetails?appids=3065800). Reviews landed in March 2026 [REPORTED] (https://www.pcgamer.com/games/fps/marathon-review, https://www.gamesradar.com/games/fps/marathon-review/). As of November 2026 the game is in Season 2, "Nightfall" [OFFICIAL] (https://www.marathonthegame.com/, https://press.bungie.com/Marathon-Season-2-launch-press-kit).

Working files:
- Sampling images and the downloaded site CSS: `D:\Projects\experiments\BungieMarathon\assets\official\color-refs\`.
- Swatch sheet of the measured values: `color-refs\palette-swatches-measured.png`.
- While I was working, another agent reorganised `assets/official/` into category folders and removed my first `color-refs` folder. I re-created it with the core sampling set. Some press images now live under other names, for example `keyart/reveal-keyart-16x9.jpg`.

---

## 0. TL;DR (corrections to our baseline)

| Baseline guess | Verdict | Evidence-based replacement |
|---|---|---|
| acid `#CFFF04` | **Close but wrong.** The official value is greener. | **`#C0FE04`**. It is the site CSS `--primary` and the fill of all 78 paths in the official logo SVG [MEASURED]. |
| pale paper `#E4E6DF` (warm) | **Not supported.** No warm paper tone turns up anywhere. | The pale register is **cool or neutral**: product white `#FFFFFF`, cool studio grey-blue `#D4DDE8`, neutral merch grey `#CFCFCF` [MEASURED]. |
| black | Correct, and it is **pure** `#000000`. | `#000` background plus `#1C1C1C` surface [MEASURED, site CSS]. |
| signal red `#FF2E4C` | Roughly right as a family. | Promo red is `#F40042` (Expedition title). UI error orange-red is `#F24723` [MEASURED]. |
| cobalt `#2440FF` | Partly right, but the official secondary is **violet**, not cobalt. | Season 2 theme `#5200FF` [MEASURED, site CMS] · ~~deluxe band `#3F01FC`~~ (withdrawn, see §1a) · key-art cobalt `#1A07FE`, cyan-blue `#2C7CFE` [MEASURED]. |
| steel `#9A9E97` | **Not supported.** | The neutrals are pure greys: `#717171` muted text, `#555555`, `#1C1C1C` [MEASURED]. Environment fog runs a cool grey-green (around `#92A09F`). |

---

## 1. Measured palette

Method: I downloaded official images (Steam store screenshots via the Steam API, marathonthegame.com Contentstack assets, and press.bungie.com press-kit files) and sampled them with Python PIL (`python -I`). Two kinds of value appear below:
- **"field"**: the median of a region.
- **"peak"**: the median of the top 10% most saturated pixels in a hue window. Peak values approximate the intended paint or emissive colour before lighting and JPEG loss.

CSS and SVG values are exact. Pixel samples from JPEGs are ±2–6 per channel.

### 1a. Brand and UI system (exact or near-exact)

| Hex | Name | Role | Source |
|---|---|---|---|
| `#C0FE04` | Marathon acid | The only brand colour: logo, primary buttons, nav accent, key-art slab, merch band | `--primary:#c0fe04` in `https://www.marathonthegame.com/_next/static/chunks/0gtu6cc4cxdsl.css` (saved as `color-refs/marathonthegame_site.css`). 78 × `fill="#C0FE04"` in `Marathon-logo-en-new.svg`. 17 × in `Hero_Graphic.svg` [MEASURED] |
| `#C0FE05` | (same, raster) | Key-art slab | `press25_keyart_reveal_16x9.jpg` (press.bungie.com Gameplay Reveal kit), region x 0–2% [MEASURED] |
| `#BFFE04` / `#C1FE03` | (same, raster) | "NEW PVE MODE" tag; Deluxe Edition wordmark | `mtg_Expedition_Header_1080x1080.jpg`; `press26_midnight_decay_composite.jpg` [MEASURED] |
| `#C2FC0C` (approx.) | 2023 acid | 2023 announce key-art slab. It is a 600 px JPEG, so treat it as the same colour. | `press2023_announce_keyart_600.jpg` (gamespress) [MEASURED; file not retained in the library, value not re-verifiable] |
| `#000000` | Void | Site background, wordmark on acid, letter fills | CSS `--background:#000` [MEASURED] |
| `#1C1C1C` | Surface | Cards, empty slots | CSS `--surface:#1c1c1c` [MEASURED] |
| `#717171` | Muted | Secondary text, placeholder strokes | CSS `--foreground-muted:#717171` [MEASURED] |
| `#555555` | Mid grey | Minor UI | site CSS [MEASURED] |
| `#FFFFFF` | White | Body text; product-shot backgrounds | CSS `--foreground:#fff`; `MTHN_LE_HS_PREORDER_LAUNCH_BLOG` bg = `#FFFFFF` [MEASURED] |
| `#F24723` | Error orange-red | `--error`. On error pages `body:has(.error-page){--primary:var(--error)}`, so the accent itself swaps. | site CSS [MEASURED] |
| `#5200FF` | Nightfall violet | Season 2 theme accent, set from the CMS as `theme_options.primary_color` and applied inline as `--primary:#5200FF` | marathonthegame.com HTML, "Theme: Season 2" [MEASURED] |
| ~~`#3F01FC`~~ | (withdrawn 2026-11-29) | Re-measurement found no violet band in `press26_midnight_decay_composite.jpg` (edges `#B1C2D4`/`#BDCDE3`); the violet family is instead evidenced by the Creators portal CSS `#3F01FB` (07 §1.3) and 08 thumbnails | — [WITHDRAWN; was MEASURED] |
| `#5100FF` (peak) | Violet bounce | Rim and back light on the Season 2 character render | `mtg_marathon.bungie.character.png` [MEASURED] |

### 1b. Pale / high-key register (product, CE, merch, one key-art panel)

| Hex | Name | Role | Source |
|---|---|---|---|
| `#D4DDE8` | Cool studio pale | Collector's Edition backdrop: cool, slightly blue | `press26_CE_hero_static.jpg` (pre-order kit, `Marathon-CE-Hero-Static-1920x1080`), top 12% [MEASURED] |
| `#CFCFCF` | Merch grey | Flat neutral field behind apparel, with sparse "+" marks | `press25_merch_logo_social_1920x1080.jpg` (Gameplay Reveal kit) [MEASURED; file not retained in the library, value not re-verifiable] |
| `#DCF5E6` / `#BCE2CF` | Mint-white haze | High-key lower panel of the 2025 key art (white shells in white fog, acid bleed) | `press25_keyart_reveal_16x9.jpg`, lower-right panel [MEASURED] |
| `#92A09F` / `#A3AEA9` | Fog grey-green | Overcast daylight skies on Tau Ceti IV | `2026_Marathon_Weaponless_Press_Kit_Compressed_002` [MEASURED] |

### 1c. Hot and signal register

| Hex | Name | Role | Source |
|---|---|---|---|
| `#F40042` | Signal red | Promo headline ("EXPEDITION"), set on acid | `mtg_Expedition_Header_1080x1080.jpg` [MEASURED] |
| `#E50FCD` peak / `#DC1ABE` field | Hot magenta | Cosmetic weapon (MOLL "Peashooter" pre-order skin) | `press26_moll_peashooter.jpg` [MEASURED] |
| `#ED0E5A` | Pink-red | Glove and hand on the Season 2 weapon slide | `mtg_S2-Media_Desktop_Slide-05.jpg` [MEASURED] |
| `#F50C7D` | Deluxe pink | Pink cosmetics in the deluxe composite | `press26_midnight_decay_composite.jpg` [MEASURED] |
| `#E524C5` | Key-art magenta | Pixel-square eyes and rim light, 2025 key art | `press25_keyart_reveal_16x9.jpg` [MEASURED] |
| `#ED1124` | 2023 red | Dominant flood of the 2023 announce key art | `press2023_announce_keyart_600.jpg` [MEASURED; file not retained in the library, value not re-verifiable] |

### 1d. Blues

| Hex | Name | Role | Source |
|---|---|---|---|
| `#2C7CFE` (field) / `#2460FE` (peak) | Cyan-blue | Portrait panel, 2025 key art | `press25_keyart_reveal_16x9.jpg` top-right [MEASURED] |
| `#1A07FE` (peak) / `#2920DF` | Electric cobalt | Deepest key-art blue, sitting between blue and violet | same [MEASURED] |
| `#0C4ED5` / `#1E57CF` | Night blue | Season 2 key slide, moonlit | `mtg_S2-Media_Desktop_Slide-01.jpg` [MEASURED] |
| `#1567C6` / `#2E57B3` | Interior blue | Blue-flooded interior | `steam_ss05.jpg` [MEASURED] |
| `#0D162D` | UESC hull navy | Night hull around the "UESC" lettering | `mtg_marathon.bungie.uesc.landscape.png` [MEASURED] |

### 1e. In-game HUD (Steam screenshots, 1920×1080)

| Hex | Name | Role (my reading) | Source |
|---|---|---|---|
| `#D141E4` | Shield magenta | Segmented shield bar (4 segments) | `steam_ss02.jpg` px (80–280, 968–995) [MEASURED] |
| `#AB49DF` / `#4C9AD9` | Shield violet / blue | The same bar in other shots. The colour likely tracks shield **rarity** (purple Superior, blue Deluxe) [OBSERVATION, unconfirmed] | `steam_ss03.jpg`, `steam_ss01.jpg` [MEASURED] |
| `#B5BAC3` | Health white-grey | Health bar under the shield | `steam_ss02.jpg` [MEASURED] |
| `#FEA628` | Squad amber | Squad position tag "C3" | `steam_ss02.jpg` [MEASURED] |
| `#58D0FA` | Squad cyan | Squad position tag "A1" | `steam_ss02.jpg` [MEASURED] |
| `#03DB74` | Rarity green | Underline on a consumable slot (Enhanced = green) | `steam_ss02.jpg` [MEASURED] |
| `#8623BB` | Rarity purple | Underline on the weapon panel (Superior = purple) | `steam_ss02.jpg` [MEASURED] |
| `#7CCF01` | Zone-label green | Compass sub-label ("MAINTENANCE", "BIO-RESEARCH", "AI UPLINK") | `steam_ss02.jpg` (905–1015, 95–112) [MEASURED]. It is darker and yellower than brand acid, probably because of HUD alpha over a dark scene. |

### 1f. Environment floods and props

| Hex (peak) | Name | Context | Source |
|---|---|---|---|
| `#D01117` | Alarm red | Red-flooded combat room, heavy bloom | `steam_ss07.jpg` / DEC press 007 [MEASURED] |
| `#D53019` | Maintenance red-orange | "MAINTENANCE" sector | `steam_ss02.jpg` [MEASURED] |
| `#04C65C` | Bio green | "BIO-RESEARCH" sector | `steam_ss03.jpg` [MEASURED] |
| `#CF2287` | Lounge magenta | Pink neon locker room with scrawled graffiti | `steam_ss09.jpg` [MEASURED] |
| `#B81A41` | Crimson flora | Alien grass (Crew Up promo) | `mtg_Crew_Up_Blog_1920x590.jpg` [MEASURED] |
| `#52BCB2` | Teal structure | NuCaloric-branded ("nu") teal buildings | Weaponless kit 001 [MEASURED] |
| `#E35C57` | Coral pods | Red-coral modules with stencil lettering | Weaponless kit 003 [MEASURED] |
| `#B24718` / `#993310` | Burnt orange | Expedition crates; landing pads | `mtg_Expedition_Header`, Weaponless kit 009 [MEASURED] |
| `#2398AB` | Cyan prop | Expedition props | `mtg_Expedition_Header` [MEASURED] |
| `#C28922` | Ochre tag | Orange hang-tags on the Season 2 character | `mtg_marathon.bungie.character.png` [MEASURED] |

Caveat: environment values are **lit** colours, not albedo. They are useful as mood floods, not as paint chips.

---

## 2. Color semantics

**Brand rule: monochrome plus one spot colour, which is swappable.**
- The official web system uses only `#000`, `#fff`, two greys, `#1C1C1C`, `#C0FE04` and `#F24723` [MEASURED, site CSS; agrees with 07-web-marketing.md].
- The spot colour is a **single CSS variable that changes with context**:
  - `.theme-default{--primary:var(--foreground)}`: white by default inside some sections.
  - Season 2 sections set `--primary:#5200FF`.
  - Error pages set `--primary:#F24723`.

  [MEASURED] (site CSS and HTML: https://www.marathonthegame.com/)
- Season branding therefore = **black + white + one season colour**. Acid stays the permanent brand colour; violet is Season 2's [MEASURED; the Season 2 "NIGHTFALL" tab is a violet slab with acid type, per my homepage screenshot].

**Rarity: an MMO-standard ladder** [OFFICIAL] (https://www.playstation.com/en-us/games/marathon/runners-guide-marathon-tau-ceti-iv/):

| Tier | Colour |
|---|---|
| Standard | grey |
| Enhanced | green |
| Deluxe | blue |
| Superior | purple |
| Prestige | gold |

- A higher tier, **Contraband**, exists above Prestige; its colour is unknown [OBSERVATION/COMMUNITY] (https://www.marathonwiki.com/Rarities).
- Rarity is set by attached mods, not by the base item [OFFICIAL, same PlayStation page].
- In the HUD, rarity appears as a thin coloured underline under item slots: green `#03DB74`, purple `#8623BB` [MEASURED].

**Zone and space coding** [OBSERVATION, strongly evidenced]:
- Interior sectors are lit as single-hue floods. The HUD compass names the sector: red/orange "MAINTENANCE" (`steam_ss02`), green "BIO-RESEARCH" (`steam_ss03`), plus blue interiors and a magenta lounge.
- One room = one hue. This is the in-world version of "monochrome + one spot colour."
- Exteriors are different: desaturated fog grey-green and night navy, punctuated by painted prop colours (teal, coral, orange, acid).

**Faction and enemy coding** (weak evidence; flag as uncertain):
- **UESC**: navy and indigo hulls with large white "UESC" lettering, and blue-lit interiors. Its security robots read black and white with red optics. [OBSERVATION: `mtg_marathon.bungie.uesc.landscape.png`, DEC press 001/004/009]
- **NuCaloric**: teal architecture carrying a lowercase "nu" mark [OBSERVATION: Weaponless kit 001, Runner blog 004]. Its handler Gaius is "a plain, pink, expressionless head" [REPORTED] (https://www.pcgamesn.com/marathon/factions).
- **Arachne**: a "blood-red aesthetic" [REPORTED, same URL].
- **Sekiguchi**: handler Nona is white with red eyes [REPORTED, same URL]. The CE "Sekiguchi Shirt" asset and the white/acid CE packaging suggest **white + acid** [OBSERVATION].
- CyberAcme, Traxus and MIDA: no colour evidence found. **Open question.**
- No source states an official per-faction palette.

**Team / squad**: squad slots use distinct tag colours (amber `#FEA628`, cyan `#58D0FA`) plus letter-number codes (A1, C3) [MEASURED]. The full mapping is unknown.

**Hazard**:
- Hazard stripes appear in several colourways: acid/black, red/white, yellow/black, orange/white [OBSERVATION; images in §3].
- The UI's "danger" colour is orange-red `#F24723` [MEASURED].
- **Alien / anomaly**: Season 2 "Nightfall" pairs violet (`#5200FF`) with the Anomaly [OFFICIAL, homepage copy: "the Anomaly stirs" next to violet theming]. The cocoon / "green eye" slide uses teal-green bioluminescence [OBSERVATION: `S2-Media_Desktop_Slide-04`]. This is evidence of a pattern, not a stated rule.

---

## 3. Graphic motifs

All items below are [OBSERVATION] from the named official images unless tagged otherwise.

1. **Vertical wordmark slab.** MARATHON is set top-to-bottom, reading as rotated type, filling a full-height acid slab.
   - The slab is exactly **25.0% of the width** on the 2025 16:9 key art: 998/4000 px [MEASURED].
   - It sits on the right edge (2023 announce, Steam header at 87–97% of width [MEASURED]) or the left edge (2025 key art, Deluxe art).
2. **Meta column next to the wordmark.** A narrow column of micro-marks runs alongside the logo: a stacked barcode bar, an "X", a square target (dot in a square), stacked two-digit numerals ("28 93 81"), a tiny "MARATHON / TAU CETI IV" line, a quoted slogan, and "TM". It appears on the key art, the merch side band, the Steam capsule and the website hero (my homepage screenshot). Sources: Gameplay Reveal kit; https://www.marathonthegame.com/.
3. **Registration "+" crosses and corner crop ticks** float in empty fields (merch grey, CE pale, white hardware shots, site cards). Empty-news-slot placeholders use crop-mark frames and lists of mock part codes ("FX-104, GZ-72X…") [OBSERVATION: homepage].
4. **Bracketed UI labels**: `[↗]`, `[⌄]`, `[ S 169 ]`. The compass in brackets is a HUD motif; the site nav echoes it [OBSERVATION: homepage + `steam_ss02`].
5. **Huge stencil and dot-matrix numerals** on architecture ("08", "424", "535", "2") and on shells ("03", "19"). Some are wildly oversized and cropped by the frame [OBSERVATION: S2 slide 03, `steam_ss02`, Weaponless kit 007/009].
6. **Pixel / dither faces.** Helmet visors show low-res pixel glyphs (skulls, faces, pixel eyes), and key-art eyes are emissive magenta squares. Bungie's art lead cites **digital dithering** and **3D-printing lattices** as visual references [REPORTED quote of Brian Vinton] (https://www.space.com/entertainment/space-games/bungie-explains-marathons-graphic-retro-futurism-aesthetic-and-the-live-narrative-lessons-it-learned-from-destiny-interview). The site ships a dithered runner cutout (`runners/runner-cutout-dither-mtg.png`, catalogued by another researcher).
7. **Hazard stripes as livery.** Diagonal acid/black stripes on the Marathon DualSense; red/white on coral pods; orange/white chevrons on walls; yellow/black on industrial gantries; black/white zebra bands on tarps in the key art [OBSERVATION: pre-order kit controller image; Weaponless 003; DEC 008; Runner blog 005; key art].
8. **Sponsor-style livery on gear.** Weapons and shells carry logo blocks, QR-like squares, alphanumeric part codes, "+" medic crosses, "#" hash marks and "X" marks, placed asymmetrically like F1/MotoGP sponsor patches. Example: the MOLL "Peashooter" is hot magenta with an acid grip, a violet QR patch and small type.
9. **Halftone / dot grids** sit over photographic panels (key-art portrait panel), together with **visible film grain/noise** on CG key art [OBSERVATION: key art at 4000 px].
10. **Panel compositing.** Key art is a hard-edged **mosaic of 3 unequal panels** with no gutters, each with a different temperature (dark teal/pink, saturated blue, high-key white). Image panels are butted together edge to edge; the colour slab acts as the "spine."
11. **Corporate pseudo-brands in the world**: "UESC" in large extended sans on hulls; lowercase "nu" (NuCaloric); stencil blocks of letters on pods. Fake-corporate branding is a core layer [OBSERVATION].
12. **Hand-made counter-mark**: scrawled, repeated handwritten graffiti over clean paint (pink lounge, `steam_ss09`). It is rare, and that is why it reads.

**Composition rules (inferred)** [OBSERVATION]:
- One colour slab plus image panels. Type is either **enormous** (wordmark, stencil numerals) or **microscopic** (meta column, codes), with almost nothing in between in key art.
- Asymmetry everywhere: logo on one edge, marks clustered in corners.
- Large empty fields. The site is mostly pure black with a single block of copy (homepage screenshot). Merch and CE shots leave 60–80% of the frame as empty pale field.
- Cropping: oversized numerals and characters are cut by the frame edge.

---

## 4. Logo and marks

- **Emblem.** A heavy ring whose bottom is cut by a vertical slot, giving a keyhole silhouette.
  - Available as acid-on-black, white-on-black and black [OFFICIAL press kit: `Marathon_Logo_WordMark_Green/…_ALT/…_Black/…_White`] (https://press.bungie.com/Marathon-Gameplay-Reveal-Press-Kit).
  - It appears tiny as a "degree sign" after the wordmark, and as the site nav and favicon mark.
  - It continues the original 1994 Marathon symbol [OBSERVATION/COMMUNITY; the lineage is widely recognised, but I did not fetch a source].
- **Wordmark.** An ultra-condensed, squared display face with rounded inner corners and stencil-like notches (for example in the M). It is used vertically (viewBox **174 × 538**, ratio ≈ 1 : 3.09, in `Marathon-logo-en-new.svg`) and horizontally (mobile SVG **538 × 174**; footer lockup 230 × 70) [MEASURED].
  - Webfonts loaded by the official site [MEASURED, site CSS]:
    - **"MarathonShapiro Wide 65"** (display, a custom cut of Shapiro).
    - **Shapiro 55 Middle**.
    - **KH Interference** (decorative).
    - **PP Fraktion Mono** (stylised mono).
    - **TT Interphases Pro** (body).
    - **ShoraiSans** for CJK locales.
  - Body copy uses `font-variant-numeric:slashed-zero`.
- **2023 vs 2025.** The 2023 announce art used a **widely letter-spaced condensed** "M A R A T H O N" on a right-edge acid slab over a red image [MEASURED/OBS: `press2023_announce_keyart_600.jpg`]. From the 2025 Gameplay Reveal the wordmark is the **tight, heavy, stencil-notched** version [OBSERVATION]. Our site should follow the 2025+ construction *principles*, not copy the letterforms (see §7).
- **Season and sub-brand marks**: "NIGHTFALL" is set vertically in a violet slab beside the MARATHON wordmark (homepage). The Deluxe Edition uses an acid "DELUXE_EDITION" with an underscore plus a violet edge band [MEASURED/OBS].
- **Faction logos**: I found no official faction logo sheet. In-world I can identify the lowercase "nu" (NuCaloric) and "UESC" lettering. **Open question.**

---

## 5. Lineage: borrowed vs. new

Stated influences [REPORTED, Joseph Cross 2023 thread as quoted by Creative Bloq and 80.lv] (https://www.creativebloq.com/3d/video-game-design/bungies-art-director-explains-marathons-controversial-art-style, https://80.lv/articles/marathon-art-director-shares-the-team-s-creative-influences):
- **Graphic and pop culture**: Wipeout, The Designers Republic, Ghost in the Shell, Aeon Flux, Otomo, Koji Morimoto, Chris Cunningham, Alberto Mielgo, Spider-Verse.
- **Games**: Metal Gear Solid 2, Mirror's Edge, Death Stranding.
- **Outside games**: F1, MotoGP, product/apparel design, high fashion.
- Cross's definition of graphic realism: a "simplified/deconstructed universal design language, strong graphic design and color statements, and limited materials."

Other official framing:
- Franchise director Philip Asher [REPORTED] (https://www.gamesradar.com/games/fps/marathon-is-a-greatest-hits-of-90s-futurism-according-to-bungie-lead-who-says-the-shooter-was-deeply-inspired-by-wild-playstation-ads-and-translucent-dualshocks): Wipeout, 90s/00s PlayStation ads (Mental Wealth) and **translucent DualShocks** are "huge influences."
- Game director Joe Ziegler [OFFICIAL] (https://blog.playstation.com/2025/04/12/marathon-developer-interview-bungie-shares-more-on-its-extraction-fps-action/): the aesthetic is inspired by graphic design and modern product design. Bold, print-like graphics are set against a very organic background. The tone is paranoia.
- Brian Vinton [REPORTED, Space.com]: "graphic retro futurism," dithering, lattices, techwear.
- Kotaku frames the look as borrowing from Nike sneaker culture and IKEA assembly; this is Kotaku's framing of the ReaderGrev interview, not a verified direct quote from Cross (02 §2) [REPORTED] (https://kotaku.com/marathon-bungie-development-runner-art-2000661234).

**Borrowed (TDR / Wipeout / Swiss / 90s PlayStation):**
- Fake-corporate branding and sponsor livery (TDR's Wipeout team liveries; F1).
- Micro-type data clusters, barcodes and registration marks as ornament (TDR).
- One loud spot colour against black/white (Swiss/TDR).
- Grid-led layouts with asymmetric blocks (Swiss).
- Pictogram-like icons (Runner, Weapon and Location icons on the site are 24 × 24 monoline SVGs [MEASURED]).
- Club-flyer acid palette (90s UK PlayStation comms).
- Translucent coloured plastics (90s hardware).
- **Japanese typography mixing**: weakly evidenced. Sekiguchi is a Japanese-named corporation and the site carries a CJK font for localisation, but I did not find mixed JP/Latin graphic lockups in the official art I sampled. **Flag as uncertain.**

**New, or Marathon-specific:**
- The acid slab as a structural "spine" taking exactly a quarter of key art.
- Room-scale monochrome light floods, keyed to named sectors in the HUD.
- Pixel and dither glyphs as faces and visors.
- Toy-like chunky shells (the "grasshoppers at Coachella" read [REPORTED, GamesRadar above]) set in grounded, foggy, organic landscapes.
- The live, CMS-driven season accent swap (`--primary`).

Community caution: commentators note that much of this language predates any single artist and traces to TDR, Wipeout and sports branding [OBSERVATION/COMMUNITY] (https://gameranx.com/updates/id/538858/article/just-how-much-did-bungie-plagiarize-marathon-multiple-artists-chime-in-but-one-account-is-especially-damning/).

---

## 6. Materials and light

**What "limited materials" looks like in practice** [OBSERVATION, from the official renders named]:
- **Matte, flat-painted plastics and soft-touch polymers** dominate the shells: the white Thief CE statue, white and acid shells, the black DualSense-like finishes (CE and Runner-blog press kits).
- **Satin black "latex"/rubber**: Kotaku described the alpha palette as hyper-saturated pinks and neon yellows against cold steel blues and **latex blacks** [REPORTED] (https://kotaku.com/marathon-visuals-art-bungie-updated-director-2000655713).
- **Translucent sheeting and plastics**: white translucent tarps in the key art; iridescent translucent film in reveal cinematic 01–02; resin diorama base on the CE statue. This is consistent with Asher's "translucent DualShocks" [REPORTED].
- **Emissive**: pixel eyes, visor glyphs, sector light strips, ammo counters.
- **Little metal sheen.** Metals read as painted or anodised rather than chrome.
- **Concrete and painted panel** for architecture.

**Light and colour interaction:**
- Interiors are **single-hue floods with strong bloom and lens flare**; red rooms nearly clip (`steam_ss07`: 16% of pixels sit in the red hue band at high saturation [MEASURED]).
- Exteriors use **volumetric fog and haze, god-rays, overcast diffusion** (green swamp light, `steam_ss06/08`).
- Key art adds **film grain / noise** and **dot-grid overlays** [OBSERVATION].
- The pale register is **overexposed and high-key**: white shells in white fog with acid spill (key-art lower panel `#DCF5E6`).
- **Change since the alpha**: final lighting leans **warmer with more pronounced shadows**. Critics felt this lost some of the cool minimalism [REPORTED, Kotaku above]. Cross had left Bungie before launch [REPORTED] (https://www.pcgamer.com/games/fps/marathon-art-director-joseph-cross-has-departed-bungie-im-incredibly-proud-of-the-visual-world-we-built/).

**The realistic counter-layer** [OBSERVATION]:
- Scuffed concrete, rust and grime on walls and pads (Weaponless kit 009).
- Chipped paint on weapons.
- Handwritten graffiti.
- Mud and water on shells (marsh shots).
- Cross's other half of the formula: "realistic proportions & scale, implied functional & detail, and a generally grounded world" [REPORTED, Creative Bloq above].

---

## 7. Motifs to avoid copying (the Antireal incident)

**What happened:**
- In May 2025, artist **Antireal (Fern Hook)** showed that Marathon's closed-alpha environments used decals lifted from her **2017 daily poster series** [REPORTED] (https://www.pcgamer.com/games/fps/artist-accuses-bungie-of-stealing-her-designs-for-marathons-art-i-am-tired-of-designers-from-huge-companies-moodboarding-and-parasitising-my-designs-while-i-struggle-to-make-a-living).
- Bungie confirmed "unauthorized use of artist decals" in a texture sheet made by a former artist [OFFICIAL statement via @MarathonDevTeam, quoted in the same PC Gamer piece and in https://www.windowscentral.com/gaming/bungie-responds-to-marathon-art-theft-controversy-admitting-it-stole-assets-and-blaming-a-former-developer].
- Cross said it was "a very small set of assets" (decals on buildings and crates) that would be replaced [REPORTED] (https://www.pcgamer.com/games/fps/haunted-looking-art-director-livestreams-apology-for-marathon-theft-scandal-but-chat-is-merciless-would-write-an-original-comment-but-i-dont-see-any-good-ones-to-plagarize).
- Antireal later said the matter was resolved with Bungie and Sony to her satisfaction [REPORTED] (https://www.pcgamer.com/games/fps/the-marathon-art-theft-debacle-has-been-resolved-to-my-satisfaction-according-to-the-artist-bungie-stole-from).
- One outlet reports she is credited as "Visual Design Consultant" [REPORTED, unverified].

**Specific copied elements [REPORTED]:**
1. The word **"ALEPH"** in caps with the line **"Dark-space haulage logistics"**, plus a **rectangle made of slashes** beneath it, reproduced "unaltered" with only a colour change and the same font, on a series of structures (PC Gamer above; https://80.lv/articles/marathon-accused-of-plagiarizing-an-artist-s-work-from-eight-years-ago).
2. The numeral **"28"** from her daily series (posted 28 Sept 2017) with a **box reading "ANTIREAL DAILY SERIES"**, mirrored, with her personal note still legible (80.lv).
3. A **double-arrow logo** from a third poster, confirmed in alpha gameplay by PC Gamer.
4. A row of **seven icons** from the same poster (80.lv).
5. A **sequence of logos in boxes** printed on in-game tarps and sheeting (PC Gamer).
6. Her **personal name and mark** (Creative Bloq: https://www.creativebloq.com/3d/video-game-design/marathon-features-stolen-art-its-developer-really-needs-to-learn; Windows Central).

Bungie's investigation focused on these decals. Wider "style" accusations were disputed (PC Gamer; Gameranx).

**Rules for our site:**
- Never use "ALEPH", "Dark-space haulage logistics", "ANTIREAL", "DAILY SERIES" or the "28 + label box" lockup.
- No double-arrow logos, slash-filled rectangles, rows of seven boxed icons, or boxed logo strips.
- More broadly, **do not trace any poster or decal**, whether Bungie's or anyone else's.
- Do not reuse Bungie's own marks either:
  - the keyhole emblem;
  - the MARATHON wordmark;
  - "UESC" or "nu" lettering;
  - the meta column with "28 93 81", "TAU CETI IV" and the slogan.
- Generate our own micro-code system (see §8).

---

## 8. Implications for the site (concrete CSS tokens)

Principle: **black/white + one swappable spot colour per surface**, high-key pale "product" surfaces for reading pages, and room-style monochrome floods for lore "zones." The acid is shifted slightly so we read as homage, not as an official property.

```css
:root {
  /* Neutrals: pure, no warm or steel cast (official system uses pure greys) */
  --c-void:      #000000;
  --c-surface:   #1C1C1C;   /* matches official --surface */
  --c-surface-2: #2A2A2A;
  --c-line:      #555555;
  --c-muted:     #717171;   /* matches official --foreground-muted */
  --c-paper:     #FFFFFF;   /* product-shot white */
  --c-pale:      #D4DDE8;   /* cool CE backdrop; replaces our warm #E4E6DF */
  --c-pale-2:    #CFCFCF;   /* merch grey */
  --c-ink:       #000000;

  /* Brand spot: official is #C0FE04. Ours is nudged ~2-3% so it is not a 1:1 trademark colour */
  --c-acid:      #C4FF1A;   /* reads as Marathon acid; distinct hex */
  --c-acid-ink:  #000000;   /* acid is ALWAYS paired with black type, never white */

  /* Context spots (one per surface, swapped via --spot) */
  --c-violet:    #4A00F5;   /* Nightfall/anomaly family (official #5200FF; Creators CSS #3F01FB) */
  --c-signal:    #F2003F;   /* promo red family (official #F40042) */
  --c-alert:     #F24723;   /* error/danger orange-red (official --error) */
  --c-magenta:   #E214C8;   /* cosmetic hot pink family (#E50FCD) */
  --c-cobalt:    #1E14F0;   /* key-art electric blue (#1A07FE) */
  --c-cyan:      #2C7CFE;

  /* Rarity ladder (official names; our own hexes, close to the measured HUD values) */
  --r-standard:  #B5BAC3;
  --r-enhanced:  #03DB74;
  --r-deluxe:    #3A8DFF;
  --r-superior:  #8A2BE2;
  --r-prestige:  #F2B705;
  --r-contraband:#E214C8;   /* GUESS: colour unknown; placeholder */

  /* Zone floods for lore chapters (use as full-bleed backgrounds with grain) */
  --z-maintenance: #D53019;
  --z-alarm:       #D01117;
  --z-bio:         #04C65C;
  --z-uesc:        #0D162D;  /* navy, + white extended caps */
  --z-lounge:      #CF2287;
  --z-nucaloric:   #52BCB2;
  --z-fog:         #92A09F;

  --spot: var(--c-acid);    /* the ONE accent of the current surface */
  --radius: 0;              /* official CSS uses no radii or shadows */
  --hair: 1px;
}
[data-season="nightfall"] { --spot: var(--c-violet); }
[data-state="error"]      { --spot: var(--c-alert); }
.surface-pale { background: var(--c-pale); color: var(--c-ink); }
.slab { background: var(--spot); color: var(--c-acid-ink); inline-size: 25%; } /* 25% spine, as in key art */
```

Usage rules:
1. One spot colour per viewport.
2. Acid always carries black type. Measured contrast of `#C0FE04` against `#000` is about 17:1, so it passes; white on acid fails.
3. Floods are for chapter headers only. Body text stays on void or pale.
4. Type comes in two sizes only: giant display and micro-mono. Avoid mid-size flourishes.
5. Micro-marks must be **our own invention**: "+" registration crosses, corner ticks and bracket labels are generic. For codes, generate our own (for example "TC4-LORE-0xx").
6. Add grain and a subtle dither overlay to imagery, not to UI chrome.
7. Hazard stripes are allowed as generic 45° bands (for example acid/black at 12 px), but not copying any specific Bungie decal.

---

## 9. Open questions

1. **Faction palettes and logos.** There is no official sheet. CyberAcme, Traxus and MIDA colours are unknown; Arachne red and NuCaloric teal/pink are only partly evidenced. An in-game faction-screen capture would settle it.
2. **Contraband rarity colour** is unknown.
3. **Shield-bar colour**: is it rarity-keyed (measured magenta, violet and blue across shots)? Needs confirmation.
4. **Squad tag colours** (amber, cyan): is the full set fixed per slot?
5. **The ArtStation "Marathon Art Blast"** (https://magazine.artstation.com/2026/06/bungie-marathon-art-blast/) was blocked by a Cloudflare JS challenge for this agent; it was later retrieved with plain curl (research/sources/artstation-art-blast-2026-06-18.txt). It likely holds artist breakdowns of decals and livery sheets. Try it in a real browser.
6. **Cross's ReaderGrev interview** (Nike, IKEA) was only seen via Kotaku. The primary source was not fetched.
7. **Japanese/Latin type mixing** in official art: not confirmed in my sample.
8. **Press-kit filename offset.** press.bungie.com download links sit *after* the preceding item's filename in the HTML. My first mapping was off by one, and I renamed the files after checking dimensions. Other agents scraping press kits should verify by image size or content.
9. **Lighting drift**: launch and Season 2 art is warmer and darker than the 2023/2025 reveal. Should the site follow the reveal-era graphic purity or the shipped mood? This is a design decision.
