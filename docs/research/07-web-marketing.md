# 07 — Web, Marketing and Fan-Content Rules (Marathon, 2026)

Researched 2026-11-29. Tags: **[OFFICIAL]** = Bungie/partner-published statement; **[MEASURED]** = read directly from served HTML/CSS/JS via curl; **[REPORTED]** = press/third-party; **[OBSERVATION]** = my reading of an image or page. Raw captures are in the session scratchpad. Reference images are saved to `D:\Projects\experiments\BungieMarathon\assets\official\web-refs\`.

**Launch check.** The game is out. The Steam store lists release "5 Mar, 2026" [MEASURED] (https://store.steampowered.com/app/3065800/). marathon.bungie.org's front page shows "March 5, 2026" [MEASURED] (https://marathon.bungie.org/). The press room lists kits up to "Marathon Symbiosis press kit", dated 11/10/2026 [MEASURED] (https://press.bungie.com/Marathon). The live site promotes Season 2 / Night Marsh and an "Expedition" deep dive [MEASURED] (https://www.marathonthegame.com/).

---

## 1. Official site teardown — marathonthegame.com

### 1.1 Stack and delivery
- **Stack [MEASURED].** Next.js (Turbopack chunks under `/_next/static/chunks/`), Tailwind CSS v4 (`@layer`, `--tw-*`, `@property`), and Framer Motion in the JS bundle. Content and media come from the Contentstack CDN (`images.contentstack.io/v3/assets/blt15f7b5c0d43ed112/...?...&quality=80&auto=webp`). Source: https://www.marathonthegame.com/ and its single stylesheet `/_next/static/chunks/0gtu6cc4cxdsl.css` (43 KB).
- **Pages [MEASURED].** The sitemap holds only the homepage in 13 locales: en, zh-cht, zh-chs, pt-br, pl-pl, ko-kr, ja-jp, it-it, fr-fr, es-mx, es-es, de-de, ru-ru (https://marathonthegame.com/sitemap.xml). News lives on Bungie.net and is linked out, not hosted on this site.
- **Search/social metadata [MEASURED].** og:image is a 1200×630 crop of three Runners in Dire Marsh, with descriptive alt text. Meta description: "From the creators of Halo and Destiny comes Marathon, Bungie's new team-based extraction shooter." Saved as `web-refs/mtg-og-1200x630.jpg`.

### 1.2 Page structure, top to bottom [MEASURED from the HTML]
1. **Fixed header.** `fixed inset-x-0 top-0 z-50`, `--navigation-height: 60px`, `bg-black`.
   - The logo is an `<h1>`, 60×60 (`h-15 w-15`).
   - Nav links: News (to bungie.net), CREATORS (creators.marathonthegame.com), STORE, REWARDS (marathon.bungiestore.com), ACCOUNT.
   - Language button with `border-2`, plus Discord, Instagram and X icon buttons.
   - A **"BUY NOW" block filled with the primary colour**, full nav height.
   - Mobile menu: full-width rows (`px-6 py-4 border-b`) with uppercase mono labels.
2. **Hero.** Full-bleed autoplay video in two masters:
   - `060126_MarathonTheGameHeroVideo_16x9_H.264.mp4` (desktop) and `..._9x16_H.264.mp4` (mobile).
   - Poster/fallback is `Hero_Video_Fallback_Image.png`, preloaded with `fetchPriority="high"`. It is **not key art**. It is a black field of dark-grey (#1c1c1c-ish) rectangles on an implied grid, with tiny letter-spaced mono telemetry such as "RADIAL VELOCITY (RV)", "-16.68±0.05[5] KM/S", "4.48±0.05 CGS" and crosshair registration marks. Saved as `web-refs/mtg-hero-fallback.jpg` [OBSERVATION].
   - A hero sidebar/teaser card holds `h2.text-heading-3` "Available now", an uppercase mono paragraph ("Scavenge the lost colony of Tau Ceti IV…") and a Buy now button. The text sits in `text-background` (black) on a primary-coloured panel.
3. **"Latest Updates" news strip.** Section `content-container px-2.5 pt-12 pb-12 lg:pb-32`, with three cards. Each card has:
   - separate mobile and desktop image crops (`md:hidden` / `hidden md:block`);
   - a "Bungie.net" source tag;
   - an uppercase `h3` that dims to `--foreground-muted` on hover;
   - an "All news" outline button.
4. **"Season 2 Content Carousel".** A full-viewport section: `h-[calc(100vh-var(--navigation-height))]`, `theme-default`, which sets the primary colour to white.
   - The main slide is full-bleed art with alt text, an h3 title ("Darkness Descends on Tau Ceti IV") and a mono caption. The whole slide links to YouTube.
   - Prev/next controls are 32×32 squares that turn white on hover.
   - The tab rail lists SEASON 2, NEW ZONE: NIGHT MARSH, NEW RUNNER SHELL, UPGRADE YOUR RUNNER and NEW WEAPONS AND MORE. Each tab has a category chip with an icon (Location / Runner / Weapon).
   - On tall screens (`min-height:890px`) the rail becomes a 288px column (`tall:flex-[0_0_288px]`).
5. **Manifesto block.**
   - Eyebrow (`span.text-detail`, the KH Interference role): "A PvPvE SURVIVAL EXTRACTION FPS".
   - Super headline (`h2.text-super-type-md`): "FROM THE CREATORS OF HALO AND DESTINY".
   - Two mono paragraphs ("Infil… / Exfil…") with `leading-[135%]`.
6. **Feature rows.** Each row has an eyebrow, a short h2, a 60%-opacity paragraph and a "Watch on Youtube" outline button:
   - "A GRAVEYARD OF POSSIBILITIES / TAU CETI IV"
   - "DEATH HANGS ABOVE / THE UESC MARATHON"
   - "POWERFUL. CONFIGURABLE. EXPENDABLE. / DEATH DEALERS"
   - "INFLUENCE IS POWER / ADVANCE YOUR FOOTHOLD"
   - Art comes in portrait and landscape versions, swapped with `landscape:hidden` / `landscape:block`.
7. **"TAU CETI WORLD" block.** `h2.text-super-type-sm text-primary`, then `h3.text-heading-2 text-primary` reading "TAU CETI IV // SURFACE DATA". The copy is written in-fiction: "Tau Ceti IV remains a restricted zone… Accuracy is not guaranteed. Information is limited. Study what's here before you deploy." An **Explore** CTA links to **https://tauceti.world/explorer**, an official interactive world microsite. Background video: `169-Tauceti-Desktop.mp4` / `916-Tauceti-Mobile.mp4`.
8. **Footer.** A 12-column grid with **1px gaps that read as hairline rules** (`grid gap-px sm:grid-cols-12 lg:border-t`). It contains:
   - social links in `.footer-link` rows (uppercase; hover fills with primary and turns the text black);
   - an in-fiction epigraph in mono caps: "TWO STICKS AND THEN FIRE… PROMETHEUS WASN'T A GENIUS. HE WAS SIMPLY A THIEF WHO CHANGED THE WORLD.";
   - legal links, an ESRB "T" block, and a copyright grid (`grid-template-columns: 92px 1fr` on mobile, `6fr 2fr 4fr` from 640px, `3fr 1fr 5fr` from 1024px) holding the Bungie logo, the trademark line and the Marathon logo (`footer_logo_v2.svg`, 230×70, white fill; saved as `web-refs/mtg-footer-logo.svg`).
   - Official footer legal line [MEASURED]: "Bungie and Marathon are registered trademarks of Bungie Inc. in the United States and other countries. © 2026 Bungie, Inc."

### 1.3 Measured design tokens [MEASURED, `0gtu6cc4cxdsl.css`]
```css
:root{
  --background:#000; --foreground:#fff; --foreground-muted:#717171;
  --surface:#1c1c1c; --primary:#c0fe04; --error:#f24723;
  --navigation-height:60px;
}
.theme-default{--primary:var(--foreground)}      /* white-accent sections (Season carousel) */
body:has(.error-page){--primary:var(--error)}    /* error pages swap acid green for orange */
body{font-family:var(--font-display);background:var(--background);color:var(--foreground);
     font-variant-numeric:slashed-zero;-webkit-font-smoothing:antialiased}
.content-container{width:100%;max-width:1920px;margin:0 auto}
.scrollbar::-webkit-scrollbar{width:3px} /* thumb #555, radius 0, track var(--surface) */
backdrop: rgba(0,0,0,.8)  (#000c)
```
- **Colour count [MEASURED].** The whole stylesheet uses only these colours: #000, #fff, #717171, #1c1c1c, #555, #c0fe04, #f24723. There are **no decorative gradients, no drop shadows, and only `border-radius:0`**. Corrected 2026-11-29 by grepping the saved CSS (`assets/official/color-refs/marathonthegame_site.css`):
- one edge fade, `linear-gradient(90deg,#0000 0%,#000 100%)`;
- `box-shadow` used only for 1px outline rings (`0 0 0 1px var(--primary)` / `var(--foreground)`).
- **Spacing [MEASURED].** Tailwind 0.25rem base. Page gutter is `px-2.5` (10px), with `lg:px-px` in the footer.
- **Creators portal tokens [MEASURED].** These come from https://creators.marathonthegame.com/styles/marathon.css (Nuxt, "Powered by Gamesight"):
  - accent `#C2FE0C`, hover `#d4ff3f`, danger `#ff5c00`, creator accent `#3F01FB` (electric violet);
  - borders `rgba(255,255,255,.20)` and strong `.45`;
  - panels `rgba(255,255,255,.04)` and `.08`;
  - **all radii `0px`**, transition `0.2s ease`.
  - The acid green differs slightly between the two properties (#c0fe04 vs #C2FE0C), so it is a family of values rather than one locked hex.

### 1.4 Web typography [MEASURED]
| Role token | Family (self-hosted woff2) | Weight | Used for |
|---|---|---|---|
| `--font-display` | **MarathonShapiro Wide 65** (`MarathonShapiro_Wide65…woff2`), a custom-modified Shapiro Wide | 600 (h1–h3 declare 700) | h1/h2/h3 headings, super-type |
| `--font-display-alt` | **Shapiro 55 Middle** | 600 | `<p>` body default |
| `--font-decorative` | **KH Interference Regular** | 400 | `.text-detail`: buttons, eyebrows, CTA labels, video-cursor label |
| `--font-stylized-mono` | **PP Fraktion Mono** Regular/Medium | 400/500 | nav, `.text-body-secondary`, `.text-detail-secondary/-tertiary`, captions |
| `--font-tt-interphases-pro` | **TT Interphases Pro** Regular/Bold | 400/700 | fallback; CJK/RU base. The Creators site also uses TT Interphases Pro Mono |

- **Preloads.** KH Interference, MarathonShapiro Wide65, Fraktion Mono (both weights) and Shapiro 55 Middle are preloaded, all `font-display:swap`.
- **Locale overrides.** ja-jp maps every role to "ShoraiSans". ko/zh map every role to "ArialUnicodeMS". ru keeps Shapiro for display and uses ArialUnicodeMS for the other roles. All three relax line-heights to 95%.
- **Third-party identification [REPORTED].** Fonts In Use lists the same core: KH Interference (headline, "practically a brand typeface now"), a custom Shapiro Wide 65 (serif on capital I, curved R leg, serif on 1), IvyPresto Headline (in-game only) and Fraktion Mono (body). https://fontsinuse.com/uses/67879/marathon-2026-video-game-1
- **Type scale [MEASURED].** Values are mobile, then ≥1024px. `super-type-md` also has a 768px step.

| Token | Mobile | Desktop | Line-height |
|---|---|---|---|
| detail-sm | 12px | 12px | 120% |
| detail / body | 15px | 15px | 120% |
| body-highlight | 15px | 18px | 120% |
| heading-3 | 24px | 24px | 90% |
| heading-2 | 33px | 39px | 85% |
| heading-1 | 42px | 57px | 85% |
| super-type-sm | 42px | **112px** | 80%, tracking −0.02em |
| super-type-md | 48px | 90px (768) / **123px** | 80%, −0.02em |
| super-type | 51px | **141px** | 80%, −0.02em |

- Tracking tokens are `.025em` (wide) and `.1em` (widest). Nearly all labels are `uppercase`.
- **Takeaway.** Headlines are set **very tight: 80–85% line-height and negative tracking, in all caps**. Small text is mono, all caps, at 12–15px.

### 1.5 Layout grid and breakpoints [MEASURED]
- **Breakpoints:** 320 (max), 520, 640 (40rem), 768 (48rem), 1024 (64rem), 1280 (80rem), 1536 (96rem), 1920.
- **Special queries:** `(min-height:890px)` "tall" variants and `(orientation:landscape)`, used to swap portrait/landscape art.
- **Grid.** Twelve columns from 640px (`sm:grid-cols-12`), with spans of 3, 6 and 9 (`lg:col-start-4 span 9`). The footer uses `gap-px`, so the grid lines show through the background as hairlines.
- **Viewport sizing.** The hero and carousel use `100svh` / `100dvh` minus the nav (`calc(100svh - var(--navigation-height))`).
- **Image framing.** `object-cover` for full-bleed art, `object-contain` with `object-top`/`object-top-right` for logos and cut-outs. Ratios in use: `aspect-video` (16/9), `aspect-9/16`, `aspect-square`.
- **Art direction per breakpoint.** Every major image has separate art per breakpoint or orientation, not one image scaled down.

### 1.6 Motion and interaction [MEASURED]
- **Intro sequence.** Gated to `(min-width:1024px) and (prefers-reduced-motion:no-preference)`.
  - 0.5s: a **20×20px primary-green square** (`.header-reveal-square`) slides along the nav from `left:60px` to `calc(100vw - 660px)` over 0.8s ease-in-out, then vanishes.
  - Same moment: the nav reveals left to right with `clip-path: inset(0 100% 0 0) → inset(0)` (0.8s ease-in-out).
  - 0.5s: the logo appears, a 50ms opacity snap rather than a fade.
  - 0.9s: the hero sidebar background fades in (0.2s) and the teaser slides up from `translateY(100%)` (0.6s ease-out).
  - 1.1s: the sidebar and teaser content fade in, along with the social links.
  - 1.3s: the **CTA blinks**: `cta-blink` steps opacity 0→1→0→1 over 0.5s, like a terminal flicker.
- **Marquee.** `marquee 16s linear infinite` (translate 0 → −50%).
- **News card hover.** A "dots" glyph scales 1.15→1 with an opacity fade (`news-dots-in/out`, 250ms). SVG strokes draw on via `stroke-dashoffset` transition. Titles dim to #717171.
- **Hover rule.** Hover is **colour inversion, not elevation**. Buttons and links go to `bg-primary` with black text (`hover:bg-primary hover:text-background`). Outline buttons go to a black background with primary text, fill and border. Group hover uses `scale-125` on icons, `opacity-60` on hero titles, and some `w-full` underline/bar growth. Transitions run 150–350ms with `cubic-bezier(.4,0,.2,1)`.
- **Custom video cursor.** Shown on screens of 768px and wider. Over video tiles the system cursor is hidden (`cursor-none`) and replaced by `.video-cursor`: a box with a `1px solid var(--primary)` border, a 24px play-icon cell with its own right border, and an uppercase KH Interference label in primary (e.g. the video title or "Watch"). It follows the pointer via `onMouseMove`, positioned by `translate(-50%,-50%)`.
- **Scrolling.** `html{scroll-behavior:smooth}`. No Lenis/GSAP/ScrollTrigger found in the loaded chunks. Framer Motion and IntersectionObserver are present, so reveal-on-scroll is likely done there. **No audio**: no `Audio`/`AudioContext` in the loaded chunks, though lazy chunks were not exhaustively checked.
- **Touch.** `.touch-active` state classes mirror hover on touch devices.
- **Loading.** There is no dedicated loader. The "loading screen" is the dark telemetry-grid poster plus the staged intro.

### 1.7 Other official web properties
| Property | Notes |
|---|---|
| https://tauceti.world/explorer | Official in-fiction world explorer, linked from the homepage [MEASURED link]. Behind a Vercel security checkpoint (HTTP 429 to curl), so it was **not inspected**. |
| cryoarchive.systems | Reported ARG site for the Cryo Archive unlock (camera feeds of the UESC Marathon interior, community UESC-kill counter) [REPORTED] (https://dotesports.com/marathon/news/marathon-cryo-archive-arg, https://www.pcgamer.com/games/fps/players-have-rallied-together-to-solve-the-first-stage-of-marathons-elaborate-cryo-archive-arg-puzzle-and-its-revealed-some-creepy-footage-of-the-next-map). Also Vercel-checkpointed (429), so **not inspected**. Bungie's write-up: https://bungie.net/7/en/news/article/cryo_archive_overview (19 Mar 2026). |
| https://creators.marathonthegame.com/ | Creator program (Gamesight), opening on an age gate with "Month // Day // Year //" mono labels using `//` separators. Tokens are listed in 1.3. |
| https://marathon.bungiestore.com/ | "Bungie Rewards" store. Items are earned in-game and then purchasable: [1.20] Felini Plush $32, Pinnacle Runner Pin $25, Compiler Effigy Pin $25, Notorious T-Shirt $30, each tied to an achievement such as "Reach Pinnacle III in Ranked during Year 1". Product names use the bracketed version-number pattern `[1.20]` [MEASURED]. |
| https://bungiestore.com | "The Bungie Store is closed as of October 19, 2026"; Marathon merch continues on Marathon.BungieStore.com [MEASURED]. |
| https://press.bungie.com/Marathon | Bootstrap 3 press room with tabs News / screenshots / logos & key art / videos / photos / Press kits. Twelve kits, from the Gameplay Reveal kit (4/12/2025) to Symbiosis (11/10/2026) [MEASURED]. |
| https://www.bungie.net/7/en/News/Marathon | Client-rendered React app (theme-color #393f45, background #060606). Content is not in the HTML [MEASURED]. |

---

## 2. Marketing graphic rules

**Who made it [REPORTED].**
- Kurppa Hosk (Stockholm) was the lead creative agency from 2021 on. The work covered faction identities, world-building graphics and iconography, the April 2025 gameplay reveal, ARGs, merch, community platforms and always-on social (https://kurppahosk.com/work/bungie, https://www.adsoftheworld.com/campaigns/bringing-marathon-to-life, published 6 Mar 2026).
- Kurppa Hosk's page credits the **Marathon logo to Bungie and PlayStation Studios Creative**.
- Creative Review / abduzeedo describe a "restrained color palette", "dark sci-fi geometry" and faction iconography, and say the website reads as a "world document" rather than a product page (https://abduzeedo.com/node/89113, 21 Mar 2026).
- Bungie's Brian Vinton calls the style **"graphic retro futurism"**, citing dithering, lattice structures, and cyberpunk/techwear tones (https://www.space.com/entertainment/space-games/bungie-explains-marathons-graphic-retro-futurism-aesthetic-and-the-live-narrative-lessons-it-learned-from-destiny-interview, 7 Mar 2026).
- "Graphic Realism" is reported as a production term from former art director Joseph Cross (https://80.lv/articles/marathon-art-director-shares-the-team-s-creative-influences; the wording is unverified at the primary source).

**Repeating rules seen across site, Steam capsules, OG image and creators portal:**
1. **The logo runs vertically along an edge.** On the Steam header and capsule, the MARATHON wordmark is rotated 90°, set flush to the right edge in acid green (~#c0fe04), with a narrow strip of micro-glyphs and data marks beside it. The characters take the left two-thirds [OBSERVATION; `web-refs/steam-capsule-616x353.jpg`, `steam-header.jpg`]. On the web the logo is a square mark in the nav and a 230×70 horizontal lockup in the footer [MEASURED].
2. **Colour blocking is black, white, one acid accent and nothing else.** UI chrome uses no gradients, no radii and no shadows. The colour lives in the key art itself: Season 2 uses deep blue and red night light; launch art uses sickly green swamp haze [OBSERVATION]. A second accent is swapped in only for state or context: orange #f24723/#ff5c00 for error/danger, violet #3F01FB for creator branding [MEASURED].
3. **The type stack runs in three layers.**
   - Ultra-wide display caps (MarathonShapiro Wide) for headlines, at 80–85% leading.
   - KH Interference for small "signal" labels and CTAs.
   - All-caps Fraktion Mono for data, captions and body-secondary.
   - The UI deliberately mixes faces. Designer Elliott Gray embraced the "#fontsloptakeover" label and said they won't "remove the SAUCE" [REPORTED] (https://www.pcgamer.com/games/fps/marathon-ui-designer-declares-himself-the-fontslop-merchant-and-promises-bungie-will-never-remove-the-sauce-from-the-ui).
4. **Labels use a telemetry/document grammar.** Patterns include `//` separators ("TAU CETI IV // SURFACE DATA", "Language Selection //"), bracketed version numbers ("[1.20]"), measurement strings with ± tolerances, crosshair registration marks, and three-word triads ("POWERFUL. CONFIGURABLE. EXPENDABLE.") [MEASURED/OBSERVATION].
5. **Copy speaks from inside the fiction.** Lines such as "restricted zone", "Accuracy is not guaranteed", the Prometheus footer epigraph and the UESC framing present the site as a world document [MEASURED].
6. **Every image is art-directed per format.** Separate 16:9 and 9:16 video masters, portrait/landscape stills, and mobile/desktop news crops [MEASURED].
7. **Hover inverts colours and nothing glows.** Interaction is a hard fill swap to acid green [MEASURED].

**Campaign beats [REPORTED].**
- **ARGs.** Gameplay reveal April 2025, then the pre-launch ARG and the Cryo Archive ARG. The Cryo Archive ARG started with an in-game mail on 6 Mar 2026 and was solved around 19 Mar 2026, ending in an "Access granted" X post (https://wccftech.com/marathon-cryo-archive-endgame-raid-launches-tomorrow/).
- **Stunts.** "Tech Demo Gone Wrong", a fake Sekiguchi corporate-showroom prank (https://www.adsoftheworld.com/campaigns/tech-demo-gone-wrong, https://shazoo.ru/2026/03/07/180668/...). Also a "2x Drinkable Cheeseburger", a Twitch-controlled robot, a 26.2-hour livestream, and 1,500 loot boxes sent to creators (https://www.commarts.com/exhibit/marathon-campaign-1).
- **Community.** A Discord of about 400k members with digital access cards (https://abduzeedo.com/node/89113).
- **Hardware and collectibles.** A limited-edition DualSense controller (https://www.gosugamers.net/entertainment/news/77864-...). A Collector's Edition with a 1/6 Thief statue by PureArts (https://direct.playstation.com/en-us/buy-accessories/marathon-collectors-edition).
- **Gap.** No billboard/OOH placements were confirmed by any source found.

**Social templates.** I could not fetch X/Instagram/TikTok without logging in, so **social template patterns are unverified**. See Open questions.

---

## 3. Fan content policy

### 3.1 Primary source [OFFICIAL]
Bungie Help, "Intellectual Property and Trademarks", last updated 2024-03-12, read via the Zendesk article API: https://help.bungie.net/hc/en-us/articles/360049201911-Intellectual-Property-and-Trademarks. Key lines, quoted:

> "Bungie strongly supports the efforts of our community to produce non-commercial content using video images, footage, music, sounds, dialogue, or other assets from our games, subject to the following guidelines. However, these guidelines may change without notice to you, and nothing in these guidelines should be interpreted as permission to use Bungie intellectual property."

> "When you post fan-created work, you do so at your own risk as it may be subject to removal at any time and without prior notice from Bungie."

> "Bungie considers work 'commercial' if you solicit donations or monetary support in any form, and will generally enforce its intellectual property rights against commercial infringement."

> "Bungie reserves the right to enforce its intellectual property rights against any infringer who violates these guidelines or Bungie community standards, or against any infringer whose creations may compete with a Bungie product or service."

> (Labeling) "If you are monetizing creations that are not derived from any characters, images, footage, or other Bungie IP assets, please do not label your creations with the names of any Bungie products…"

> (Merchandise) "Bungie does not permit the production or sale of any unauthorized merchandise using Bungie IP."

The article ends by deferring to "the Game Content Usage Rules in the Bungie Terms of Use".

**Limits of this source.**
- The article's text is **written about Destiny**. No Marathon-specific fan policy was found on help.bungie.net or help.marathonthegame.com. Searches there returned only the same article and "Guide for Marathon Community Rewards".
- The Bungie Terms of Use (https://www.bungie.net/7/en/Legal/terms) is client-rendered from Contentstack. I could not retrieve its "Game Content Usage Rules" text.
- A search snippet attributed to Bungie's fan-site FAQ says use "must be limited to non-commercial purposes" and that "all copyright, trademark and other notices be included" [REPORTED, unverified; https://bungie.net/contactus now redirects to a help-center contact page].

**Press kits.** The press room HTML shows no usage terms in its markup [MEASURED]. Terms may be inside the zip downloads, which I did not download.

### 3.2 What it means for us
- **Allowed in spirit.** A free, non-commercial fan site using screenshots, footage and lore, with the explicit caveats that this is not a licence and that content can be removed.
- **No money of any kind.** No ads, no Patreon or Ko-fi, no "support us" buttons, no affiliate links, no merch, no paid tiers. Any of these makes us "commercial" under Bungie's definition.
- **Don't look official or compete.** Don't brand the site in a way that could pass as Bungie's. Don't reuse the Marathon logo as our masthead. Don't copy the official page layout one-for-one. Avoid anything that "may compete with a Bungie product or service", such as a lore explorer that duplicates tauceti.world under Marathon branding.
- **Fonts are licensed, not Bungie IP.** KH Interference (KH Type), Fraktion Mono (Pangram Pangram), Shapiro (OGJ Type), TT Interphases (TypeType) and IvyPresto (Ivy Foundry) are retail fonts. **MarathonShapiro is a custom cut and must not be lifted.** Hotlinking or self-hosting the woff2 files from marathonthegame.com would break the foundries' licences. We need our own web licences or open-licence look-alikes (see section 5).
- **Do not copy marathon.bungie.org's notice.** Its line "used with permission" reflects permission that site holds (https://marathon.bungie.org/). We do not have that permission.

### 3.3 Disclaimer to use (footer, site-wide; also on the About page)
The wording mirrors Bungie's own footer line [MEASURED] and the help article's terms:

> **Unofficial fan site.** Not affiliated with, endorsed, sponsored, or approved by Bungie, Inc. Bungie, Marathon, and the Marathon logo are trademarks or registered trademarks of Bungie, Inc. in the United States and other countries. Game images, footage, audio, and lore excerpts © Bungie, Inc., used here for non-commercial fan purposes. This site does not accept donations or advertising. Rights holders may request removal at [contact].

Also add a per-image credit line in captions ("Image: Bungie / Marathon press kit" or "In-game capture"), and link to marathonthegame.com.

---

## 4. Fan site landscape

| Site | Look / positioning | Source |
|---|---|---|
| **marathon.bungie.org** (classic, run by Hamish Sinclair) | Deliberately minimal 1990s HTML: white background, #777 grey Arial, letter-spaced "M A R A T H O N", two 80px logo links (2026 / classic). The classic index lists story, pfhorums, vidmaster, trilogy and other sections with Jason Jones / Greg Kirkpatrick quotes. Footer reads "…registered trademarks of Bungie, Inc., used with permission." [MEASURED] | https://marathon.bungie.org/, https://marathon.bungie.org/indexclassic.html |
| **CyberAcme, the Marathon wiki** (marathonwiki.com) | MediaWiki with the "onyx" dark skin and a shared `wiki.gallery/…/bungie.css` theme. Content CC BY-SA 4.0. Covers classic and 2026 [MEASURED]. | https://www.marathonwiki.com/Marathon_(2026) |
| **Mobalytics** | Commercial guide/tier-list platform, theme-color #2b2b2d, generic esports UI [MEASURED]. | https://mobalytics.gg/marathon |
| **MetaForge** | Interactive maps and tools, light theme-color #e6e6e6 [MEASURED]. | https://metaforge.app/marathon |
| **MapGenie** | Interactive maps in the standard MapGenie template [MEASURED title]. | https://mapgenie.io/marathon |
| **Game8** | Build planner and stat calculator in a generic wiki/guide template [REPORTED]. | https://game8.co/articles/games/marathon |
| **MapDex** (iPad) | Fan companion app with maps and loadouts, "unofficial" disclaimer [REPORTED]. | https://apps.apple.com/bb/app/mapdex-maps-loadouts/id6760564615 |

**How we stand apart [OBSERVATION].** Every existing fan property is either a utility (maps, builds, tier lists) in a generic dark-dashboard template, or a wiki or archive. **None tells the lore as a designed editorial/"world document" experience.** That gap is ours. The nearest official analogues are tauceti.world and the homepage's "SURFACE DATA" block. We must avoid looking like a clone of those.

---

## 5. Implications for the site
1. **Tokens.** Base on true black #000 / white #fff / #717171 muted / #1c1c1c surface, plus **one** acid accent. Use our own value near #c0fe04–#c2fe0c, and consider shifting it slightly so we read as homage, not impersonation. Keep an error/alert orange near #f24723 and an optional violet secondary near #3F01FB for "signal" moments. Radius 0, no shadows, 1px hairlines (`gap:1px` grids over a lighter background).
2. **Type roles.** Use four roles mapped to licensable or open alternatives:
   - **Wide display caps** at 80–85% leading and −0.02em tracking;
   - a **"signal" display face** for small labels;
   - **monospace caps** for data/captions at 12–15px with `font-variant-numeric: slashed-zero`;
   - a neutral grotesk for long-form lore reading. Bungie's own body copy is mono or Shapiro at 15px; long-form lore needs a more readable face.
   - Do not self-host Bungie's woff2 files.
3. **Grid.** Twelve columns at ≥640px, 10px mobile gutters, max content width 1920px. Use full-viewport "chapters" (`100svh` minus nav) and a 60px fixed bar. Supply separate portrait and landscape art per breakpoint.
4. **Motion vocabulary.** Clip-path wipes, a single travelling accent square, stepped opacity "blink" for CTAs, 50ms snaps instead of fades, colour-inversion hover, a bordered custom cursor over media, and a 16s linear marquee. Put **all of it behind `prefers-reduced-motion`**, as Bungie does. No parallax-heavy scroll-jacking (none was found on the official site).
5. **Copy grammar.** Lore pages read as recovered documents: `//` section separators, ± telemetry, catalog numbers, "accuracy not guaranteed" framing. Any official lines are quoted and attributed, never presented as our own.
6. **Legal UX.** The disclaimer from 3.3 goes in the footer, image credits go in captions, there is a removal-request contact, and there is no monetisation anywhere.

## 6. Open questions
- The **exact Terms of Use "Game Content Usage Rules"** text (client-rendered, not retrieved), and whether any Marathon-specific fan policy exists. Read https://www.bungie.net/7/en/Legal/terms in a normal browser and quote it.
- **Press-kit usage terms**: are they inside the zip downloads at press.bungie.com/Marathon? Download one kit and check for a license/readme.
- **tauceti.world** and **cryoarchive.systems** visual systems. Both sit behind a Vercel bot checkpoint, so a manual browser visit and screenshots are needed. tauceti.world is the closest official analogue to our concept and the most important to study for differentiation.
- **Social templates** on X/Instagram/TikTok (logo placement, aspect ratios, type stacks). These need manual capture.
- **Trailer title cards** and **launch key-art set**. Pull from the press-kit "logos & key art" tab.
- Whether the homepage hero video carries **audio** or a sound toggle. Lazy JS chunks were not fully checked.
- The **mobile vs desktop rendering** of the logo lockup (inline SVG in the header) was not rasterised.
