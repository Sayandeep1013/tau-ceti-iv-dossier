# 01: Official asset library and palettes

Researched 2026-11-29. The game has launched: Marathon came out on **5 March 2026** for Steam, PS5 and Xbox Series X|S at $39.99 (Bungie press release and bungie.net). Season 2 "Nightfall" started 2 June 2026, a mid-Season 2 "Vault Breaker" update followed in July, and the "Symbiosis" press kit is dated 10 Nov 2026 (its files are tagged S3). The Bishop shell cinematic went up on 24 Nov 2026.

- Library: `assets/official/` holds **90 images, about 110 MB**.
- `manifest.json` has one entry per image: file, category, depicts, source_url, page_url, width, height, credit, notes, an 8-colour `palette` and a `hue_mix`.
- `palette-aggregate.json` holds the per-category hue shares, dominant colours and accent colours.
- Contact sheets: `_contact-keyart-runners-factions.jpg`, `_contact-environments.jpg`, `_contact-ui-weapons-logos-misc.jpg`. Each tile shows the filename, size, the first three hex values and an 8-swatch strip.

## 1. Counts per category

| Category | Count | Main sources |
|---|---|---|
| keyart/ | 8 | press kits (5), Steam (2), PlayStation (1) |
| runners/ | 20 | press kits (12), official YouTube shell-cinematic thumbnails (6), marathonthegame.com (2) |
| factions/ | 4 | NuCaloric ad (YouTube), Sekiguchi merch, and 2 UESC (press kits) |
| environments/ | 23 | press kits (20), marathonthegame.com (2), PlayStation 4K (1) |
| ui/ | 13 | press kits (5), PlayStation 4K HUD (2), Fonts In Use in-game captures (6) |
| weapons-gear/ | 6 | press kits (5), site (1) |
| logos-type/ | 11 | press-kit logo pack (8), PlayStation, site and YouTube (1 each) |
| misc/ | 5 | reveal-cinematic stills, Collector's Edition, in-world orbit ad |

**Shell coverage in `runners/`:**

- **Destroyer:** default orange-red thruster armour, the white/cyan S1 Ranked skin, and the Symbiosis art.
- **Assassin:** one press shot.
- **Vandal:** one press shot and the cinematic thumbnail.
- **Thief:** one press shot, two Collector's Edition statue shots and the cinematic thumbnail.
- **Triage:** one press shot (likely) and the cinematic thumbnail.
- **Recon:** one press shot (likely) and the cinematic thumbnail.
- **Rook:** one press shot (likely).
- **Sentinel (S2):** site media and the cinematic thumbnail. Sentinel also appears in the S2 key art and `ui/cradle-menu-sentinel.jpg`.
- **Bishop (Symbiosis):** cinematic thumbnail only.
- Also: the Midnight Decay cosmetics composite and the site's dithered character cut-out.

**Verified roster:** Destroyer, Assassin, Recon, Vandal, Thief, Triage and Rook at launch. Rook is a no-loadout scavenger "frame". **Sentinel** arrived in Season 2. **Bishop** is announced for Symbiosis, with a cinematic posted on 24 Nov 2026.

**How the shells were identified.** The press-kit "Runner Shell Dev Insight" set has seven numbered images and no captions. I matched them to shells against the in-game bio art (see research/05) and the official cinematic thumbnails:

- **Matched with confidence:** Vandal (spiky white fringe, arm cannon), Thief (matches the Collector's Edition statue face and hood) and Destroyer (thrusters; the same frame is the "Developer Insights: Runner Shells" thumbnail).
- **Marked "likely" in the manifest:** Assassin, Triage, Recon and Rook.
- **Conflict to resolve:** research/05 reads the twin-cube "hand" drone image as Thief's Pickpocket Drone. I filed it as likely Triage, because the Thief match is stronger for the other image.

**Verified factions:** CyberAcme, NuCaloric, Traxus, MIDA, Arachne and Sekiguchi (Sekiguchi Genetics). The UESC is the colonial authority and is the enemy force.

**Verified zones:** Perimeter, Dire Marsh, Outpost and Cryo Archive. Cryo Archive is the endgame raid zone aboard the UESC *Marathon* ship. Night Marsh is the Season 2 night version of the marsh. Symbiosis adds "Sunken Reservoir" and Expedition content.

## 2. Sources found

| Source | URL | What's there | Quality |
|---|---|---|---|
| **Bungie Press Room, Marathon** | https://press.bungie.com/Marathon | 12 press kits (below), each with "Compressed" (1920) and "Large" (3840) JPG/PNG sets, key art, logo packs and merch. Kits also offer ZIP download (`?download=True`) | **Best source.** Screenshots 3840x2160. Key art up to **16000x9000** (reveal 16:9 no-guns, 69 MB) and 9000x16000. I downscaled anything over 4000px to 3840 (see `notes`). Localised variants exist (JP/KO/ZH/BR/MX…). |
| Press kits used | `/Marathon-December-2025-Press-Kit`, `/Marathon-Gameplay-Reveal-Press-Kit`, `/Runner-Shell-Dev-Insight-press-kit`, `/Cryo-Archive-press-kit`, `/Marathon-Server-Slam-press-kit`, `/State-of-Play-February-2026-press-kit---Server-Slam-and-PlayStation-Pl`, `/Marathon-pre-order-press-kit`, `/Marathon-Season-1-Ranked-Rewards-59069`, `/Marathon-Season-1-finale-press-kit`, `/Marathon-Season-2-launch-press-kit`, `/Marathon-mid-Season-2-update-press-kit`, `/Marathon-Symbiosis-press-kit` | | Files are served from Azure blob storage through time-limited preview links (`se=` expiry about 3 h). The manifest's `source_url` is the press-site `/blob/...` path; fetched directly, without the site session, it returns 403. Re-download from the kit page (`page_url`). |
| Steam store (app **3065800**) | https://store.steampowered.com/app/3065800/ | 9 screenshots (1920x1080), library hero 3840x1240, 600x900 capsule, logo 1280x720 PNG, description banners (1170x375 AVIF) and a 3840x2160 Deluxe showcase AVIF | Screenshots are only 1920. The 4K versions of the same shots are on PlayStation, so dedupe kept those. `appdetails` API returned `null`; I scraped the HTML. |
| PlayStation Store / playstation.com | https://www.playstation.com/en-us/games/marathon/ | 3840x2160 versions of the store screenshots, edition key art (16:9, 4:3, 2:3), Deluxe and Nightfall logo PNGs | Highest-resolution copies of the store screenshots. |
| marathonthegame.com (Contentstack CDN) | https://www.marathonthegame.com/ (single-page site; other paths return "Error") | Season 2 media slides 3840x2160, `uesc.landscape` 6666x3273 PNG, `death.dealers1` 5760x3240, character cut-out PNG, Nightfall logo, event banners | Originals load without query parameters, at full resolution. |
| Official YouTube channel @MarathonTheGame | https://www.youtube.com/@MarathonTheGame | `maxresdefault` thumbnails (1280x720) for the shell cinematics (Sentinel, Recon, Triage, Bishop, Vandal, Thief), trailers, the NuCaloric ad and in-world ads | 1280 only, with title type burned in. Useful as type and layout references. 30 recent video IDs and titles are in my session scratchpad. |
| Fonts In Use | https://fontsinuse.com/uses/67879/marathon-2026-video-game-1 | 1400x875 in-game UI captures: contract rewards, main menu, shell select, rewards pass, EXFILTRATED banner, in-run HUD | Contributor captures of official UI. Credited "Bungie (in-game UI; capture published on Fonts In Use)". |
| tauceti.world (ARG explorer) | https://tauceti.world/explorer | Violet line-art zone maps (398px), a grid texture | Too small for the library. Another agent saved one as `environments/ref-tauceti-world-explorer-outpost.jpg`. |
| Steam news API | `api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3065800` | 202 posts with embedded clan images; the Dev Insights post has 4 images | Used to check shell identities. No captions. |
| Not reachable (by this agent) | ArtStation Magazine "Bungie Marathon Art Blast" (403 to WebFetch; later fetched with plain curl, see research/sources/artstation-art-blast-2026-06-18.txt); bungie.net news (JS-rendered); Xbox store (not attempted) | | |

## 3. What's available per category

- **keyart:**
  - Standard edition (16:9 and 9:16, 3840).
  - 2025 Gameplay Reveal (4000 and up).
  - S2 Nightfall textless (Sentinel).
  - Symbiosis.
  - Steam library hero: pale "bleached white" art, the best match for the "clinical calm" idea in STYLE-STUDY.
  - Deluxe edition key art and showcase.
  - The kits also hold 1:1, 9:16, logo-locked and localised variants that I did not pull.
- **runners:** see section 1. Missing: official Assassin, Rook and Destroyer cinematic thumbnails. A Rook cinematic exists (`Nertr9Lt9Ic`, per research/05) but I didn't pull it.
- **factions:** the weakest category. See the gaps in section 4.
- **environments:**
  - Cryo Archive: 6 images, strong coverage.
  - Marsh: daylight and night, including Night Marsh with its violet moon.
  - Forest and Perimeter.
  - Symbiosis: overgrown Perimeter, Extraction, Sunken Reservoir.
  - The Cradle hub, a UESC colony landscape, Tau Ceti IV from orbit, a Tick Cordon event shot and Server Slam shots.
- **ui:** 4K HUD shots (green corridor, red firefight); the Cradle menu and stat screens; Convert Matter; the Flash Boost cards; the Armory. The Fonts In Use captures cover the main menu, shell select, contract rewards, rewards pass and exfil banner.
- **weapons-gear:** S1 Ranked inspects (Bully, Repeater, Stryder), the Vault Breaker armory glamour, the MOLL Peashooter pre-order art and a first-person weapon.
- **logos-type:** the official logo pack (complex in lime, black and white; simplified in lime), the Marathon emblem (black and lime), the Deluxe and Nightfall lockups, Vault Breaker and Server Slam type posters, and a trailer title card.
- **misc:** reveal-cinematic stills (2:1), the Collector's Edition hero shot, an in-world orbit ad.

## 4. Gaps (official imagery not found)

1. **Faction logos and key art.** No press kit, store or official site has the six faction logos or faction art. The only official faction pieces are:
   - the **NuCaloric "187" ad** (YouTube thumbnail);
   - a **Sekiguchi** shirt (silkworm graphic);
   - UESC-branded event shots.

   **CyberAcme, Traxus, MIDA and Arachne have no official stand-alone imagery here.** research/05 holds 128px fandom rehosts of the in-game faction icons and the faction AI portraits (`factions/ref-wiki-logo-*.png`, `ref-wiki-agent-*.png`). They are not in this manifest because they are wiki rehosts, not first-party sources. In-game captures of the Factions screen would fill the gap.
2. **Zone labels.** Press kits don't caption screenshots.
   - Cryo Archive is certain (it has its own kit).
   - Perimeter is confirmed only by the Expedition blog image and the "EXFILTRATED / PERIMETER" capture.
   - Dire Marsh is inferred from swamp imagery.
   - **I could not identify any official image as Outpost.**
3. **Shell portraits/renders on neutral backgrounds.** None are published apart from the Collector's Edition Thief statue. The in-game bio art lives only on the fandom wiki (research/05 refs).
4. **Bishop:** only the 1280px YouTube thumbnail. The Symbiosis kit has no Bishop render.
5. **Dedicated UI shots of maps, contracts and vendors.** Contracts only appear as "Priority Contract Rewards" (Fonts In Use). There is no official in-game map screen and no vendor screen.
6. **Weapons:** no clean weapon renders on neutral backgrounds; all weapon shots are inspect screens.

## 5. Palette findings

The method is in `palette-aggregate.json` (`_method`). The hue shares come from 64px thumbnails. Accent colours come from saturated pixels only (S > 0.55, V > 0.55).

### Overall hue share across all 90 images
Blue/cobalt **23.9%** · near-black **17.7%** · red **9.6%** · lime/acid **9.0%** · neutral grey **8.7%** · teal/cyan **7.2%** · near-white **6.3%** · magenta **4.6%**.
**Accent colours across the library:** `#C1FE04` acid lime (26.6% of saturated pixels), `#345BB3` and `#2435A2` cobalt, `#B50D30` and `#BA4848` crimson, `#B8B71F` hazard yellow, `#369F8B` teal.

### Per category

| Category | Hue share (top) | Dominant (mass) colours | Accent colours (saturated) |
|---|---|---|---|
| **keyart** | red 22.5 · cobalt 16.7 · black 13.3 · teal 11.0 · lime 8.6 · white 7.8 · magenta 7.7 | `#0A0301` `#12152A` `#21435D` `#4B0A0E` `#DAEED6` `#755068` | **`#C5FF05`** 21.4 · **`#1E5ED8`** 19.9 · **`#B21616`** 15.5 · `#4BA551` · `#9C597D` · `#C7E121` |
| **ui** | near-black **39.6** · cobalt 19.7 · grey 11.2 · teal 9.5 · red 9.2 · lime only 1.4 | `#131316` (UI panel black) `#202633` `#040604` `#5E9583` `#334F49` `#0F242F` | `#31749D` 23.6 · **`#BA1A26`** 19.0 · **`#AEE706`** 15.2 · `#119772`/`#0BBE7E` (rarity greens) · `#4E2085` violet |
| **environments** | cobalt **29.5** · black 14.3 · red 13.4 · orange 8.1 · yellow 7.4 · magenta 6.1 · teal 5.8 | `#080714` `#293E65` `#3B161F` `#734549` `#726E7A` `#0D1A3C` `#82162C` | **`#2F52AE`** 27.3 · `#B73C4A` 15.2 · `#13309C` 14.8 · **`#B2AF25`** (hazard yellow) 14.6 · `#AE1534` 13.1 · `#9C536A` |
| **runners** | cobalt 23.8 · grey 13.2 · black 10.9 · red 9.9 · white 8.2 · magenta 7.8 · teal 7.2 · lime 6.1 | `#0D0B16` `#2F5A5F` `#2E2334` `#77696C` `#13243C` `#741738` `#DFEDDD` | `#9D122E`/`#C0032D`/`#CF1D3F` (armour reds, about 40% together) · `#978041` (tan/brass) · `#2479A4` · `#344092` · `#B6E51A` |
| **logos-type** | lime **48.0** · black 19.2 · white 15.6 · cobalt 8.5 | `#FFFFFF` `#C0FE04` `#000002` `#2E3457` | **`#C0FE04`** (logo lime, 56% of accents; variants `#C5FF03`, `#C0FF01`, `#C6FA07`) |
| **factions + weapons + misc** | cobalt 34.1 · grey 15.7 · black 14.0 · teal 10.3 · white 8.8 | `#040614` `#81868F` `#D2CFCB` `#2C3248` `#3C6C7A` | `#2F8AA6` · `#2E6DA0` · **`#CD0F60`** (NuCaloric magenta) · `#C6EC12` · `#2647A3` |

### What this means for the site

- **The brand lime is `#C0FE04`.** It is measured from the official logo PNGs; the variants are compression noise. The site's current Acid `#CFFF04` is very close; switch to `#C0FE04` to match the logo exactly.
- **Cobalt, not cyan, is the dominant world hue.** Environments run to about 30% blue, centred on `#2F52AE` / `#13309C` with deep navy `#080714` / `#0D1A3C`. The site's Cobalt `#2440FF` is more saturated than anything in-game. `#2435A2` – `#345BB3` would be truer to the game.
- **Red is the second signal colour.** It is a crimson range, `#B50D30` – `#BA1A26`, not the site's pinkish `#FF2E4C`. Runner armour reds cluster at `#9D122E` / `#C0032D`.
- **The UI is near-black panels, not pure black:** `#131316` / `#121316`, about 40% of UI pixels. Colour appears only in thin rarity and status chips: lime `#AEE706`, green `#0BBE7E`, red `#BA1A26`, violet `#4E2085`.
- **Pale and bleached art exists** (Steam hero `#D7EFEF` / `#DFEDDD`, Collector's Edition `#E3EFF6`) but is a minority, under 10% near-white. The site's Paper `#E4E6DF` is a fair fit for that "clinical white" mode.
- **Secondary accents:** hazard yellow `#B2AF25` – `#F3DE7F` in environments, and magenta `#CD0F60` from NuCaloric advertising.

## 6. Terms and usage notes

- Every press-site page carries "©2026 Bungie, Inc. All rights reserved." I found **no separate press-kit licence text** on the kit pages. Press kits are meant for editorial and press use.
- Bungie's IP and Trademarks guidelines (https://www.bungie.net/7/en/Legal/IntellectualPropertyTrademarks and https://help.bungie.net/hc/articles/360049201911) allow **non-commercial** community content that uses Bungie game assets, subject to their conditions:
  - Soliciting donations or monetary support counts as commercial.
  - No use on sites with objectionable content.
  - The guidelines are not a licence, and Bungie can revoke them.
- What this means for this site: keep it ad-free and donation-free, credit "© Bungie, Inc." on every image, add a "not affiliated with Bungie" disclaimer, and don't redistribute ZIPs or the full-resolution files.
- Fonts In Use captures and fandom-wiki rehosts are third-party copies of Bungie material. Credit them as Bungie and cite the host.
- The 2025 alpha controversy (logos and textures taken from the artist Antireal) matters here. Avoid alpha-era footage and textures, and use only current press-kit art.

## 7. Resolution and quality per source

- **Press kits:** excellent. 3840x2160 JPG at about 0.5–1.5 MB, or PNG up to about 30 MB for the launch-trailer stills (2.36:1, 3840x1628). PNGs over a few MB were converted to JPG q92, noted in `notes`. Key-art masters reach 16k.
- **PlayStation:** excellent, 3840x2160 JPG, with the same screenshots as Steam in 4K.
- **marathonthegame.com:** excellent originals, up to 6666px. They lose quality only if you add the `?width=` parameter.
- **Steam:** screenshots are capped at 1920x1080, which is good but lower than PlayStation. Banners are 1170x375 AVIF. The library hero is 3840x1240.
- **YouTube:** 1280x720, with type burned in and recompressed.
- **Fonts In Use:** 1400x875 PNG, which is fine for UI reference.
- Dedupe used a 256-bit dHash plus a mean-colour check, within each category only. It removed 8 lower-resolution copies; the winning entries list the other copies in `also_at`.

## 8. Incident: other agents' reference files were deleted

My first build run cleared the subfolders of `assets/official/` before writing, assuming the folder was empty. It was not. Other research agents had already saved reference files there. Everything in `color-refs/`, `motion-refs/`, `web-refs/` and the `ref-*` files in `runners/`, `factions/` and `environments/` at that moment was **deleted** (not recoverable).

**Restored from the URLs documented in research/05 and research/07:**
- `runners/ref-wiki-bioart-*` (8), `ref-wiki-bishop-*`, `ref-wiki-enemy-*`, `ref-devinsights-*` (4) and `ref-site-death-dealers.jpg`;
- `factions/ref-wiki-logo-*` (6), `ref-wiki-agent-*` (6), `ref-site-character-gantry-mida.png` and `ref-site-uesc-landscape.png`;
- `web-refs/` mtg-og-1200x630, mtg-hero-fallback, mtg-footer-logo.svg, steam-header and steam-capsule-616x353.

**Not restorable by me:** the original `motion-refs/` contents (storyboards, research/08) and any other `color-refs/` or `web-refs/` files that weren't documented. `color-refs/` has since been repopulated by its owner. The build script now only removes files listed in its own previous manifest.
