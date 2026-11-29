# 03 — Typography, UI/HUD & Information Design

Marathon (Bungie, 2026). Research compiled 2026-11-29.

**Tags:** [OFFICIAL] = Bungie, Sony/PlayStation, foundry or agency primary source, or files served by marathonthegame.com. [REPORTED] = press or secondary reporting. [OBSERVATION/COMMUNITY] = my own pixel or visual analysis of screenshots, or community or wiki claims.

**Launch status (verified):** Marathon launched on **March 5, 2026** on PS5, Xbox Series X|S and PC [REPORTED: https://www.space.com/entertainment/space-games/bungie-explains-marathons-graphic-retro-futurism-aesthetic-and-the-live-narrative-lessons-it-learned-from-destiny-interview ; https://gamingbolt.com/dont-think-for-a-second-were-gonna-remove-the-sauce-says-marathon-ui-designer-about-its-look]. Season 2 began **June 2, 2026** [REPORTED: https://www.thesixthaxis.com/2026/06/02/marathon-season-2-has-begun-check-out-the-patch-notes/]. The official site currently promotes "Season 2 / New zone: Night Marsh". Its news list shows "Marathon Symbiosis" dated 11.10.2026 and "Dev Deep Dive: Expedition – Phase 1" dated 11.12.2026 [OFFICIAL: https://www.marathonthegame.com/]. The Bungie press room lists a "Marathon Symbiosis press kit" dated 11/10/2026 [OFFICIAL: https://press.bungie.com/Marathon].

---

## Reference screenshots downloaded

All files are in `D:\Projects\experiments\BungieMarathon\assets\official\ui\`.

| File | What it shows | Source URL |
|---|---|---|
| `fiu-lobby-main-menu-season2.png` (1920×1200) | Lobby / main menu, Season 2 | https://original.fontsinuse.com/fontsinuse.com/use-images/N293/293690/293690.png (via https://fontsinuse.com/uses/67879/marathon-2026-video-game-1) |
| `fiu-shell-select-destroyer.png` | Shell Select screen | …/N293/293691/293691.png |
| `fiu-key-art-vertical-logo.jpg` | Key art with vertical wordmark | …/N293/293697/293697.jpeg |
| `fiu-hud-in-raid-outpost.png` | In-run HUD | …/N293/293703/293703.png |
| `fiu-exfiltrated-banner.png` | Successful-exfil screen | …/N293/293704/293704.png |
| `fiu-priority-contract-rewards.png` | Contract rewards screen | …/N293/293705/293705.png |
| `fiu-rewards-pass-season2.png` | Battle pass ("[S2] Rewards Pass") | …/N293/293707/293707.png |
| `fiu-weapon-skin-claim-decrypt.gif` | Claim, then "DECRYPT" animation | …/N293/293708/293708.gif |
| `fiu-faction-cyberacme-oni.gif` | Faction page (CyberAcme / ONI) | …/N293/293709/293709.gif |
| `fiu-codex-runners-guide-perimeter.gif` | Codex intel entry | …/N293/293710/293710.gif |
| `press-s2-vault-loadout-matter-converter.jpg` | Loadout + Vault + tooltip (press) | Bungie press room, Season 2 launch kit (5/27/2026): https://press.bungie.com/Marathon-Season-2-launch-press-kit (file `Vault_Items_MatterCoverter_Popup_EN.jpg`) |
| `press-s2-cradle-stat-tracks-tooltip.jpg` | Cradle stat tracks + tooltip | same kit, `Cradle_LVL50_MAX_STR_Tooltip_EN.jpg` |
| `press-s2-cradle-level50.jpg` | Cradle | same kit, `Cradle_LVL50_EN.jpg` |
| `press-s2-convert-matter-selection.jpg` | Matter Converter selection | same kit, `Convert-Matter_LVL50_Selection_EN.jpg` |
| `press-s2-shell-select-sentinel.jpg` | Shell Select (Sentinel) | same kit, `Cradle-Menu_Sentinel.jpg` |
| `press-serverslam-gameplay-02.jpg` | Gameplay (press, likely no HUD) | https://press.bungie.com/Marathon-Server-Slam-press-kit |
| `press-cryo-gameplay-04-nohud.jpg` | Gameplay, HUD hidden | https://press.bungie.com/Cryo-Archive-press-kit |

**Restore note (2026-11-29):** These files were deleted by another process. I re-downloaded them from the URLs above and checked each with PIL: same dimensions as the first download and 0.0 mean pixel difference. The folder also holds same-content copies at other resolutions from another harvester. They are **not** pixel-identical, so the coordinates in this doc do not apply to them:

| My file | Same-content copy | Copy resolution |
|---|---|---|
| fiu-lobby-main-menu-season2.png | main-menu-shells-vault-fiu.png | 1400×875 |
| fiu-shell-select-destroyer.png | shell-select-destroyer-fiu.png | 1400×875 |
| fiu-hud-in-raid-outpost.png | in-run-hud-marsh-fiu.png | 1400×875 |
| fiu-exfiltrated-banner.png | exfiltrated-perimeter-fiu.png | 1400×875 |
| fiu-priority-contract-rewards.png | priority-contract-rewards-fiu.png | 1400×875 |
| fiu-rewards-pass-season2.png | rewards-pass-vox-nocturna-fiu.png | 1400×875 |
| press-s2-cradle-level50.jpg | cradle-lvl50-stats.jpg | 3840×2160 |
| press-s2-convert-matter-selection.jpg | convert-matter-selection.jpg | 3840×2160 |
| press-s2-shell-select-sentinel.jpg | cradle-menu-sentinel.jpg | 3840×2160 |

The Fonts In Use screenshots were captured by contributor Alex Nguyen at 16:10 (1920×1200). The press images are 1920×1080, downsampled from 4K. All pixel values below come from these files. Film-grain overlays and JPEG compression affect sampled colours, so treat every in-game hex as **±8 per channel**.

---

## 1. Type inventory

| Role | Typeface | Foundry / designer | Weights & widths seen | Licensing / availability | Closest free alternative (tested) | Notes & evidence |
|---|---|---|---|---|---|---|
| **Brand display / decorative / HUD-like headlines** | **KH Interference** | KH Type, the in-house foundry of Kurppa Hosk (Stockholm, part of Eidra). Designed by Thomas Kurppa, Jakob Ekelund and Wille Larsson, 2021–22 [OFFICIAL: https://khtype.com/typeface/kh-interference/] | Light / Regular / Bold. **Uppercase only**, monospaced, built on a 45° grid with rounded outer and straight inner corners. Alternate accents allow very tight leading. ~91 Latin languages, **no Cyrillic** [OFFICIAL: khtype.com; https://www.creativeboom.com/news/kh-type/] | Commercial. Licences for Desktop / Web / App-Game by company size; the product page shows "108€". Trial available [OFFICIAL: https://khtype.com/product/kh-interference/] | **Space Mono** (OFL) in caps has near-identical advance width and rhythm (side-by-side render). **Share Tech Mono** (OFL) is closer in squared, chamfered character but narrower. Display accent: **Doto** (dot-matrix, OFL) for the "receipt / pixel screen" mood. No free font reproduces the 45° rounded-outer / square-inner construction. | Fonts In Use calls it the primary headline/display face, "practically a brand typeface" [OBSERVATION/COMMUNITY: https://fontsinuse.com/uses/67879/marathon-2026-video-game-1]. Served on the official site as `khInterference` (Regular) under CSS token `--font-decorative` (class `.text-detail`) [OFFICIAL: marathonthegame.com CSS `/_next/static/chunks/0gtu6cc4cxdsl.css`]. KH's Marathon engagement began autumn 2021 [OFFICIAL: https://kurppahosk.com/work/bungie], the same window as the face's production (2021–22). A link is plausible but unconfirmed. |
| **Primary heading / UI labels / buttons** | **"Marathon Shapiro" Wide 65** (custom cut of Shapiro) | Shapiro by Oliver Jeschke, OGJ Type (2018; redrawn 2024) [REPORTED: https://fontsinuse.com/typefaces/87826/shapiro]. Marathon customisations per Fonts In Use: serif on capital I, curved leg on R, serif on numeral 1 | One weight on the site: family name `Marathon Shapiro`, style `Wide 65`, CSS weight 600 [OFFICIAL: font file `MarathonShapiro_Wide65…woff2`, token `--font-display`] | Custom, not for sale. Retail Shapiro (Normal + Wide, 7 weights each, plus variable) from OGJ Type: https://ogjtype.com | **Anybody** (OFL, variable) at `wdth 130, wght 600` is the closest match tested (same wide, flat-sided grotesk, near-identical set width). **Unbounded 600** is a heavier, rounder fallback. **Archivo wdth 125** is too light. | `body { font-family: var(--font-display) }` makes it the site's default face [OFFICIAL CSS]. In-game it sets all-caps menu labels (SHELLS / VAULT / ARMORY / FACTIONS), buttons (PREPARE, ACCESS CRADLE, CONTINUE), tabs, item names (OVERRUN AR) and section heads (WEAPON 1, BACKPACK) [OBSERVATION: lobby / vault screenshots]. The R with a curved leg is visible in "ARMORY" and "PREPARE". |
| **Secondary heading (normal width)** | **Shapiro 55 Middle** | OGJ Type | 55 Middle, CSS weight 600 | Commercial (OGJ Type) | **Inter Tight** / **Inter 600** (OFL) | Site token `--font-display-alt` [OFFICIAL CSS, font file `Shapiro_55Middle…woff2`]. Not clearly identified in-game. |
| **Hero / proper-noun headings (in-game only)** | **IvyPresto Headline** (Regular) | The Ivy Foundry. Designer Jan Maack, 2020. Display / Headline / Text optical sizes, 5 weights + italics [REPORTED: https://www.typewolf.com/ivypresto ; https://fonts.adobe.com/fonts/ivypresto-headline] | Headline Regular, all caps, tight tracking | Commercial. Ivy Foundry from ~$35 per optical size; included in Adobe Fonts [REPORTED: Typewolf, Adobe Fonts] | **Instrument Serif** (OFL): same narrow, high-contrast proportions; set with `letter-spacing: -0.01em`. Wider alternative: **Playfair Display 400**. | Used for shell names (DESTROYER, SENTINEL), screen titles (PRIORITY CONTRACT REWARDS, THE CRADLE), the result banner (EXFILTRATED), cosmetic names (VOX NOCTURNA, AQUA CONSTRUCT) and faction agents (ONI) [OBSERVATION: screenshots]. Fonts In Use: "third heading font, used only in-game". IvyPresto does not appear on the website. |
| **Body / data / descriptions / microtype** | **PP Fraktion Mono** | Pangram Pangram. Designer Juri Zaech, 2020 [REPORTED: https://maxibestof.one/typefaces/fraktion-mono ; https://pangrampangram.com/products/fraktion] | Regular (400) and Medium (500) | Commercial. Pangram trials are free for personal, non-commercial use only; web embedding needs a paid licence [REPORTED: https://licenseorg.com/guide/fonts/pangram-pangram]. Verify on https://pangrampangram.com/pages/eula | **Geist Mono** (OFL) is near-identical in advance width, x-height and grotesk shapes in the side-by-side render. Second choice: **Spline Sans Mono**. **JetBrains Mono** works but is more "code". | Site tokens `--font-stylized-mono` (classes `.text-body-secondary` 500, `.text-detail-secondary` 500, `.text-detail-tertiary` 400) [OFFICIAL CSS]. In-game it sets descriptions in sentence case ("Contract payment for services rendered."), counters (140/140, 11,063, ×97), the HUD objective list, keybind legends (Back, Hide Menu) and all bracketed boilerplate [OBSERVATION]. |
| **Locale / system fallback (Latin, UI)** | **TT Interphases Pro** | TypeType. Neo-grotesque for interfaces, ~43 styles incl. mono [REPORTED: https://typetype.org/fonts/tt-interphases-pro/] | Regular 400, Bold 700 on the site | Commercial | **Inter** (OFL) | `--font-tt-interphases-pro` is the fallback inside every display token for ja-JP and ru-RU [OFFICIAL CSS]. |
| **Japanese locale (site)** | **Shorai Sans** | Monotype. Akira Kobayashi, Ryota Doi, Yukihiro Nakamura; a companion to Avenir Next [REPORTED: https://www.creativeboom.com/news/shorai-sans/ ; https://www.monotype.com/fonts/shorai-sans] | n/a | Commercial | **Noto Sans JP** / **Zen Kaku Gothic New** (OFL) | `:root:lang(ja-jp)` replaces all four display tokens with "ShoraiSans" and loosens line-height to 95% [OFFICIAL CSS]. |
| **Russian locale (site)** | **Arial Unicode MS** | Monotype / Microsoft (system font) | n/a | System | **Noto Sans** | `:root:lang(ru-ru)` swaps the display-alt, decorative and stylized-mono tokens to Arial Unicode MS [OFFICIAL CSS]. This implies the Latin brand faces lack Cyrillic. KH Interference's language list confirms no Cyrillic. |
| **Logo / wordmark** | Custom lettering (not a font) — **unconfirmed** | Bungie / PlayStation Studios Creative per KH credits [OFFICIAL: https://kurppahosk.com/work/bungie] | — | Trademark | Do not imitate. Use a plain text title. | [OBSERVATION] The vertical "MARATHON" wordmark in key art is heavy and condensed, with rounded outer corners, rectangular counters and a flat-topped A. That construction resembles KH Interference's but the letters are not KH Interference glyphs. The trailing ring mark after the N is a logo device. |
| **In-world signage / decals / faction marks** | Mostly bespoke pixel / pseudo-script lettering and logos | Bungie environment / graphic artists; faction identities by Kurppa Hosk [OFFICIAL: https://kurppahosk.com/work/bungie ; REPORTED: https://abduzeedo.com/node/89113] | — | — | Generate original glyphs. Doto or Silkscreen for pixel textures. | [OBSERVATION] Lobby walls show chunky pixel "ееп"-like pseudo-letters, large bold stencil numbers ("081", "11"), UESC block lettering and dithered tile patterns. In 2025 Bungie admitted that alpha textures copied artist Antireal's poster lettering and logos [REPORTED: https://www.gameinformer.com/2025/05/16/bungie-confirms-unauthorized-use-of-art-after-artist-claims-her-work-is-present]. She was later credited as a visual design consultant [REPORTED: https://www.pcgamer.com/games/its-a-happy-ending-for-the-artist-whose-work-was-stolen-by-bungie-and-used-in-marathon-shes-credited-in-the-game-as-visual-design-consultant/]. |
| **Codex "terminal" text** | Fraktion Mono (monospace terminal block) | — | Regular | — | Geist Mono | Fonts In Use notes "the scrolling text does not use the modified Shapiro Wide". The Codex shows ticker banners ("CYBERACME 802.11 (NEURO.FILTER)") and a green-on-black terminal [OBSERVATION: `fiu-codex-runners-guide-perimeter.gif`]. |

Two further points:

- The Fonts In Use entry credits Bungie and Kurppa Hosk as designers. The contributor warns the game "uses so many typefaces outside of just the UI" that a separate catalogue may be needed [OBSERVATION/COMMUNITY: https://fontsinuse.com/uses/67879/marathon-2026-video-game-1].
- Verification of the baseline: the four faces in the brief (KH Interference, custom Shapiro Wide 65, IvyPresto, Fraktion Mono) are confirmed. Three corrections and additions:
  - The foundry is **KH Type (Kurppa Hosk)**, not Kimmy Design, Displaay or Pangram.
  - Pangram Pangram is the foundry of **Fraktion Mono** only.
  - The official site adds **TT Interphases Pro**, **Shapiro 55 Middle**, **Shorai Sans** and **Arial Unicode MS** as fallback and locale faces.

### Official site type scale (CSS tokens) [OFFICIAL: marathonthegame.com CSS]

| Token | Mobile | ≥1024px | Line-height / tracking |
|---|---|---|---|
| `--text-super-type` | 3.1875rem (51px) | 8.8125rem (141px) | `--line-height-super: 80%`; `letter-spacing: -0.02em` |
| `--text-super-type-md` | 3rem (48px) | 7.6875rem (123px); 5.625rem at ≥768px | 80%, −0.02em |
| `--text-super-type-sm` | 2.625rem (42px) | 7rem (112px) | 80%, −0.02em |
| `--text-heading-1` | 2.625rem (42px) | 3.5625rem (57px) | `--line-height-heading: 85%` |
| `--text-heading-2` | 2.0625rem (33px) | 2.4375rem (39px) | 85% |
| `--text-heading-3` | 1.5rem (24px) | 1.5rem | 90% |
| `--text-body-highlight` | 0.9375rem | 1.125rem (18px) | 120% |
| `--text-body` / `--text-detail` | 0.9375rem (15px) | 0.9375rem | 120% |
| `--text-detail-sm` | 0.75rem (12px) | 0.75rem | 120% |
| tracking tokens | `--tracking-wide: .025em`, `--tracking-widest: .1em` | | |

Global settings: `font-variant-numeric: slashed-zero` on `body`; `-webkit-font-smoothing: antialiased`; `text-transform: uppercase` utility classes used ~70 times on the homepage. The desktop display-to-body ratio reaches **141/15 ≈ 9.4:1**.

---

## 2. UI designers & intent

- **Elliott Gray** (also spelled "Elliot"), Staff/UI Designer on Marathon, X handle `@elliottgray` [REPORTED: https://gamingbolt.com/dont-think-for-a-second-were-gonna-remove-the-sauce-says-marathon-ui-designer-about-its-look ; https://kotaku.com/marathon-ui-fontslop-menus-bungie-2000675332].
  - On **2 March 2026**, after the Server Slam, he replied to a fan "fixed UI" mockup by LukeCB14. He promised "plenty of work we can and will do" on "inventory management, navigation, density of info". He added that the team would not "remove the SAUCE from the UI", tagged with `#fontsloptakeover`.
  - He added "fontslop merchant" to his X bio [REPORTED: https://www.pcgamer.com/games/fps/marathon-ui-designer-declares-himself-the-fontslop-merchant-and-promises-bungie-will-never-remove-the-sauce-from-the-ui ; https://insider-gaming.com/marathon-ui-wont-have-sauce-removed-fontslop/].
  - No personal portfolio was found. A Destiny 2 portfolio by another designer credits "Visual Design by Elliot Gray" on Deep Stone Crypt node animation, which suggests a Destiny UI background [REPORTED, low confidence: https://pfitzerj.myportfolio.com/destiny-2].
- **Joseph Cross**, former Art Director, coined "Graphic Realism" in a 30 May 2023 X thread [REPORTED: https://www.creativebloq.com/3d/video-game-design/bungies-art-director-explains-marathons-controversial-art-style].
  - He describes one side of the style as "a simplified/deconstructed universal design language, strong graphic design and color statements, and limited materials."
  - Named influences include The Designers Republic, Wipeout, MGS2, Mirror's Edge, Ghost in the Shell, Aeon Flux, Otomo, Koji Morimoto, Chris Cunningham, Alberto Mielgo, product and apparel design, and F1/MotoGP.
  - He left the project before launch [REPORTED: https://www.gamesradar.com/games/fps/comparisons-to-concord-didnt-feel-great-says-ex-marathon-art-director-but-as-much-as-the-haters-try-online-you-cant-take-the-thing-i-care-about-the-most].
- **Brian Vinton**, Senior Art Director, calls the aesthetic "graphic retro futurism". He cites digital dithering from rendering and lattice structures from 3D printing as motifs, and "crisp graphic designs" inherited from Halo/Destiny [REPORTED: https://www.space.com/entertainment/space-games/bungie-explains-marathons-graphic-retro-futurism-aesthetic-and-the-live-narrative-lessons-it-learned-from-destiny-interview].
- **Kurppa Hosk** (Stockholm; creative director Leo Drakenberg) worked with Bungie from autumn 2021 to launch. Their scope covered in-game **faction identities**, world-building "fidelity graphics", worldbuilding iconography, and the 360° campaign, website and merch. The team grew from ~10 to 40+ people [OFFICIAL: https://kurppahosk.com/work/bungie ; REPORTED: https://abduzeedo.com/node/89113].
  - Their site design presents the game "as a world document, with fragmented transmissions and restricted zone data" [REPORTED: abduzeedo]. The live site copy matches this: "TAU CETI IV // SURFACE DATA … Accuracy is not guaranteed. Information is limited." [OFFICIAL: https://www.marathonthegame.com/].
- **Antireal** (artist) is credited in-game as visual design consultant after the 2025 plagiarism case [REPORTED: PC Gamer link above].
- Other UI staff are unnamed publicly. Bungie advertised Marathon UI/UX Director, UI/UX Lead and Technical UI Designer roles [REPORTED: https://80.lv/jobs/marathon-ui-ux-director-bungie ; https://careers.bungie.com/jobs/6259448/marathon-ui-ux-lead].

**Intent, synthesised:** Marathon's UI is meant to be a branded, fictional artefact, not a neutral overlay. Gray describes the type mix as deliberate "sauce". Cross and Vinton describe a graphic-design-led sci-fi "brand". KH treats the website as an in-fiction document. Bungie's own post-Slam goals were functional, not stylistic: "easily navigate, read what's happening mid-fight, manage your equipment effectively, and see your pings without any noise around them" [OFFICIAL via REPORTED: https://www.gamesradar.com/games/fps/bungie-wants-more-feedback-on-marathons-controversial-ui-to-make-sure-players-can-read-whats-happening-mid-fight-which-seems-like-the-bare-minimum-for-an-fps].

---

## 3. HUD anatomy

Source: `fiu-hud-in-raid-outpost.png`, 1920×1200, Season 2 [OBSERVATION]. Positions are given as percentages of the frame.

| Zone | Element | Treatment |
|---|---|---|
| Top-left (x≈4–9%, y≈8–11%) | **Run timer** "23:55" (likely the time remaining in the zone) | Fraktion-style mono numerals inside a **rounded pill outline**, ~1.5px stroke. Outline only, no fill. |
| Top-centre (x≈35–65%, y≈11%) | **Compass tape** | Cardinal and intercardinal letters (N, NE, E, SE) spaced by dot ticks. The current heading is boxed in **square brackets**, e.g. "[ E 073 ]" (bearing in 3-digit degrees with leading zero). The **current region name** "NORTH RELAY" sits below in acid green/lime, mono caps, wide set. |
| Top-right (x≈70–96%, y≈9–20%) | **Contract / objective tracker** | Translucent grey panel, apparently skewed or perspective-tilted a few degrees. Rows: count "0/1", then the objective in mono sentence case ("Scan Fungal Bioprinter in Overflow"). A locked follow-up row has a padlock icon and dimmed text. A faction glyph and a cyan **"A1"** crew tag sit at the left edge. A chevron and a boxed [H] keybind expand it. |
| Far top-right | "90 FPS" counter | Not part of Marathon's HUD (system overlay); ignore. |
| Centre | **Reticle** | Minimal: four short tick marks around an open centre. A **progress bar** under the crosshair (lime-to-yellow fill on a dark track, ~100×6px) shows interaction or looting, with a small cyan icon. |
| Right edge (x≈95%, y≈58%) | **Off-screen waypoint** | Cyan map-pin glyph plus a chevron pointing to the off-screen direction. |
| Bottom-left (x≈4–25%, y≈86–92%) | **Shield + health + identity** | Top row: **shield segments**. The filled segment is a light grey solid block; empty or depleted capacity is a **diagonal-hatched** box. Below: a full-width **health bar**, solid light grey with a thin bevel. Then the crew tag "A1" (cyan fill, dark text) and the player name in Shapiro caps, plus a muted-mic glyph. Thin hairline rules frame the module. Small "+" registration marks sit at the outer corners. |
| Bottom-left-centre | **Consumable slot** | Photo-real item thumbnail (patch kit), count "6", boxed keybind [4] beneath. |
| Bottom-centre (x≈44–56%) | **Ability slots** | Three tiles. Tactical [F] is active (light fill, dark icon). The primary ability [Q] shows charge "226" with a bracketed icon and a light fill bar at the bottom, read as a charge or energy meter. The third slot is empty and diagonally hatched. Keybinds sit in small square outlined boxes below. |
| Bottom-right (x≈75–96%) | **Weapon module** | Slot index "1", weapon-mod or chip thumbnail, magazine ammo "100", reserve "4 ×" plus a magazine glyph, a white silhouette of the equipped gun, and a 2×2 grid icon (inventory). Grenade keybind [G]. A long hairline under the whole module carries a small bright tick, likely the slot or reload indicator. |

Elements reported but not visible in this frame:

- **Overhead map.** A full-screen map, not a minimap. No minimap is visible in the HUD screenshot. Patch 1.0.5 references "activity icons pinged from the overhead map" [OFFICIAL via REPORTED: https://frvr.com/blog/news/marathon-1-0-5-patch-notes/].
- **Damage feedback.** 1.0.5 fixed suppressors that "scramble the health display" and showed "2D damage indicators on victims". This implies directional and hit indicators exist. **Floating damage numbers are not confirmed.** [REPORTED: same]
- **Screen states.** A hacked-status screen effect has a "glitch crawl" (toned down in 1.0.5). Shield-break screen effects exist (fixed in 1.0.6) [REPORTED: same; https://kotaku.com/marathons-first-big-update-patch-notes-perfect-ammo-uesc-objective-marker-bungie-2000677916]. The exfil countdown is a 10-second timer [REPORTED: https://frvr.com/blog/news/marathon-1-0-6-1-patch-notes/]. A revive prompt had its legibility improved in 1.0.5.
- **Pings.** Echo Pulse pings were changed to distinguish enemy Runners from UESC [REPORTED: Destructoid via search]. The radial (wheel) menu got accuracy fixes in 1.0.6.1 [REPORTED: https://www.vice.com/en/article/marathon-makes-more-changes-to-ease-the-learning-curve/]. A crew feed posts notices [REPORTED: FRVR 1.0.5].
- **Enemy markers.** In press shots, UESC enemies carry glowing **magenta-red laser and eye lights** (diegetic). No overlay markers are shown there [OBSERVATION: `press-cryo-gameplay-04-nohud.jpg`].
- **Downed enemies** leave thick blue trails used for tracking [REPORTED: https://frvr.com/blog/marathons-ui-isnt-fontslop-and-its-not-perfect-but-its-so-much-more-engaging-than-90-of-aaa-guff-these-days].

HUD summary for the site: sparse **corner modules** (four corners plus top-centre tape) built from **hairline outlines**, **hatched empty states**, **boxed keybinds**, **bracketed readouts**, mono numerals, and **acid-green for location**, **cyan for crew/waypoint**. HUD opacity is user-adjustable [OFFICIAL: https://www.playstation.com/en-us/support/games/marathon-support/].

---

## 4. Menu anatomy

All observations below come from the listed screenshots unless another tag is given.

### Persistent chrome on every menu screen

- **Top bar (y≈60–115px at 1200h):**
  - Rank pill: light grey rounded pill with a logo glyph and level "10" / "50".
  - Copper pill with a crosshair glyph and roman "III" (likely ranked tier).
  - Three currency counters, each a coloured glyph plus mono number: purple square glyph, mint "stack" glyph (e.g. 140/140), blue hex glyph (11,063 credits).
  - Top right: tab pills (SHELL SELECT / VAULT / ARMORY) flanked by bumper glyphs [L1]/[R1] or [Q]/[E].
- **Bottom bar (y≈1080–1140):**
  - Left: keybind legend in mono sentence case with boxed key glyphs, e.g. "[S] Shells · [V] Vault · [M] Crew Contracts · [↵] Text Chat" or "[Esc] Back · [C] Hide Menu".
  - Right: circular crew-slot avatars (+), friends count, chat, mail, settings and help icon buttons.
  - A **lime "!" notification block** at the far right [OBSERVATION: rewards-pass screenshot].
- Background: near-black #101010–#18181E with a faint film grain.

### Screens

- **Lobby / main menu (Season 2):**
  - Left-aligned vertical nav at x≈84px. Primary items are Shapiro caps at ~20px cap height: SHELLS / VAULT / ARMORY / FACTIONS. Secondary items are ~13px caps: CODEX / CUSTOMIZE / REWARDS PASS / STORE.
  - Inline status chips sit beside items: "[icon] 1.3K" beside VAULT, a red "NO CONTRACT" chip under FACTIONS, "✓ 24/548" beside CODEX.
  - The 3D runner stands centre-stage in a diegetic hangar.
  - Player nameplate pill at top-centre.
  - Big **lime PREPARE button** bottom-centre (~470×70px, dark Shapiro caps plus a console-tray glyph).
  - Bottom-left black **season badge**: "MARATHON / SEASON 2" over "242163:GOLRETAIL" in mono, with a ↗ arrow.
- **Shell Select:**
  - Left: 2-column grid of square portraits (~148px), with a ✓ on the selected portrait. One empty slot is shown as a diagonal line.
  - Centre-right: full-bleed glitch-composited render with a crosshair-grid overlay, scanline bands and dither blocks.
  - Right panel (dark, ~410px wide): shell name in **IvyPresto caps** (DESTROYER, SENTINEL), role in mono caps grey ("COMBAT SPECIALIST", "DEFENSIVE STRATEGIST"), then 4 ability rows of line icon plus mono caps name.
  - Two stacked full-width buttons: "ABILITIES GUIDE" (dark grey fill, white text) and "ACCESS CRADLE" (white fill, dark text, the focused/primary state), then a text link "Customize Profile ↗".
- **Vault / Loadout:**
  - Three columns: loadout (WEAPON 1, WEAPON 2 with "+" mod-slot crosses; EQUIPMENT, SHIELD, CORES, IMPLANTS), backpack "0/40" grid (~72px cells), and vault "ALL 80/256" grid (4 columns of ~152px tiles).
  - A vertical icon filter rail sits between columns.
  - Headers: "LOADOUT VALUE [credit] 5.9K" and "VAULT VALUE 30.2K", each with an (i).
  - Tiles: a **rarity-coloured square badge** at top-left containing a slot-type icon, the item render, and "×240"-style counts at bottom-right.
  - Matter Converter: a tooltip panel with a Shapiro title and Fraktion body. The body carries in-fiction humour ("CyberAcme apologizes for the inconvenience").
  - Selection footer: "19 ITEMS SELECTED · 7K · [lime block] 24K XP | 7".
- **The Cradle (Season 2 upgrade screen):**
  - IvyPresto title. Mono description paragraph. Level box "LEVEL 50 / 5482/11K XP" with hatched progress and a lime energy counter.
  - Six horizontal stat tracks (STRENGTH, RECHARGE, DEXTERITY, ENDURANCE, SUPPORT, RESISTANCE). Each has its own colour, woven "worm" line art, segmented pip bars and perk nodes.
  - The focused node gets **white corner brackets**. Tooltip: Shapiro title "LEECH", mono body, "✓ Perk Unlocked" in teal.
- **Factions (e.g. CyberAcme):**
  - Top tab row of six factions: CYBERACME, NUCALORIC, TRAXUS, MIDA, ARACHNE, SEKIGUCHI.
  - Left: faction-coloured "RANK 5 / 277/700 REP" card, then vertical sub-nav AGENT / CONTRACTS / UPGRADES, then a "RANK 6 REWARDS" card.
  - Centre: full-bleed faction-coloured render (CyberAcme: saturated blue #0000E8 field with green).
  - Right: agent panel with an IvyPresto name "ONI", "Faction: CyberAcme", a mono paragraph with the faction name highlighted in faction green, and a "REPUTATION GAIN" bulleted list [OBSERVATION: `fiu-faction-cyberacme-oni.gif`].
  - Six competing factions is official [OFFICIAL: https://www.marathonthegame.com/].
- **Contract rewards:** IvyPresto 2-line title. Mono subtitle. The rewarded item name sits in Shapiro rarity colour (OVERRUN AR in Enhanced green) with a type chip. A reward grid has the selected tile **outlined 2px in rarity colour**. A vertical rotated repeating label strip "OVERRUN AR × OVERRUN AR ×…" runs between the panel and the 3D viewport. The viewport has small square corner marks and tiny mono metadata in its corners.
- **Rewards pass:** Left numbered page rail 1–7 (the selected page has a light fill). 2×3 pairs of free/premium tiles. "PREMIUM" tags are electric violet #3800E0 with a padlock. Costs show as mint stack glyph plus number. A ✓ marks claimed tiles. Bottom: "UNLOCK PREMIUM" banner (IvyPresto in violet) with a "02/37 CLAIMED" progress pill.
- **Codex:** Runner's-guide entries rendered as a **terminal document**:
  - A header line "rnnrqterm.cdx.access", a version string "v.1.001.03.tciv", and rows of "=" rules.
  - Key/value lines (ZONE / LOCATION / FUNCTION / ENVIRON) and bulleted regions.
  - Scrolling ticker bands top and bottom ("CYBERACME 802.11 (NEURO.FILTER)").
  - A green isometric voxel map [OBSERVATION: `fiu-codex-runners-guide-perimeter.gif`].
- **Exfil result:** A full-width **lime band** across the screen centre. "EXFILTRATED" in IvyPresto (~48px cap height) is flanked by thin crosshair "+" marks. A hairline rule separates the subtitle "PERIMETER BEGINNER | RUN" in Shapiro caps. Small square corner nodes mark the band.
  - Surrounding boilerplate: "SHELL [RETAINED]" at all four screen corners on crosshair registration lines, "SYS SCAN [YES]...", "CORE REVIEW [START] CORE 1 . . . . . . .OK... CORE 3 …", "SOURCE ID N9.37726153.B2.8T7 GROUP UB3872-0002", and "COL-NET" emblems.
  - Fiction: the shell (body) is retained; Runners are copied consciousnesses [REPORTED: Space.com].
- **Weapon-skin claim / decrypt:** After CLAIM, a full-screen **"DECRYPT"** sequence plays. Blue (#4098E8) block glyph chains assemble, "CHECK OK" lines appear, and "DECRYPT" is set **vertically (rotated 90°)** at the right in Shapiro caps [OBSERVATION: `fiu-weapon-skin-claim-decrypt.gif`].
- **Not captured:** zone select, death screen and post-run report. Press confirms a **Zone Select** screen with zone descriptions [REPORTED: Kotaku patch article]. A "redacted" entry appeared on it before Cryo Archive launched [REPORTED: https://game8.co/articles/latest/marathon-cryo-archive-map-teased-as-redacted-on-selection-screen]. A **Run Report** with Runner level-up rewards exists, and the post-run spectator camera lasts up to 120s [REPORTED: FRVR 1.0.5]. The Ready Up / Prepare screen shows crewmates' loadouts and errors [REPORTED: FRVR 1.0.6.1 ; mp1st 1.1.0.2].

### Grid, alignment and density [OBSERVATION]

- A hard **left margin ≈84px at 1920w (4.4%)**. The top bar is inset ~16px.
- Panels sit on a dark plane and abut with 4–8px gutters.
- Asymmetric layouts: roughly a 1:2 split of list or details against the 3D viewport.
- The density is high but the hierarchy is consistent: Serif title, then Shapiro label, then Fraktion data.
- Measured cap heights on 1200px-tall frames:
  - microtype ≈7–10px
  - secondary nav and mono data ≈13px
  - primary nav ≈20px
  - result subtitle ≈20–22px
  - serif screen title ≈35px
  - result banner ≈48px
- That is ~5 steps at a ratio of ≈1.5–1.6.

---

## 5. Typographic behaviours

- **Three-voice system**, applied consistently [OBSERVATION]:
  - (a) high-contrast **serif caps** for names and titles, the "editorial / fashion" voice;
  - (b) **wide grotesk caps** for actions and labels, the "industrial" voice;
  - (c) **mono** for data, description and boilerplate, the "machine" voice.
  - KH Interference is mostly the **marketing/brand** voice.
  - The "fontslop" complaint counts this mix as ~20 combinations of weight, size, spacing and case on one page [REPORTED: Kelski via https://www.pcgamer.com/games/fps/an-absolute-eyesore-marathons-biggest-issue-seems-to-be-its-poor-ui-design-thats-confusing-players-i-have-no-idea-where-im-at-what-im-looking-at].
- **Case:** All caps for every serif and Shapiro string. Mono switches between caps (labels, ability names, "COMBAT SPECIALIST") and **sentence case** (descriptions, keybind legends, objectives).
- **Scale contrast:** In-game ≈1:7 from microtype to banner. Web super-type ≈9.4:1 against body. Tight display leading (80–85%) with **negative tracking (−0.02em)** on big type; mono is naturally wide-set.
- **Rotation / verticality:** Vertical repeating item-name strip (contract rewards), vertical "DECRYPT", and the vertical wordmark in key art with vertical microtext running beside it ("MARATHON / TAU CETI IV" plus a tagline in quotes) [OBSERVATION].
- **Cropping / bleed:** Ghosted repeated text used as tile texture behind items (faint "VOIDED/…" style wordplay patterns on certain vault tiles; exact words unclear). Full-bleed renders cropped by panels. Glitch bands slice the shell renders [OBSERVATION].
- **Boilerplate grammar** (use this, with original strings):
  - square-bracket status flags `[RETAINED]`, `[YES]`, `[START]`, `[S2]`
  - dot leaders with ellipsis status `CORE 1 . . . . . .OK...`
  - double-slash breadcrumbs `TAU CETI IV // SURFACE DATA` [OFFICIAL site] and single-slash `MARATHON / SEASON 2`
  - colon-joined serials `242163:GOLRETAIL`
  - dotted IDs `N9.37726153.B2.8T7`
  - hyphenated group codes `UB3872-0002`
  - file/protocol strings `rnnrqterm.cdx.access`, `v.1.001.03.tciv`, `802.11 (NEURO.FILTER)`
  - pipe separators `PERIMETER BEGINNER | RUN`
  - fractions everywhere (`0/1`, `24/548`, `80/256`, `02/37 CLAIMED`)
  - multiplication-sign counts (`×97`, `4 ×`)
  - K-abbreviated values (`1.3K`, `30.2K`, `24K XP`)
  - 3-digit zero-padded bearings (`E 073`)
  - roman tiers (`III`)
- **Numerals:** Slashed zero site-wide (`font-variant-numeric: slashed-zero`) [OFFICIAL CSS]. In-game mono numerals are tabular by nature. Leading zeros appear on pages and ranks ("03", "02/37").
- **Mixed scripts:** Japanese locale support on the web (Shorai Sans) [OFFICIAL CSS]. In-world, pseudo-script pixel glyphs appear on walls. **Katakana or kanji in the UI was not confirmed** in any captured screen; see Open questions. One shell portrait has "SN-C / MOD / 01 Set / ID-P" overlay labels [OBSERVATION: Sentinel screen].
- **Glitch & signal motifs:** Dither blocks, scanline stripes, chromatic offsets and VHS-style horizontal tearing on shell renders. The KH Interference face itself references receipts and low-res screens [OFFICIAL: khtype.com].

---

## 6. Iconography & symbols [OBSERVATION unless tagged]

- **Style:** 1.5–2px **monoline outline** icons on a square pixel grid, with angular, technical, often bracketed forms: ability glyphs, slot-type icons (pencil = weapon, shield-crest = shield, figure = implant, tray-down = equipment), currency glyphs. Some icons are pixel-built (the mint "stacked bars" currency, the CyberAcme "G"-like faction mark).
- **Registration / CAD marks:** "+" crosses at panel corners (HUD and menus); small filled squares at viewport and banner corners; crosshair grids over renders; **L-shaped corner brackets** as the focus indicator; thin hairline rules with end ticks.
- **Hatching:** 45° diagonal hatch means empty, depleted, locked or unavailable (shield segments, empty ability slot, XP bar remainder).
- **Keybind glyphs:** A single character in a small square outline ([F], [Q], [4], [G], [Esc]); console builds use platform glyphs (○, △, R2, L1/R1) [OBSERVATION: press shots].
- **Status marks:** ✓ (claimed or selected), padlock (locked or premium), ↗ (external or detail link), ⓘ (info), "!" in a lime block (notification), "×" between repeated words.
- **Barcode / QR-like:** A round barcode emblem (yellow on black vertical bars) as a pass reward. Barcode strips in key-art margins. Dense pixel "data" textures on gear decals.
- **Faction marks:** Bold geometric pixel logos per faction. KH designed the faction identities [OFFICIAL: kurppahosk.com].
- Player reception: icons are **too similar to read at a glance**: implants, shields, consumables and mods are hard to tell apart [REPORTED: https://www.gamesradar.com/games/fps/marathons-ui-is-a-headache-that-i-fear-will-send-me-right-back-to-arc-raiders-tedious-even-for-bungie-grandmaster-of-ridiculous-destiny-currencies ; https://comicbook.com/gaming/feature/marathon-has-the-gameplay-but-the-ui-needs-serious-work].

---

## 7. Color coding in UI

### Official web tokens [OFFICIAL: marathonthegame.com CSS]

| Token | Hex |
|---|---|
| `--background` | `#000000` |
| `--surface` | `#1C1C1C` |
| `--foreground` | `#FFFFFF` |
| `--foreground-muted` | `#717171` |
| `--primary` (acid lime) | `#C0FE04` |
| `--error` (also becomes primary on the error page) | `#F24723` |

Other site values: dashed and solid borders; `#555` appears once.

### Rarity tiers

The names and colour words are official: "standard (grey), enhanced (green), deluxe (blue), superior (purple), and prestige (gold)" [OFFICIAL: https://www.playstation.com/en-ca/games/marathon/runners-guide-marathon-tau-ceti-iv/]. Hex values are **sampled** from rarity badges in `press-s2-vault-loadout-matter-converter.jpg` (median of saturated pixels) [OBSERVATION, ±8]:

| Tier | Sampled hex | Note |
|---|---|---|
| Standard | neutral grey (~`#8A8A90` badge; tile bg `#7E7E84`) | low confidence |
| Enhanced | `#0ADA7C` | also seen as `#00DC78` text and outline on the rewards screen |
| Deluxe | `#409AE6` | also `#40A8F8` on the rewards pass |
| Superior | `#AC2DDE` | also `#B028E8` |
| Prestige | `#D8C924` | |
| Contraband | community-reported **red**, above Prestige | [OBSERVATION/COMMUNITY: https://shatteredvault.com/marathon/items/ ; https://www.marathonwiki.com/Rarities]. No hex captured. |

Rarity appears as: a square badge at tile top-left, a 2px outline on the selected tile, the item-name text colour, and a tinted tile background for higher tiers.

### In-game semantic colours [OBSERVATION, ±8]

- Primary CTA / lime: rendered `#A8E000`–`#B0E800` (≈`#ACE400`). This is the in-game counterpart of the web `#C0FE04`.
- Menu background `#101010`–`#18181E`; deep panel `#06060C`.
- Selected tab `#D2D2D8` fill with dark text; inactive tab `#24242A`.
- Warning chip "NO CONTRACT" `#C00018`.
- Battle-pass Premium violet `#3800E0`.
- Crew tag / waypoint cyan `#50E0F8`.
- Location label lime-green.
- Currency glyphs: purple `#C070E8`, mint `#80E8B0`, blue `#4098E8`.
- Rank/tier copper pill `#987058`.
- Teal confirmation / progress `#00EABA`.
- Decrypt-sequence blue `#4098E8`.

### Cradle stat colours (Season 2) [OBSERVATION]

| Stat | Hex |
|---|---|
| Strength | `#D83C1E` |
| Recharge | `#4E6072` |
| Dexterity | `#8A6624` |
| Endurance | `#544884` |
| Support | `#36665A` |
| Resistance | `#3C4E8A` |

### Faction colours (sample) [OBSERVATION]

CyberAcme: green `#00C830` + electric blue `#0000E8`. Faction pages switch the whole screen to the faction palette.

### Accessibility

"Colour mode" changes colour modes for UI screens, plus HUD opacity and UI subtitles [OFFICIAL: https://www.playstation.com/en-us/support/games/marathon-support/]. No colourblind-specific preset names were found.

---

## 8. Critique & changes

### Timeline

- **Closed Alpha (Apr 2025) → delay (Jun 2025):**
  - The art-plagiarism case (Antireal) involved alpha decals, logos and lettering. Bungie admitted it, blamed a former artist's texture library, and promised a review [REPORTED: https://www.gameinformer.com/2025/05/16/bungie-confirms-unauthorized-use-of-art-after-artist-claims-her-work-is-present]. It was resolved by Dec 2025 [REPORTED: https://www.pushsquare.com/news/2025/12/marathons-stolen-art-debacle-has-finally-been-resolved].
  - Closed Playtest 3 leaks (Sep 2025) showed a restyled Factions screen [REPORTED, leak: https://www.timesofgames.com/news/new-marathon-leaks-playtest-3/].
- **Server Slam (late Feb – 2 Mar 2026):** the "fontslop" backlash.
  - Kelski (27 Feb): "first ever fontslop game"; asked Bungie to "pull back on the whole 'abstract' thing" [REPORTED: PC Gamer link above].
  - Ninja: "I have no idea where I'm at, what I'm looking at" [REPORTED: same].
  - GamesRadar's Austin Wood: art style incredible, "visual language is abysmal"; loot look-alikes, tiny stacks [REPORTED].
  - ComicBook: loot blends into environments; icons similar; repeated hovering needed [REPORTED].
  - Kotaku: identical-looking green shields with different stats; inconsistent contract/upgrade notifications [REPORTED].
  - Bungie listed UI feedback as a priority in three roundups and promised post-launch iteration [REPORTED: Kotaku; GamesRadar].
- **Defenders:** FRVR's Lewis White argued it is "slightly abstract" but takes "a little bit of clunk for a whole lot of style" [REPORTED: FRVR]. YouTuber LateNightGaming also defended it [REPORTED: Kotaku].

### Shipped UI changes found

All are [REPORTED] summaries of Bungie patch notes. The official pages at bungie.net are JS-rendered and could not be fetched directly.

- **1.0.5 (17 Mar 2026)** [https://frvr.com/blog/news/marathon-1-0-5-patch-notes/]:
  - Clearer contract and activity waypoint icons; some waypoints fade while aiming down sights.
  - Revive-prompt legibility improved.
  - Hacked-status effect toned down.
  - Codex "NEW" tags; fixed flickering inspect text.
  - Armory tooltips show purchase cost.
  - Loadout overflow banner; Missing Equipment warning is now specific.
  - Vault filter tabs for keys and backpacks; larger stacks.
  - Drag-and-drop mod removal.
  - Store rarity-label fixes.
- **1.0.6.1 (21 Apr 2026)** [https://frvr.com/blog/news/marathon-1-0-6-1-patch-notes/ ; https://www.vice.com/en/article/marathon-makes-more-changes-to-ease-the-learning-curve/]:
  - Radial-menu selection accuracy.
  - Crewmate weapon styles shown on the prepare screen.
  - Barter cost shown on weapon tiles.
  - Larger overflow.
  - Tutorial exfil-countdown fix.
- **1.1.0 / Season 2 (2 Jun 2026):** Streamer Mode hides names. The Cradle and Matter Converter screens were added [REPORTED: search summary of https://www.bungie.net/7/en/News/Article/marathon_update_1_1_0 ; OFFICIAL press kit images].
- **1.1.0.2 (16 Jun):** Ready Up errors name the crewmate responsible [REPORTED].

### Assessment [OBSERVATION]

The core style shipped unchanged. Bungie has fixed legibility and flow incrementally. The structural complaints (icon differentiation, item comparison) have no confirmed dedicated fix in the sources found.

Context: GamesRadar related headlines (autumn 2026) say Bungie admitted Marathon "did not reach as many players as we had hoped" and ended the seasonal schedule [REPORTED, headline only, unverified: GamesRadar sidebar on the pages above].

---

## 9. Implications for the site (CSS-ready guidance)

**Licensing first.** None of the brand faces are free; some are custom. Ship the OFL stand-ins and keep the token names so licensed fonts can be swapped in. Do not self-host the fonts served by marathonthegame.com; I used them only for local comparison renders.

```css
/* Fonts (Google Fonts, all OFL) */
@import url('https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,400..800&family=Instrument+Serif&family=Geist+Mono:wght@400;500&family=Space+Mono:wght@400;700&family=Share+Tech+Mono&family=Doto:wght@400..900&display=swap');

:root {
  /* voices: map 1:1 to the game's three-voice system + brand mono */
  --font-display:   "Anybody", "Archivo", system-ui, sans-serif;  /* ≈ Marathon Shapiro Wide 65 */
  --font-display-wdth: 130;  --font-display-wght: 600;
  --font-serif:     "Instrument Serif", "Playfair Display", serif; /* ≈ IvyPresto Headline */
  --font-mono:      "Geist Mono", "Spline Sans Mono", ui-monospace, monospace; /* ≈ PP Fraktion Mono */
  --font-decorative:"Space Mono", "Share Tech Mono", monospace;     /* ≈ KH Interference (UPPERCASE ONLY) */
  --font-pixel:     "Doto", monospace;                              /* signage / receipt texture */

  /* colour — official web tokens + sampled in-game semantics */
  --bg: #000; --bg-ui: #121214; --surface: #1C1C1C; --panel: #06060C;
  --fg: #FFF; --fg-muted: #717171; --fg-dim: #9A9AA0;
  --primary: #C0FE04;          /* web lime; in-game render ≈ #ACE400 */
  --error: #F24723; --alert: #C00018;
  --crew: #50E0F8; --confirm: #00EABA; --premium: #3800E0;
  --tab-on: #D2D2D8; --tab-off: #24242A;
  --r-standard:#8A8A90; --r-enhanced:#0ADA7C; --r-deluxe:#409AE6;
  --r-superior:#AC2DDE; --r-prestige:#D8C924; --r-contraband:#E0283C; /* contraband hex = placeholder */

  /* type scale (official site tokens, desktop) */
  --t-super: clamp(3.1875rem, 9vw, 8.8125rem);
  --t-h1: clamp(2.625rem, 4vw, 3.5625rem);
  --t-h2: clamp(2.0625rem, 3vw, 2.4375rem);
  --t-h3: 1.5rem;  --t-body: .9375rem; --t-body-hi: 1.125rem; --t-detail-sm: .75rem;
  --lh-super: .80; --lh-head: .85; --lh-h3: .90; --lh-body: 1.2;
  --track-tight: -.02em; --track-wide: .025em; --track-widest: .1em;

  --hair: 1px solid rgb(255 255 255 / .22);
  --ease: cubic-bezier(.4,0,.2,1); --dur: .15s;
  --gutter: 4.4vw;   /* game's ≈84px @1920 left margin */
}
body { background: var(--bg); color: var(--fg); font-family: var(--font-mono);
       font-variant-numeric: slashed-zero tabular-nums; -webkit-font-smoothing: antialiased; }

.title-serif  { font: 400 var(--t-h1)/var(--lh-head) var(--font-serif); text-transform: uppercase; letter-spacing: -.01em; }
.label        { font-family: var(--font-display); font-variation-settings: "wdth" 130; font-weight: 600;
                text-transform: uppercase; letter-spacing: .01em; }
.super        { font: 600 var(--t-super)/var(--lh-super) var(--font-display); letter-spacing: var(--track-tight); text-transform: uppercase; }
.data         { font: 400 var(--t-body)/var(--lh-body) var(--font-mono); }            /* sentence case */
.data-caps    { font: 500 var(--t-detail-sm)/1.2 var(--font-mono); text-transform: uppercase; letter-spacing: var(--track-wide); }
.micro        { font: 400 .625rem/1.2 var(--font-mono); text-transform: uppercase; letter-spacing: var(--track-widest); color: var(--fg-muted); }
.brand-mono   { font-family: var(--font-decorative); text-transform: uppercase; } /* never lowercase: KH is caps-only */

/* components */
.btn-primary  { background: var(--primary); color: #0A0A0A; border: 0; border-radius: 2px; padding: .9em 2.2em; }
.btn-focus    { background: #F2F2F2; color: #0A0A0A; }                 /* white = focused/primary in menus */
.btn-secondary{ background: #3A3A40; color: var(--fg); }
.tab[aria-selected="true"] { background: var(--tab-on); color: #111; }
.tab          { background: var(--tab-off); color: #A0A0A8; padding: .35em .8em; border-radius: 2px; }
.kbd          { font: 500 .7rem/1 var(--font-mono); border: 1px solid currentColor; padding: .15em .35em; border-radius: 2px; }
.chip-rarity  { inline-size: 1.25rem; block-size: 1.25rem; background: var(--rarity); }
.tile[aria-selected="true"] { outline: 2px solid var(--rarity); outline-offset: -2px; }
.hatched      { background: repeating-linear-gradient(45deg, transparent 0 6px, rgb(255 255 255 / .28) 6px 7px); }
.pill-outline { border: 1.5px solid currentColor; border-radius: 999px; padding: .2em .7em; }
/* focus = L-shaped corner brackets */
.focus-brackets { --c: #fff; --l: 10px; --w: 2px;
  background:
    linear-gradient(var(--c) 0 0) top left/var(--l) var(--w), linear-gradient(var(--c) 0 0) top left/var(--w) var(--l),
    linear-gradient(var(--c) 0 0) top right/var(--l) var(--w), linear-gradient(var(--c) 0 0) top right/var(--w) var(--l),
    linear-gradient(var(--c) 0 0) bottom left/var(--l) var(--w), linear-gradient(var(--c) 0 0) bottom left/var(--w) var(--l),
    linear-gradient(var(--c) 0 0) bottom right/var(--l) var(--w), linear-gradient(var(--c) 0 0) bottom right/var(--w) var(--l);
  background-repeat: no-repeat; }
.reg-plus::before { content: "+"; position: absolute; inset: -0.6em auto auto -0.6em; font: 300 1rem/1 var(--font-mono); color: var(--fg-muted); }
.vertical     { writing-mode: vertical-rl; text-orientation: mixed; } /* rotated strips like "OVERRUN AR × …" */

/* motion (from official site keyframes) */
@keyframes nav-reveal { from { clip-path: inset(0 100% 0 0) } to { clip-path: inset(0) } }
@keyframes cta-blink  { 0%{opacity:0} 25%{opacity:1} 50%{opacity:0} 75%,100%{opacity:1} }
@keyframes marquee    { to { transform: translateX(-50%) } }   /* codex-style ticker bands */
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```

### Rules of use

1. **Three voices only**: Serif caps = proper names and screen titles; wide grotesk caps = actions, nav and section labels; mono = everything readable (lore body text in sentence case, 15–18px, `line-height: 1.5` for long reads, wider than the game's 1.2).
2. The brand mono (KH stand-in) is for short display strings and boilerplate only, never body text, always caps.
3. Keep a **≥5-step scale at a ~1.5–1.6 ratio** (micro 10 / data 13–15 / label 20 / title 35–57 / super 90–141px).
4. Use original **boilerplate strings** with the game's grammar: `[STATUS]` flags, `//` breadcrumbs, dot leaders, serial IDs, `NN/NN` counters, `×N`. Never copy in-game strings verbatim beyond names.
5. **Lime is scarce**: one primary CTA per view plus result banners. Rarity colours are reserved for item and tier metadata. Faction pages may take over the palette with the faction's own pair.
6. Use hairline (1px) frames, `+` registration marks, corner squares and 45° hatching for empty or locked states. Avoid rounded cards; use a 2px radius at most, except pills.
7. Fix the game's critiques: give every item and icon a **text label**, keep icons visually distinct, and keep contrast ≥4.5:1. `#717171` on `#000` is ~4.7:1, the minimum, so avoid it below 14px.
8. Glitch and dither effects stay decorative (CSS `mask`/`background`, never on text) and must honour `prefers-reduced-motion`.
9. Do not reproduce the Marathon wordmark or faction logos as live type. Use plain-text titles or official assets under fan-content terms.

---

## 10. Open questions

1. **Logo:** Is the MARATHON wordmark custom lettering (likely), and is it derived from KH Interference's grid? No source states its origin.
2. **KH Interference × Marathon:** Was the face commissioned for Marathon? Production years (2021–22) overlap KH's engagement start (autumn 2021). Not confirmed.
3. **HUD typeface:** Do HUD numerals (timer, ammo, bearing) use Fraktion Mono or a custom HUD mono? The low-res capture is inconclusive.
4. **Contraband colour** and the exact rarity hexes from game files. My values are sampled from compressed press images.
5. **Death / Run Report / Zone Select / Overhead Map** layouts were not captured. Future screenshots are needed. Are floating damage numbers present? Only "2D damage indicators" are documented.
6. **Japanese / katakana in the game UI:** the website supports ja-JP, but no in-game Japanese UI or katakana signage was verified. Is the in-world pseudo-script real Japanese or invented?
7. **Exact Shapiro customisations:** Fonts In Use lists the serifed I and 1 and the curved R. Others may exist. Compare against retail Shapiro Wide 65.
8. Which Fraktion Mono weights does the game use beyond the Regular and Medium on the site?
9. Have post-Season-2 patches (1.1.5 on 21 Jul; the Symbiosis update in Nov 2026) changed the inventory or tooltip UX? Bungie.net patch pages could not be read (JS-rendered). Check https://www.bungie.net/7/en/News/Article/marathon_update_1_1_5 in a browser.
10. Colour Mode options: what presets exist, and do they remap rarity colours?
11. Did the lobby copy "242163:GOLRETAIL" encode build or retail-channel info, or is it pure flavour?
