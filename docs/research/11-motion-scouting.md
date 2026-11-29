# 11 — Motion scouting: effects that fit Marathon's grammar

Researched 2026-11-29. This is the scouting pass that follows the reel teardown of ten "not AI slop" effects; those ten are not re-reviewed here. The question: which 2024–2026 web effects suit **this** site's rules better than the reel's set?

**Read with:**
- `00-MARATHON-ART-STYLE.md` (the numbered points cited as **P1–P15**);
- `08-motion-sound.md` (the observed motion vocabulary);
- `07-web-marketing.md` §1.6 (the official site's measured motion);
- `DESIGN-SPEC.md` §3.5 (M1–M3), §3.6 (treatments X1–X6, a closed list), §8 (motion), §13 (JS ≤ 60KB gz).

**Tags.**

| Tag | Meaning |
|---|---|
| **VERIFIED** | Page fetched on 2026-11-29 (HTTP 200) and the relevant text read |
| **SEEN** | Seen only in search-result listings or snippets; the page was not opened, or it refused automated fetches |
| **INFERRED** | My synthesis or estimate; no source states it |

**Method.** WebSearch, then curl with a generic browser user agent (Codrops refuses WebFetch but serves curl). No browser automation was used, so no demo was run and nothing was measured in a browser. Awwwards, npm and Shadertoy refused fetches (403 / bot check), so claims about them are SEEN at best. Game marketing sites (arcraiders.com, embark-studios.com, 2xko.riotgames.com, zenless.hoyoverse.com, kojimaproductions.jp) all returned 200, but their motion lives in JS bundles, and the HTML gave no usable evidence. They are **not** used as sources below.

**Reading the fit column.** A **High** fit can be built inside the current spec. Some ideas fit the art but need a spec change. Those are flagged **[SPEC CHANGE]**, because §3.6 is a closed list and 00 §12 rules that "scanline and pixel-mosaic are not used".

---

## Shortlist (the eight to prototype first)

| # | Effect | Where | Why first |
|---|---|---|---|
| 1 | CSS-only Bayer dissolve on cross-document View Transitions | Page change (§8) | Would replace most of `js/dither.js` with about 0KB of JS, and runs off the main thread |
| 8 | Constrained glyph decode | Decrypt, file IDs | Already in the spec; this pins down the implementation and the a11y pattern |
| 9 | CSS `steps()` typewriter | Mono section titles | Zero JS, and matches the measured `--type-char` |
| 14 | Scroll-driven stepped reveals | Zone numeral, timeline rows | Baseline since Firefox 159 |
| 15 | Scroll telemetry counter | Spine meta strip | Gives the meta strip live data with no JS |
| 17 | Sticky spine | Story, Ship chapters | The site's "one memorable thing" made physical |
| 21 | Rangefinder cursor | Plates and heroes | A small upgrade to the spec'd media cursor |
| 27 | Persistent spine across same-template pages | Zone→zone, faction→faction (corrected 2026-11-29: shell and index templates have no spine) | Turns the spine into the transition |

---

## A. Transitions and dissolves

### 1. CSS-only Bayer dissolve over cross-document View Transitions
- **What.** The page change: the old page's snapshot disappears through an 8-step ordered-dither mask, then the new page appears through the inverse mask. There is no canvas and no screenshot.
- **Examples.**
  - Platform docs: https://developer.chrome.com/docs/web-platform/view-transitions/cross-document (VERIFIED).
  - Support: https://caniuse.com/cross-document-view-transitions (VERIFIED: Chrome/Edge 126+, Safari and iOS 18.2+, Firefox partial from 144).
  - Interop 2026 makes cross-document View Transitions a focus area: https://hacks.mozilla.org/2026/02/launching-interop-2026/ (VERIFIED).
- **Technique.** Opt in with `@view-transition { navigation: auto }`. Then animate `mask-image` on `::view-transition-old(root)` and `::view-transition-new(root)` through eight pre-thresholded 8×8 Bayer tiles: tile *k* has the cells with threshold < *k*/8 opaque, and each is a tiny inline SVG or PNG that repeats at 1 cell = 2–4px. Use `animation-timing-function: steps(8, jump-none)`. `mask-image` animates discretely, so steps give hard frames. For X3, an SVG `feOffset` filter per channel on the old snapshot could cover the 200ms window. Untested; **INFERRED**.
- **Cost.** About 0KB JS and under 1KB of mask tiles. It is a compositor animation on snapshots, cheap on mobile **[INFERRED]**.
- **Mobile / reduced motion.** It works the same on mobile. Under reduced motion, either don't opt in (`@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto } }`) or set `animation: none`, which gives the instant swap §8 requires. Browsers without support simply cut, which is on-grammar.
- **Fit: High.**
  - P12 and P15: the dither dissolve is the official transition vocabulary (launch gameplay, Thief and Korine end cards).
  - It honours the ≤500ms text-cover limit in §3.6.
  - The 20px acid square at 120ms becomes a `::view-transition` sibling.
- **Circumstance.** Page change (§8). It can also handle the zone toggle (`document.startViewTransition`, same-document).
- **Status.** The platform facts are VERIFIED. The dissolve recipe is **INFERRED**; I found no published demo (search returned none).

### 2. Raw-WebGL2 ordered-dither pass for plates
- **What.** A one-pass fragment shader that thresholds an image against a Bayer matrix while a uniform steps from 0 to 1. It is the shader form of X2.
- **Examples.**
  - Codrops, "Building a Real-Time Dithering Shader" (Niccolò Fanton, 2025-06-04): https://tympanus.net/codrops/2025/06/04/building-a-real-time-dithering-shader/, demo https://tympanus.net/Development/DitheringShader, repo https://github.com/niccolofanton/dithering-shader (all VERIFIED). It is a 4×4 ordered dither with optional `pixelSize` and a grayscale mode, built as a `postprocessing` Effect on React Three Fiber.
  - Maxime Heckel, "The Art of Dithering and Retro Shading for the Web" (2024-08-06): https://blog.maximeheckel.com/posts/the-art-of-dithering-and-retro-shading-web/ (VERIFIED). It covers dither, colour quantisation and pixelisation as post-processing.
- **Technique.** Port only the threshold core, about 15 lines of GLSL, to a bare WebGL2 quad (no Three.js, no postprocessing). Feed the plate as a texture, threshold against `bayer8(gl_FragCoord.xy / cell)`, and step `uProgress` in 8 increments (M1).
- **Cost.** The code is about 2–3KB gz hand-rolled **[INFERRED]**. Three.js plus postprocessing would blow the 60KB budget on their own **[INFERRED from typical bundle sizes; not measured]**.
- **Mobile / reduced motion.** Fine on mobile, but cap the canvas at DPR 1 (the dither cell hides it). Under reduced motion there is no pass; the plate is swapped.
- **Fit: High.** P12: Vinton's "digital dithering". Fanton's 4×4 default reads coarser than the spec's 8×8, so keep 8×8.
- **Circumstance.** X2 on plates entering and leaving (zone `[DAY | NIGHT]` toggle, Story mosaics). Worth it only if a profile shows the canvas-2D `js/dither.js` is too slow at 2560px; otherwise keep the spec's version.

### 3. Bayer-size sweep ("signal acquiring")
- **What.** The dither starts coarse (2×2 cells) and refines through 4×4 and 8×8 to clean, like a feed locking on.
- **Example.** Codrops, "Interactive WebGL Backgrounds: A Quick Guide to Bayer Dithering" (Seva Dolgopolov, 2025-07-30): https://tympanus.net/codrops/2025/07/30/interactive-webgl-backgrounds-a-quick-guide-to-bayer-dithering/, demo https://tympanus.net/Tutorials/BayerDithering (VERIFIED). It provides `Bayer2/4/8/16` functions and shows the progression from plain grid to the larger matrices. It also names **JetBrains' Junie campaign page** (https://www.jetbrains.com/junie/, page exists, VERIFIED) as a production use of Bayer dither; the effect itself was not observed.
- **Technique.** The same shader as #2 with a `uMatrix` uniform stepped through 2, 4, 8 and then none. That is four discrete states, which fits M1. A CSS version needs one mask tile set per matrix size.
- **Cost.** As #2, or about 0KB as a CSS mask set.
- **Mobile / reduced motion.** As #2.
- **Fit: High.** P12 and P15 ("corrupted then resolved"), and P11, since the resolving feed is the recovered-document voice.
- **Circumstance.**
  - **Ship CH2 DECRYPT**: Durandal's block resolves from 2×2 to clean, behind the 3×60ms glyph corruption.
  - The "Reprint" chapter change proposed in 08 §7.

### 4. Stepped vertical-bar / column-random mask reveal
- **What.** A full-bleed image is revealed through an SVG mask built from vertical blinds or a column grid. Columns open left to right, in random order inside each column.
- **Example.** Codrops, "SVG Mask Transitions on Scroll with GSAP and ScrollTrigger" (Hiroki Watanabe, 2026-03-11): https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/, demo https://tympanus.net/Tutorials/SVGMaskScrollTransition/ (VERIFIED). It uses a 0–100 viewBox mask, GSAP ScrollTrigger `scrub`, and **Lenis** smooth scroll (VERIFIED in the article text).
- **Technique.** Keep the mask geometry. Throw out Lenis and `scrub`. Drive each column's `<rect>` height or width with time-based CSS on view entry (#16) or a scroll timeline (#14), with `steps()`. Every column is either closed or open, with no inertial lag.
- **Cost.** About 0–1KB JS. Large SVG masks over big images can be paint-heavy on low-end Android **[INFERRED]**, so keep it to 8–12 rects.
- **Mobile / reduced motion.** It works on mobile. Under reduced motion the image is shown open.
- **Fit: High for the graphic layer; Medium for photos.**
  - P15: "vertical-bar wipes" are observed in the launch-gameplay trailer (08 §1 row 8). P14: orthogonal.
  - For plates, the spec says X2 is the enter/leave treatment. A second plate vocabulary dilutes it, so it would need a ruling **[SPEC CHANGE]**.
- **Circumstance.** Revealing the **spine slab** itself in 8 vertical bars on chapter open. That is the graphic layer, so no treatment rule applies.

### 5. Datamosh (codec-smear) transition
- **What.** The incoming shot is rebuilt from the outgoing shot's motion blocks, so the old picture "melts" into the new one.
- **Example.** Codrops, "Breaking the Frame: Building a Real-Time Datamosh Effect with Three.js" (Niccolò Fanton, 2026-09-02): https://tympanus.net/codrops/2026/09/02/breaking-the-frame-building-a-real-time-datamosh-effect-with-three-js/, demo https://tympanus.net/Tutorials/Datamosh/, repo https://github.com/niccolofanton/data-mosh/ (VERIFIED). The article explains intra and inter frames and suppressing the intra refresh at a scene change. A previous-frame feedback buffer is required.
- **Technique.** A ping-pong framebuffer, motion vectors and a residual mix. It is built on Three.js.
- **Cost.** High: Three.js, two full-screen render targets per frame, and a continuous rAF loop.
- **Mobile / reduced motion.** Heavy on mobile GPUs **[INFERRED]**. Under reduced motion it must be a cut.
- **Fit: Low.**
  - It is a block-smear (pixel-mosaic) look, which 00 §12 rules out for the site.
  - It is a video-compression aesthetic, not Marathon's 1-bit print aesthetic (P12).
  - It is organic smear rather than stepped states (M1).
- **Circumstance.** None. If ever, only the 404 "lost data" moment, and only after a ruling.

### 6. Pixel sort
- **What.** Rows or columns of pixels are sorted by brightness into streaks. It is used as a glitch transition.
- **Examples (SEEN only).**
  - Shadertoy pixel sorters `XsBfRG` and `tstXDN`, cited by TouchDesigner and cables.gl ports (https://forum.derivative.ca/t/pixel-sorter/9792, https://cables.gl/p/m9MeLr). Shadertoy refused the fetch (403).
  - Godot "Pseudo Pixel Sorting": https://godotshaders.com/shader/pseudo-pixel-sorting/ (SEEN). Its author notes that true real-time sorting is too expensive, so it fakes it.
- **Technique.** A multipass odd-even sort, or a fake: a threshold mask plus a directional smear.
- **Cost.** Medium to high: multipass, or approximate.
- **Mobile / reduced motion.** Poor on mobile **[INFERRED]**.
- **Fit: Low.**
  - It is not in Bungie's observed vocabulary (08 §2–3 lists dither, mosaic, scanline slice and vertical bars, not sorting).
  - It reads as stock "glitch art".
  - The smear would sit on official images, which is not on the §3.6 list.
- **Circumstance.** None.

---

## B. Type as the event

### 7. Outline → fill → state (three discrete type states)
- **What.** A title shows as a hollow outline, then solid, with no tween between.
- **Example.** Official: the Gameplay Reveal wordmark goes violet glitch → hollow outline → solid acid (08 §3, [OBSERVATION]). I found no external 2024–26 demo worth citing; the effect is the trivial CSS of `-webkit-text-stroke` plus `color` keyframes at `steps(1)`.
- **Technique.** CSS keyframes with three stops and `animation-timing-function: steps(1, end)`.
- **Cost.** 0KB JS.
- **Mobile / reduced motion.** Fine on mobile. Under reduced motion, show the final state.
- **Fit: High.** P15 (title states, not tweens) and M1.
- **Circumstance.**
  - The **Exfil band** on completing hold-to-exfil: "EXFILTRATED" goes from outline to solid. The band is acid, so this is legal under C3.
  - The 404's `FILE NOT RECOVERED` might run in reverse (fill → outline).

### 8. Constrained glyph decode / scramble
- **What.** The characters of a string flip through random glyphs, then lock left to right.
- **Examples.**
  - GSAP ScrambleTextPlugin: https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/ (VERIFIED). **GSAP is now 100% free**, thanks to Webflow: https://gsap.com/pricing/ (VERIFIED).
  - Motion's `scrambleText` is a 1kb function, but it is **paid** (Motion+): https://motion.dev/docs/scramble-text (VERIFIED).
  - Codrops "SplitText & ScrambleText" demo (Anas Eser, 2025-05-03) (SEEN).
- **Technique.** Write about 30 lines of vanilla JS rather than adding GSAP's core (tens of KB gz **[INFERRED]**) for one effect.
  - Use a monospace face (Geist Mono) so there is no reflow.
  - Draw the charset from the string's own register: `0-9 A-Z / . _ ~ % ^ & *`, the official corrupted-copy set (`INTERFER~~~~%^&*`, P11). Never katakana (00 open questions).
  - Swap 1–3 glyphs per 40–70ms frame for 2–3 iterations, then lock (08 §7 `--dur-glyph-glitch`).
  - For a11y, the real text goes in `aria-label` and the animated copy is `aria-hidden`.
- **Cost.** Under 1KB.
- **Mobile / reduced motion.** Fine on mobile. Under reduced motion, show the final text immediately (§8).
- **Fit: High.** P11 (glitch is a copywriting voice) and P15 (glyph corruption, observed in the 2023 announce and the reveal).
- **Circumstance.**
  - Ship CH2 DECRYPT (§8: 3×60ms with X3).
  - File IDs in document headers on first view.
  - Codex entry titles on filter change.

### 9. CSS `steps()` typewriter with block cursor
- **What.** A single mono line is typed character by character, with a block cursor blinking at 530ms.
- **Examples.**
  - Codrops, "Hover Animations for Terminal-like Typography" (Manoela Ilic, 2024-06-19): https://tympanus.net/codrops/2024/06/19/hover-animations-for-terminal-like-typography/ (VERIFIED; per-character terminal flips, inspired by Jean Dawson's VHS-styled site).
  - The `steps()` width-reveal recipe is widely documented, e.g. https://www.sitepoint.com/css-typewriter-effect (SEEN).
- **Technique.**
  - Set `width: 0 → Nch`, with `animation: type calc(N * 22ms) steps(N)`.
  - The cursor is a `::after` block with `steps(1)` blink.
  - Multi-line titles need JS, as the spec assumes.
- **Cost.** 0KB JS for single lines.
- **Mobile / reduced motion.** Fine on mobile; `ch` units are robust in monospace. Under reduced motion the text is shown in full and the cursor does not blink (§8).
- **Fit: High.** P15 ("typed, block cursor": Reveal, Pre-order) and the `--type-char: 22ms` token. Don't use the Codrops *hover* variant: §5 says hover is colour inversion only.
- **Circumstance.** Mono section titles (§8), the Codex terminal blocks (Leela, Durandal, Tycho), and the `TC4-ER-00-404` line.

### 10. Variable-width "stem build" (font-stretch in steps)
- **What.** A wide title is drawn at its narrowest width and then widens to full width in visible steps, as if built from vertical stems.
- **Examples.**
  - The stand-in face supports it: Google Fonts serves **Anybody** with `font-stretch: 50% 150%` and weight 100–900. Checked against the CSS2 API (VERIFIED).
  - The official reference is the Pre-order trailer's wordmark, built from vertical stems over about 8s (08 §3).
- **Technique.** Animate `font-stretch` from 50% to 130% (the spec's `wdth`) with `steps(6)`, inside a fixed-size, overflow-clipped box so nothing reflows (CLS ≤ 0.05).
- **Cost.** 0KB JS. Re-shaping text every step is layout work, so use it on one element at a time **[INFERRED]**.
- **Mobile / reduced motion.** Fine on mobile. Under reduced motion it starts at 130%.
- **Fit: Medium-High.** It fits P8's industrial voice and P15's stem-built wordmark. But `fitName` sizes for `wdth 130`, so narrow frames must stay inside the box.
- **Circumstance.** An alternative to the spine name's over-scale slide (§8). Or the shell page's name box, as "fragmented assembly" (#11).

### 11. Fragmented slab assembly ("T  EF" → "THIEF")
- **What.** A name appears with letters missing or offset, then the pieces snap into place in 2–3 hard frames.
- **Example.** Official: the Thief shell cinematic at 48–50s (08 §3, [OBSERVATION]: no easing visible at 1s sampling). No external demo is needed; it is span-per-letter CSS.
- **Technique.** Each letter is a `<span>` with a keyframed `translate` or `clip-path`. The timing is `steps(1)` across 3 keyframes (missing → offset → placed).
- **Cost.** 0KB JS (spans are generated at build time).
- **Mobile / reduced motion.** Fine on mobile. Under reduced motion, show the placed state.
- **Fit: High.** P13 (shells as authored products, presented through their cinematic grammar) and P15.
- **Circumstance.** The **shell page** name box on load, once per visit.

### 12. Shape-aware ASCII rendering
- **What.** An image or 3D object is rendered as monospaced characters chosen by shape, not just brightness, so edges stay crisp.
- **Examples.**
  - Codrops, "Beyond the Luminance Ramp: A Shape-Aware ASCII Renderer in Three.js" (Edoardo Lunardi, 2026-09-04): https://tympanus.net/codrops/2026/09/04/beyond-the-luminance-ramp-a-shape-aware-ascii-renderer-in-three-js/, demo https://tympanus.net/Tutorials/ASCIILogo/ (VERIFIED). Each cell searches 95 glyphs in three GPU passes.
  - Alex Harri, "ASCII characters are not pixels" (2026-01-17): https://alexharri.com/blog/ascii-rendering (VERIFIED).
  - Codrops, "Efecto" (Pablo Stanley, 2026-01-04): https://tympanus.net/codrops/2026/01/04/efecto-building-real-time-ascii-and-dithering-effects-with-webgl-shaders/, tool https://efecto.app/ (VERIFIED). It covers ASCII plus six error-diffusion algorithms.
- **Technique.** A GPU glyph-atlas lookup per cell.
- **Cost.** Lunardi's version is Three.js plus three passes, so medium to high. A luminance-ramp version is cheap.
- **Mobile / reduced motion.** Mobile cost is medium. Under reduced motion, a static render.
- **Fit: Low-Medium.**
  - The terminal flavour matches P11.
  - But ASCII is **not** in Bungie's observed vocabulary: dither is the pillar (P12).
  - A dense glyph field drifts toward the banned Antireal "glyph map" motif (00 guardrail 1).
  - Rendering official art as ASCII is a treatment not on §3.6.
- **Circumstance.** If ever, the Codex empty-search state, rendering our own TC4 mark, never an official image. Error diffusion (Efecto) is a poor fit for motion: animated error-diffusion patterns crawl frame to frame, while Bayer stays put **[INFERRED from how the algorithms work]**.

### 13. Giant SDF/MSDF type in WebGL
- **What.** Display type rendered as signed-distance-field glyphs in WebGL, so it can be distorted or lit.
- **Examples (SEEN).** `three-msdf-text-utils` (npm refused the fetch). Codrops, "How to Create Responsive and SEO-friendly WebGL Text" (`?p=92085`), SEEN only.
- **Technique.** An MSDF atlas plus a shader.
- **Cost.** A WebGL library plus font atlases, and accessibility work to mirror the text.
- **Mobile / reduced motion.** —
- **Fit: Low.** CSS already renders the 40vw zone numeral and 141px-class display type crisply (P9). WebGL type only earns its cost when you distort it, and the ruling wants type that stays flat and graphic (P1 graphic layer).
- **Circumstance.** None.

---

## C. Scroll

### 14. Native scroll-driven animations, in steps
- **What.** CSS animations tied to scroll position or element visibility (`animation-timeline: view()`), quantised with `steps()` so they click rather than glide.
- **Examples.**
  - web.dev, "New to the web platform in October" (2026): https://web.dev/blog/web-platform-10-2026 (VERIFIED). Firefox 159 enables scroll-driven animations by default, so they are **Baseline**.
  - WebKit guide (Safari 26): https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/ (VERIFIED).
  - Demo hub: https://scroll-driven-animations.style/ (VERIFIED).
- **Technique.** `animation-timeline: view(); animation-range: entry 0% entry 100%; animation-timing-function: steps(4)`. Animate `translate` or `clip-path`, **never opacity** (M1).
- **Cost.** 0KB JS. The animations can run off the main thread (the Mozilla Interop post says they replace heavy main-thread JS; VERIFIED).
- **Mobile / reduced motion.** Fine on mobile (caniuse showed gaps on Firefox Android in earlier data; SEEN). Under reduced motion, wrap everything in `@media (prefers-reduced-motion: no-preference)`.
- **Fit: High.** P15 (stepped states) and §13 (budget).
- **Circumstance.**
  - The **zone numeral** rising into its cropped position in 4 steps.
  - Story timeline rows: the year slab steps in as each row enters.

### 15. Scroll telemetry readout (`@property` integer counter)
- **What.** A live number in the spine meta strip, such as `REC 041/210` or `DEPTH 37%`, that tracks reading progress.
- **Examples.**
  - `@property` is Baseline in all browsers: https://web.dev/blog/at-property-baseline (VERIFIED).
  - Scroll timelines: #14.
  - Combining the two into a counter is a known pattern on https://scroll-driven-animations.style/, but I did not open a specific demo, so the recipe here is **INFERRED**.
- **Technique.**
  - Declare `@property --n { syntax: '<integer>'; inherits: false; initial-value: 0 }`.
  - Animate `--n` 0 → 210 on `animation-timeline: scroll()`.
  - Display it with `counter-reset: n var(--n); content: counter(n, decimal-leading-zero)`.
  - Integers interpolate in whole steps, which gives a stepped readout for free.
- **Cost.** 0KB JS.
- **Mobile / reduced motion.** Works on mobile. Under reduced motion, show a static value, or use a scroll-linked one: it is user-driven, not autonomous, and spec §8 bans only autonomous motion **[INFERRED reading of §8]**. Mark it `aria-hidden`.
- **Fit: High.**
  - P11 ("record counter", `NN/NN` fractions) and P9: the meta strip already carries "record counter" in the spec.
  - It is not ambient, so it doesn't consume the C9 slot.
- **Circumstance.** The spine meta strip on Story and Codex. Also the Codex `LINKED nn` counts.

### 16. CSS scroll-*triggered* animations (`animation-trigger`)
- **What.** A time-based animation that fires once when an element crosses a scroll point, declared in CSS with no IntersectionObserver.
- **Example.** Chrome for Developers, "CSS scroll-triggered animations are coming!": https://developer.chrome.com/blog/scroll-triggered-animations (VERIFIED: "landing in Chrome 145"). MDN has an "Animation triggers" guide (SEEN).
- **Technique.** A `timeline-trigger` on a view timeline, plus `animation-trigger` naming it. Play-forwards on activate.
- **Cost.** 0KB JS where supported. Fall back to a 10-line IntersectionObserver.
- **Mobile / reduced motion.** Works on mobile. Under reduced motion, no animation.
- **Fit: Medium-High.**
  - It fits M1 and the budget. It is the right primitive for "type the title when it arrives" (#9) and "slab underline, then text" (§8).
  - Shipping in Chrome 145 is announced, not confirmed. Safari and Firefox status are unknown (**INFERRED**: treat it as progressive enhancement).
- **Circumstance.** Section-title typing and slab underlines.

### 17. Sticky spine / split-screen chapter
- **What.** The 20vw spine stays pinned while its chapter's content scrolls past. It releases with a hard cut at the chapter boundary.
- **Examples.**
  - Codrops, "Sticky Grid Scroll: Building a Scroll-Driven Animated Grid" (Theo Plawinski, 2026-03-02): https://tympanus.net/codrops/2026/03/02/sticky-grid-scroll-building-a-scroll-driven-animated-grid/ (VERIFIED). It uses a 425vh block with a sticky stage and GSAP.
  - Codrops, "On-Scroll Animation Ideas for Sticky Sections" (2024-01-31): https://tympanus.net/codrops/2024/01/31/on-scroll-animation-ideas-for-sticky-sections/ (VERIFIED).
- **Technique.** Plain `position: sticky; top: 60px; height: calc(100svh - 60px)` on the spine column of a two-column grid. No GSAP, no pinning library. Leave out the Codrops grid choreography.
- **Cost.** 0KB JS.
- **Mobile / reduced motion.** On mobile the spine is a horizontal band per the spec, so it stays non-sticky; a sticky 56px band is an option. Reduced motion: N/A (no animation).
- **Fit: High.** P9: the spine is the site's "one memorable thing" (DESIGN-SPEC §1), and the key-art slab never leaves the frame.
- **Circumstance.** Story Acts 1–4 and Ship CH1–3.

### 18. Image-sequence scrubbing
- **What.** Scroll position picks a frame from a pre-rendered sequence drawn to a canvas (the Apple product-page trick).
- **Example.** GSAP helper "Scrub through a `<canvas>` image sequence": https://gsap.com/docs/v3/HelperFunctions/helpers/imageSequenceScrub (VERIFIED).
- **Technique.** Preload N WebP or AVIF frames and `drawImage` the frame for the current scroll fraction.
- **Cost.** Mainly weight: 60–150 frames would break the 1.2MB initial budget unless lazy-loaded.
- **Mobile / reduced motion.** Heavy on mobile data. Under reduced motion, a single frame.
- **Fit: Low.**
  - We hold **stills only**. Building a sequence would mean extracting trailer frames, and D1/D11 limit us to press-kit imagery; closed-alpha footage is banned.
  - Scroll scrubbing is also the "product page" cliché.
- **Circumstance.** None. One exception would be the seven vault panels shown as a stepped 7-frame "sequence", but that is just #14.

---

## D. Image and depth

### 19. Depth-map scan sweep
- **What.** A bright scan plane sweeps through an image by depth, like a scanner pass, with slight depth parallax.
- **Examples.**
  - Codrops, "WebGPU Scanning Effect with Depth Maps" (deadrabbbbit, 2025-03-31): https://tympanus.net/codrops/2025/03/31/webgpu-scanning-effect-with-depth-maps/, demo https://tympanus.net/Development/ScanEffect/ (VERIFIED). It runs on WebGPU via Three.js and R3F with TSL, and a scan uniform runs 0→1 against depth.
  - Codrops, "Relighting Images with Depth Maps and Three.js" (Dominik Fojcik, 2026-08-19): https://tympanus.net/codrops/2026/08/19/relighting-images-with-depth-maps-and-three-js/ (VERIFIED). It uses Depth Anything 3 for the maps.
- **Technique.** An image plus an estimated depth map; the shader compares depth with the scan position.
- **Cost.** High: Three.js plus WebGPU or a WebGL fallback, and a second texture per image. WebGPU is still missing on Firefox Linux and Android (gpuweb wiki, SEEN).
- **Mobile / reduced motion.** Weak on mobile. Under reduced motion, nothing.
- **Fit: Low.**
  - It modifies official images, and §3.6 is closed (D16 keeps bio art as-is).
  - Generating depth from Bungie key art is a derivative we'd have to log (guardrail 6).
  - The soft, eased glow sweep is off-grammar (M1).
  - The *idea* (SYS SCAN) is on-voice, but the spec's X5 sonar ring already covers it on the Recon hero.
- **Circumstance.** None. The X5 ring is the on-spec version.

### 20. 2.5D depth parallax from a single image
- **What.** The pointer tilts an image so near and far parts move at different rates.
- **Examples.** The same depth pipeline as #19. The 2019 Codrops "fake 3D" tutorial (SEEN) is the classic form.
- **Technique.** UV offset scaled by depth and pointer.
- **Cost.** Medium.
- **Mobile / reduced motion.** Gyro on mobile (needs a permission prompt). Under reduced motion, nothing.
- **Fit: Low.**
  - It is the soft, lerped, mouse-follow "premium" cliché.
  - It contradicts the hard-cut grammar (P15) and puts a distortion on official images (§3.6).
- **Circumstance.** None.

---

## E. Cursor as instrument

### 21. Rangefinder cursor (telemetry readout on plates)
- **What.** Over plates and heroes, the cursor becomes a 1px crosshair box with a live mono readout: position in % of the plate (`X 041.2 / Y 067.9`), a zero-padded bearing, and the plate's file ID and credit. It snaps to an 8px grid rather than easing.
- **Examples.**
  - The official site's bordered media cursor (07 §1.6, [MEASURED]): https://www.marathonthegame.com/.
  - Codrops, "How to Code a Crosshair Mouse Cursor with Distortion Hover Effect" (2021-05-26): https://tympanus.net/codrops/2021/05/26/how-to-code-a-crosshair-mouse-cursor-with-distortion-hover-effect/ (VERIFIED; older than the brief's window, used only for the crosshair mechanics; skip its distortion).
  - Osmo "Cursor Coordinates": https://www.osmo.supply/resource/cursor-coordinates (SEEN).
- **Technique.**
  - Use `pointermove`, with rAF writing `transform: translate()` rounded to 8px.
  - Text is written with `textContent` at most once per frame.
  - Show the cursor only for `(pointer: fine)`, and keep the system cursor for links.
- **Cost.** Under 1KB.
- **Mobile / reduced motion.** No cursor on mobile; the caption already carries the credit. Under reduced motion it is off (§8).
- **Fit: High.**
  - P10 (L-brackets, crosshair marks) and P11 (bearing and `±` readouts).
  - D17 (iii) already permits the media cursor over plates. This only gives it content.
- **Circumstance.** All plates and heroes; the Briefing four-act mosaic. Show the act's file ID.

### 22. Square inspection lens
- **What.** A square follows the pointer and shows a magnified view of the image beneath it, framed by L-brackets.
- **Example.** Codrops, "Building a Mouse-Following Square Lens Effect with Three.js and GLSL" (Tomoyuki Nakata, 2026-08-25): https://tympanus.net/codrops/2026/08/25/building-a-mouse-following-square-lens-effect-with-three-js-and-glsl/, demo https://tympanus.net/Tutorials/PointerSquareLensDistortion/ (VERIFIED). The original has a grayscale field, colour inside the square, a lens distortion, a radial RGB shift and smooth follow.
- **Technique.** Drop all of the original's shader work.
  - Use a CSS square with `background-image: <same src>`, `background-size: 200%` and `image-rendering: pixelated`, plus bracket corners and a `MAG 2.0×` label.
  - Movement is stepped as in #21.
  - No WebGL.
- **Cost.** Under 1KB JS for the CSS version. Nakata's original needs Three.js.
- **Mobile / reduced motion.** Off on mobile, or tap-to-place. Under reduced motion it is off.
- **Fit: Medium.**
  - The square and brackets match P10, and nearest-neighbour magnification reads as an instrument (P11).
  - The grayscale field and RGB-shift lens would be new image treatments **[SPEC CHANGE]**.
  - It competes with #21; pick one cursor per page.
- **Circumstance.** Ship vault panels, and the zone plates' hairline grid.

---

## F. Signal, ambience and sound

### 23. Slice-offset "signal fault" on the graphic layer (scanline-free)
- **What.** For 2 frames, a mark or wordmark splits into 2–4 horizontal bands, each offset sideways by ±2–8%, then snaps back. It is not a CRT scanline.
- **Examples.**
  - Official: the Bungie logo is "mirrored, slice-displaced" in the 2023 announce and the Cryo launch trailer (08 §3).
  - VFX-JS (Amagi, Codrops, 2025-01-20): https://tympanus.net/codrops/2025/01/20/vfx-js-webgl-effects-made-easy/ (VERIFIED). It applies WebGL shaders to DOM elements and has glitch presets. It is a WebGL dependency we don't need.
- **Technique.** Use 3 stacked copies of the SVG mark, each `clip-path: inset()` to a band, with `translate` keyframes at `steps(1)`. Run it for at most 2 frames, and no more than once per 3s (M2).
- **Cost.** 0KB JS.
- **Mobile / reduced motion.** Fine on mobile. Under reduced motion, never.
- **Fit: Medium.**
  - It is observed official vocabulary (P15), and on our own marks it touches no image (P1 graphic layer).
  - But 00 §12 excludes scanline effects, so it needs a sentence of ruling that "band offset ≠ scanline" **[SPEC CHANGE, small]**.
- **Circumstance.** The TC4 mark on the 404, alongside the scatter. Or one beat at the end of DECRYPT. Never on text people read.

### 24. Audio-reactive chrome, opt-in
- **What.** When the synthesised sound is on, one element shows its live level as an 8-step meter.
- **Examples.**
  - MDN AnalyserNode: https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode (VERIFIED).
  - Codrops, "Coding a 3D Audio Visualizer with Three.js, GSAP & Web Audio API" (Filip Zrnzevic, 2025-06-18): https://tympanus.net/codrops/2025/06/18/coding-a-3d-audio-visualizer-with-three-js-gsap-web-audio-api/ (VERIFIED). Its "anomaly detector" concept is on-voice, but its glowing gradient orb is everything to avoid. Reuse only the AnalyserNode wiring.
- **Technique.**
  - Tap the spec's WebAudio master bus (§9) with an `AnalyserNode`.
  - Each frame, read `getByteFrequencyData` and quantise to 8 levels.
  - Drive one element: a 1px-tall level bar in the top bar's sound toggle (`[ M ]`), or an 8-cell meter.
  - The rAF loop runs only while sound is on.
- **Cost.** About 1KB.
- **Mobile / reduced motion.** Fine on mobile. Under reduced motion the meter freezes at its last level; sound still works.
- **Fit: Medium-High.**
  - P15 (the sound is part of the identity) and P11 (meters as telemetry).
  - It would count as the viewport's ambient element (C9) only while sound plays, so on Ship and Cryo it must replace grain or the ring.
- **Circumstance.** The sound toggle. The Ship and Cryo ambient drone (§9).

### 25. Interactive Bayer field background
- **What.** A full-screen dither pattern that reacts to the pointer (ripples, density shifts).
- **Example.** The Codrops Bayer guide (#3), VERIFIED, with JetBrains Junie as its cited production use.
- **Technique.** A full-screen shader with a pointer uniform.
- **Cost.** A continuous rAF and GPU loop.
- **Mobile / reduced motion.** It drains battery on mobile. Under reduced motion, static.
- **Fit: Low.**
  - It is now a 2025 trend look (Framer sells several "dither reveal" components: https://www.framer.com/marketplace/components/dither-reveal/, SEEN). That works against "fresh" (P15).
  - Dither belongs to *transitions* only (§3.6 X2). A permanent dither field is decoration, which P10 says the marks replace.
- **Circumstance.** None. Possibly the 404 only, as the post-scatter rest state.

### 26. CSS `random()` for scatter and corruption
- **What.** Native per-element random values in CSS, used here to scatter blocks or pick glitch offsets without JS.
- **Examples.**
  - WebKit, "Rolling the Dice with CSS random()": https://webkit.org/blog/17285/rolling-the-dice-with-css-random (SEEN). Safari 26.2 shipped first; Chrome 156 is reported rolling out (SEEN).
  - MDN says it is not Baseline (SEEN).
- **Technique.** Write `translate: random(-40px, 40px) random(-40px, 40px)` per dithered block, with a JS fallback.
- **Cost.** 0KB JS where supported.
- **Mobile / reduced motion.** Under reduced motion, show the end state.
- **Fit: Medium.** It is a convenience, not a look: fine for the 404 scatter (§4.10) as progressive enhancement. Seeded JS randomness is more reproducible for QA **[INFERRED]**.
- **Circumstance.** The 404 scatter.

### 27. Persistent spine across same-template pages (named View Transition)
- **What.** (Corrected 2026-11-29: only zone and faction pages have a spine on both ends, so this applies to zone→zone and faction→faction only.) Moving zone→zone or faction→faction, the spine slab stays on screen. Its flood colour hard-cuts to the new subject, its name re-types, and only the content column dissolves.
- **Examples.** The cross-document docs (#1). Chrome's 2025 update covers `view-transition-class`, `match-element` auto-naming and Firefox 144 support for same-document transitions: https://developer.chrome.com/blog/view-transitions-in-2025 (VERIFIED).
- **Technique.**
  - Set `view-transition-name: spine` on the spine of both pages.
  - Override the default **opacity cross-fade** on `::view-transition-old(spine)` and `::view-transition-new(spine)` with `animation: none`, so the colour swap is a cut (M1).
  - Movement (geometry morph) may keep an ease, since eases are allowed for movement.
  - The content group gets the #1 dither.
- **Cost.** 0KB JS.
- **Mobile / reduced motion.** On mobile the spine band does the same. Under reduced motion, an instant swap.
- **Fit: High.** P6 ("one room, one hue": the room changes colour, the structure doesn't) and P9 (spine as constant). It makes intra-section browsing feel like flipping dossiers.
- **Circumstance.** Index → item and item → item within Zones, Shells and Factions. The full-viewport dither of §8 stays for cross-section jumps. **[SPEC CHANGE]**: §8 currently defines one page-change behaviour.

### 28. Houdini paint worklets / WebGPU (platform note, not an effect)
- **What.** Two platform features I looked at as possible engines for the effects above.
- **Status.**
  - **WebGPU** ships in Chrome, Safari 26, and Firefox 141 on Windows and 145 on Apple-silicon macOS. Linux and Android Firefox were still in progress (web.dev https://web.dev/blog/webgpu-supported-major-browsers, SEEN; gpuweb wiki, SEEN).
  - **CSS Paint API** (Houdini) remains Chromium-only **[INFERRED from long-standing status; not re-verified]**.
- **Fit: Low as engines.** Nothing on this list needs either. WebGL2 (or CSS masks) covers the dither, and static SVG covers the hatch and lattice (X4). Using WebGPU would add a fallback path for no visual gain.

---

## Fit summary

| # | Effect | Fit | Spec change? | Page circumstance |
|---|---|---|---|---|
| 1 | CSS Bayer dissolve on View Transitions | High | No (implements §8) | Page change |
| 2 | Raw-WebGL2 dither pass | High | No (implements X2) | Plates, zone toggle |
| 3 | Bayer-size sweep | High | No (X2 variant) | Ship DECRYPT, Reprint |
| 4 | Stepped bar/column mask | High (graphic) / Med (photo) | For photos | Spine reveal |
| 5 | Datamosh | Low | Yes, against 00 §12 | — |
| 6 | Pixel sort | Low | Yes | — |
| 7 | Outline → fill states | High | No | Exfil band, 404 |
| 8 | Glyph decode | High | No | DECRYPT, file IDs, Codex |
| 9 | `steps()` typewriter | High | No | Mono titles, terminals |
| 10 | Variable-width stem build | Med-High | Minor (§8 spine entrance) | Spine name, shell name |
| 11 | Fragmented assembly | High | No (motion, not treatment) | Shell name box |
| 12 | Shape-aware ASCII | Low-Med | Yes | Codex empty state at most |
| 13 | WebGL SDF type | Low | — | — |
| 14 | Stepped scroll-driven reveals | High | No | Zone numeral, timeline |
| 15 | Scroll telemetry counter | High | No | Spine meta strip |
| 16 | `animation-trigger` | Med-High | No | Title typing triggers |
| 17 | Sticky spine | High | No | Story, Ship |
| 18 | Image-sequence scrub | Low | — (assets) | — |
| 19 | Depth scan sweep | Low | Yes | — (X5 covers it) |
| 20 | 2.5D parallax | Low | Yes | — |
| 21 | Rangefinder cursor | High | No (extends §5.4) | Plates, heroes |
| 22 | Square inspection lens | Medium | CSS version: no | Vault panels |
| 23 | Slice-offset fault | Medium | Small ruling | 404 mark, DECRYPT end |
| 24 | Audio-reactive meter | Med-High | Note under C9 | Sound toggle, Ship/Cryo |
| 25 | Interactive Bayer field | Low | Yes | 404 rest state at most |
| 26 | CSS `random()` | Medium | No | 404 scatter |
| 27 | Persistent named spine | High | Yes (§8 second mode) | Within-section navigation |
| 28 | WebGPU / Houdini engines | Low | — | — |

---

## Effects to avoid for this site, and why

| Avoid | Why (ruling) |
|---|---|
| **Smooth-scroll hijacking** (Lenis, Locomotive, ScrollSmoother, inertial `scrub: 2`) | The official site uses only `scroll-behavior: smooth`, with no Lenis or ScrollTrigger found (07 §1.6, [MEASURED]). Inertia is "filmic" easing applied to the whole page, against P15's "cut, don't tween". Many 2026 Codrops demos (e.g. #4) ship Lenis by default, so strip it |
| **Fade-up-on-scroll** (opacity 0→1 with translateY on every block) | M1 bans opacity fades outright. It is the most generic motion on the web; the reel's "clip-path reveal" is the same idea with a mask |
| **Soft blobs, metaballs, fluid/liquid cursors, gooey filters** | P14 keeps organic forms inside official imagery only; our marks stay at 0/45/90°. Blur-based goo also breaks "no blur" (§3) |
| **Glassmorphism / `backdrop-filter: blur`** | P3: translucency only as a solid at reduced opacity, "never glassmorphism blur" |
| **Glowing gradient orbs, bloom, neon text-shadow** (e.g. the Codrops audio orb, #24) | P5: no gradients, no shadows; acid is a state colour, not a glow |
| **Lerped "magnetic" buttons and trailing elastic cursors** | Hover is colour inversion, never elevation or attraction (P15, 07 §1.6). Easing toward the pointer reads as toy-like UI |
| **Mouse-tilt cards, 3D product flips, depth parallax on everything** | Against P1: graphic surfaces stay flat. Distortion of official images is not on the §3.6 list |
| **RGB-split / chromatic aberration as a hover state or permanent filter** | X3 is ±2px for at most 200ms, on decrypt and page change only. Permanent RGB fringing is the stock cyberpunk look the copy rules ban |
| **CRT scanlines, screen curvature, vignette, VHS tracking noise** | 00 §12: scanline and mosaic are not used. Vignette is a gradient. These are retro clichés rather than Marathon's print/CAD artefacts (P10, P12) |
| **Animated error-diffusion dither** (Floyd–Steinberg, Atkinson in motion) | It shimmers frame to frame, and the observed official dissolves are ordered/threshold 1-bit (08 §3) **[INFERRED on the shimmer]** |
| **Round-particle disintegration, confetti, sparkles** | The official "death/lost data" look is square pixel scatter (08 §7). Round particles read as generic celebration FX |
| **Infinite logo marquees and auto-carousels** | One ambient element per viewport (C9). The Codex ticker is the single sanctioned marquee |
| **Typewriter or scramble on body copy** | Typing is for titles and terminals. Reading text must be readable immediately (§11 Accessibility: reading text ≥17px, essential info never animated away) |
| **Scramble charsets of katakana or random Unicode** | 00 open questions: katakana mixing is not confirmed in official art. Use the official corrupted-copy set (`~%^&*`) |
| **Synthwave / neon grid "hyperspace" visuals** | P15 and §9: the composers explicitly rejected synthwave. The reel's hyperspace tunnel belongs here |
| **Dense dot-matrix glyph fields** | 00 guardrail 1: the Antireal "glyph map" motif is banned. ASCII and glyph renders must not drift into it (#12) |
| **Heavy WebGL frameworks for one effect** (Three.js + postprocessing + R3F) | §13: JS ≤ 60KB gz in total, and D7: no framework. Port the 15-line shader core instead (#2) |

---

## Open questions

1. **#1 needs a prototype.**
   - Does `mask-image` with discrete tile swaps animate in steps on `::view-transition-*` in Chrome, Safari and Firefox?
   - Can X3 be done with an SVG filter on the snapshot?

   Both are untested **INFERRED** claims.
2. **#27 needs a ruling.** It adds a second page-change mode alongside the full-viewport dither of §8.
3. **#23 needs a ruling.** Is band offset on our own marks distinct from the excluded "scanline"?
4. **`animation-trigger` shipping status** (#16) beyond the Chrome 145 announcement is unverified.
5. **Not done here: game-site motion teardown.** Arc Raiders, Death Stranding 2, Riot and Hoyoverse sites were reachable, but their motion is in JS bundles. Analysing it would need a browser capture session, which was out of scope.
6. **Awwwards evidence is thin.** Awwwards refused fetches. "ASTRODITHER" (Site of the Day, May 2026, Robert Borghesi) and "Igloo Inc" (Site of the Year 2024, Abeto with Bureaux) appeared in search listings only (SEEN) and are not used as sources.
