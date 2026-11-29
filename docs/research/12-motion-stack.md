# 12: Motion stack, browser support, library cost and a 60KB architecture

Researched 2026-11-29. This informs DESIGN-SPEC v1.5 §3.5, §3.6, §8, §11, §13 and §14. It does not change them.

**Labels.**
- **VERIFIED** means checked today against a primary source: MDN browser-compat-data (BCD) 8.1.11 (built 2026-11-26), web-features 3.48.0 (2026-11-26), vendor release notes or blogs, library source read in `node_modules`, or a byte count I measured.
- **INFERRED** means my engineering judgement or background knowledge that I did not re-check today. Treat INFERRED rows as hypotheses to test, using §6.

---

## 0. Headline findings

1. **The native platform now covers most of this list without a library.** VERIFIED:
   - Scroll-driven animations became Baseline on 2026-10-27, when Firefox 159 shipped them.
   - Cross-document View Transitions arrive in Firefox 162 on 2026-12-08, joining Chrome 126+ and Safari 18.2+.
   - `@property` and the Navigation API are both Baseline.
2. **HTML-in-canvas shipped to stable in Chrome 157 on 2026-11-03, but only in Chromium.** Its API was renamed in Chrome 155. VERIFIED: three.js r187's `HTMLTexture` still calls the pre-155 names (`layoutsubtree`, `texElementImage2D`, `copyElementImageToTexture`). INFERRED: it therefore probably does nothing on Chrome stable. PixiJS 8.23 handles both the old and new names.
3. **No general 3D or 2D engine fits the 60KB budget.** Measured min+gz sizes:
   - three.js minimal: 132KB.
   - PixiJS minimal: 177KB.
   - Rapier's wasm alone: 1.17MB, about the whole 1.2MB initial-weight budget.

   These do fit: OGL tree-shaken (14.5KB), motion/mini (3.3KB), anime.js `waapi` (4.8KB), Lenis (6.1KB), matter.js (27KB, lazy only). A hand-rolled WebGL2 core is the right base. For scale, Pavel Dobryakov's complete fluid simulation minifies to 9.2KB gz.
4. **Spec conflict.** Most of the candidate effects break DESIGN-SPEC v1.5 as written:
   - §3.6 is a closed list of treatments ("Nothing outside this table may be applied").
   - M1 calls for stepped states and hard cuts.
   - C9 allows one ambient element per viewport.
   - C10 limits geometry to 0°, 45° and 90°.
   - D1 and D16 keep official art primary and shown as-is.

   §5 separates the effects the spec already sanctions (X2 dither, the Decrypt scramble, View Transitions, clip-path wipes) from those that need an amendment first. I edited nothing.

---

## 1. Browser support today (2026-11-29)

Current releases per BCD: Chrome 158 (2026-11-17), Firefox 161 (2026-11-24; 162 is in beta and ships 2026-12-08), Safari 27.2 (2026-10-26; 27.3 is in beta, notes dated 2026-11-16).

| Feature | Chrome / Edge | Firefox | Safari (macOS / iOS) | Status | Label / source |
|---|---|---|---|---|---|
| `animation-timeline: scroll()` / `view()`, `animation-range`, `scroll-timeline`, `view-timeline` | 115 | **159** (2026-10-27) | 26 | **Baseline Newly available, 2026-10-27** | VERIFIED: BCD; web-features `scroll-driven-animations` baseline_low_date 2026-10-27; MDN Firefox 159 notes; web.dev "New to the web platform in October" |
| `timeline-scope` | 116 | 159 | 26 | same | VERIFIED: BCD |
| SDA **threaded/accelerated** | Off the main thread for compositor properties (`transform`, `opacity`) | — | Since **26.4**, for `transform`, individual transforms, `opacity`, `filter`, `backdrop-filter`. From **27.3 beta**, also `steps()` and `linear()` easings, `offset`, and composed animations | Safari ≤27.2 does **not** accelerate `steps()` animations. That matters for M1's stepped motion | VERIFIED: Safari 27.3 beta release notes (190761783); Chrome SDA docs (2023-05-05) say "running off the main thread" |
| Same-document View Transitions (`startViewTransition`) | 111 | 144 | 18 | Baseline 2025-10-14 | VERIFIED: BCD / web-features |
| **Cross-document View Transitions** (`@view-transition { navigation: auto }`, `pageswap`, `pagereveal`) | 126 (`pagereveal` 123) | **162, ships 2026-12-08**, enabled on all channels | 18.2 (`pageswap` partial) | Not Baseline today. Becomes Baseline Newly available on 2026-12-08 | VERIFIED: BCD; MDN Firefox 162 notes ("Cross-document view transitions are now enabled by default on all channels", bug 2088945). Bugzilla meta-bug 1860854 is still open, so some sub-features may lag (VERIFIED, 2026-11-19) |
| `view-transition-class` | 125 | 144 | 18.2 | — | VERIFIED: BCD |
| **HTML-in-canvas** (`<canvas content="drawable">`, the `drawable` child attribute, `drawElementImage()`, `texElementSubImage2D()`, `GPUQueue.drawElementImageToTexture()`, the `paint` event, `requestPaint()`, `updateElementGeometry()`, `captureElementImage()`, `ElementImage`) | **Shipped in 157 stable** (stable 2026-11-03; blog 2026-10-26). Edge 157 per BCD | No | No | Chromium-only; BCD flags it `experimental`, `standard_track:false` | VERIFIED: developer.chrome.com/blog/html-in-canvas (2026-10-26); BCD (chrome 157). The earlier origin trial ran Chrome 148–150 and was extended to 160 (Chrome blog "HTML-in-Canvas updates"). Renamed in **Chrome 155**: `layoutsubtree` → `content="drawable"`; `drawElementImage()` now returns void; `texElementImage2D` → `texElementSubImage2D`; `copyElementImageToTexture` → `drawElementImageToTexture`. In 3D contexts the page must call `updateElementGeometry()` to keep hit-testing and accessibility boxes in sync |
| WebGPU | Windows, macOS, ChromeOS since 113. Linux since 144 (Intel Gen12+ only). Android since 121 | Windows since 141. macOS Tahoe on Apple silicon since 145, older macOS on Apple silicon since 147. **No Intel Mac, no Linux, no Android** | 26 (macOS, iOS, iPadOS, visionOS) | Not Baseline | VERIFIED: BCD notes on `api.GPU`; gpuweb Implementation-Status wiki (edited 2026-05-28). Android 12+ with Qualcomm/ARM GPUs: web.dev (2025-11) |
| `@property` / `CSS.registerProperty` | 85 / 78 | 128 | 16.4 | Baseline 2024-07-09 | VERIFIED: BCD / web-features |
| `clip-path` animation | Animates; **paint per frame on the main thread** | Firefox moved clip-path animation to the compositor in Fx93 | Paints per frame (INFERRED) | Chromium's `CompositeClipPathAnimation` work existed as of early 2026; I found no shipped milestone | VERIFIED: Mozilla bug 1718701; Chromium commits and the "slated" blog. Chromium's current default is **unverified**, so budget clip-path as a main-thread paint (INFERRED) |
| `mask-image` (unprefixed) | 120 | 53 | 15.4 | Baseline | VERIFIED: BCD |
| OffscreenCanvas + `transferControlToOffscreen` | 69 | 105 | 16.4 | Baseline Widely available (2025-09-27) | VERIFIED: BCD / web-features |
| `webgl2` context on OffscreenCanvas (workers) | 69 | 105 | **17** | — | VERIFIED: BCD |
| `transferToImageBitmap` + `ImageBitmapRenderingContext` | 69 / 66 | 105 / 46 | 16.4 / 11.1 | Baseline | VERIFIED: BCD |
| `prefers-reduced-motion` | 74 | 63 | 10.1 | Baseline Widely available | VERIFIED: BCD |
| `prefers-reduced-transparency` | 118 | Behind a pref (`layout.css.prefers-reduced-transparency.enabled`) | **No** | Chromium-only | VERIFIED: BCD |
| Navigation API (`window.navigation`, `NavigateEvent`) | 102 | 147 | 26.2 | Baseline 2026-01-13 | VERIFIED: BCD / web-features |
| `navigator.deviceMemory`, `connection.saveData`, `getBattery()` | Yes | No (battery was removed in 52) | No | Chromium-only | VERIFIED: BCD |
| `navigator.hardwareConcurrency` | 37 | 48 | 15.4 | All engines (Safari may clamp the value, INFERRED) | VERIFIED: BCD |
| `requestIdleCallback` | 47 | 55 | **No** (Technology Preview, behind a flag) | Fall back to `setTimeout` | VERIFIED: BCD |
| `scheduler.yield()` | 129 | 142 | No | — | VERIFIED: BCD |
| Long Animation Frames (LoAF) | 123 | No | No | Chromium-only, so a test tool | VERIFIED: BCD |
| Event Timing (INP field data) | 76 | 89 | 26.2 | — | VERIFIED: BCD |
| `KHR_parallel_shader_compile` | 76 | No | 14.1 | — | VERIFIED: BCD |

**Consequences for the build.**
- §8 says the page change "uses View Transitions, with an on-load fallback". That now holds in all three engines from 2026-12-08. Firefox ≤161 users get the fallback. VERIFIED.
- Scroll-driven CSS can be the default way to do scroll-linked motion. A small IntersectionObserver fallback covers browsers older than the support baseline. The fallback snaps to the end state, which M1 allows. INFERRED.
- WebGPU is not a viable sole target: it is missing on Firefox for Android, Linux and Intel Macs. VERIFIED. Use **WebGL2 only**. Nothing on the candidate list needs compute shaders at this scale; 100k points is easy in WebGL2. INFERRED.

---

## 2. Library sizes and licences

**Method.**
- Library versions are `npm view` latest on 2026-11-29.
- Each library was installed into a scratchpad (not the project) and bundled with esbuild 0.28.2 (`--bundle --minify --format=esm`) from a one-line entry that imports exactly what's named in the table.
- Each bundle was compressed with `gzip -9` and with brotli.
- "Full" means `import * as`. "Min" means a realistic named-import set, which shows how well the library tree-shakes.
- Results were cross-checked against the vendor's shipped `.min.js` where one exists, and agree within 2%. All sizes VERIFIED by measurement.

| Library | Version (published) | Licence | Import measured | min | **gz** | br |
|---|---|---|---|---|---|---|
| three.js | 0.187.0 (2026-10-30) | MIT | full `three` | 749KB | **190KB** | 156KB |
| three.js | — | — | minimal: WebGLRenderer, Scene, OrthographicCamera, Mesh, PlaneGeometry, ShaderMaterial, WebGLRenderTarget, Vector2 | 532KB | **132KB** | 109KB |
| three.js | — | — | points set: Points, BufferGeometry, BufferAttribute, PerspectiveCamera, TextureLoader | 536KB | **133KB** | 110KB |
| three.js | — | — | `three/webgpu` full | 1118KB | **305KB** | 247KB |
| OGL | 1.0.11 (2025-01) | Unlicense | full | 133KB | 39KB | 33KB |
| OGL | — | — | Renderer, Program, Mesh, Triangle, Texture, RenderTarget | 53KB | **14.5KB** | 12.3KB |
| regl | 2.1.1 (2024-11) | MIT | default (cannot be tree-shaken) | 123KB | **41KB** | 36KB |
| twgl.js | 7.0.0 (2025-07) | MIT | full | 81KB | 24.7KB | 21KB |
| twgl.js | — | — | 8 core functions | 57KB | **17KB** | 14.7KB |
| PixiJS | 8.23.0 (2026-11-27) | MIT | full | 994KB | 283KB | 228KB |
| PixiJS | — | — | Application, Sprite, Assets, Filter | 605KB | **177KB** | 147KB |
| GSAP core | 3.15.1 (2026-11-11) | GSAP "Standard no-charge" licence (not OSI) | `gsap` | 71KB | **27.7KB** | 25.2KB |
| GSAP + ScrollTrigger | — | — | — | 116KB | **45.3KB** | 40.8KB |
| GSAP + ScrollTrigger + SplitText | — | — | — | 123KB | **48.4KB** | 43.6KB |
| GSAP SplitText alone | — | — | — | 7.7KB | 3.6KB | 3.2KB |
| Lenis | 1.3.29 (2026-11-27) | MIT | default | 21.6KB | **6.1KB** | 5.5KB |
| Motion (motion.dev) | 14.14.0 (2026-11-13) | MIT | `animate` (hybrid engine) | 72KB | **26.4KB** | 24.2KB |
| Motion | — | — | `animate, scroll, inView, stagger` | 80KB | 29.6KB | 27.1KB |
| Motion | — | — | `motion/mini` `animate` (WAAPI only) | 8.6KB | **3.3KB** | 3.0KB |
| anime.js | 4.5.0 (2026-11-02) | MIT | full | 123KB | 42.9KB | 38KB |
| anime.js | — | — | `animate` (JS engine) | 32KB | **12.7KB** | 11.6KB |
| anime.js | — | — | `waapi` | 11KB | **4.8KB** | 4.4KB |
| anime.js | — | — | `animate, createTimeline, onScroll, splitText, stagger` | 59KB | 22.6KB | 20.6KB |
| Rapier 3D | 0.21.0 (2026-09-25) | Apache-2.0 | `rapier_wasm3d_bg.wasm` (raw 3.08MB) | — | **1,169KB** | 852KB |
| Rapier 3D compat (wasm inlined as base64) | — | — | default | 4.33MB | 1,652KB | 1,195KB |
| Rapier 2D compat | — | — | default | 3.40MB | 1,288KB | 945KB |
| matter.js | 0.20.0 (2024-06, no release since) | MIT | default (cannot be tree-shaken) | 86KB | **27.5KB** | 24.2KB |
| cannon-es | 0.20.0 (2022-08, no release since) | MIT | full | 124KB | **35.8KB** | 30.7KB |
| Theatre.js core | 0.7.2 (2024-05, no release since) | **Apache-2.0** (core); **AGPL-3.0-only** (`@theatre/studio`) | `getProject, types` | 107KB | **35.2KB** | 31KB |
| *Reference*: WebGL-Fluid-Simulation `script.js` (PavelDoGreat, raw WebGL) | master | MIT (INFERRED) | whole file, minified | 38KB | **9.2KB** | — |
| *Reference*: this repo's `js/dither.js` | — | — | as is | 11KB | **3.9KB** | — |

**Licence notes.**
- **GSAP.**
  - Since the Webflow acquisition, every plugin (SplitText, ScrollTrigger, MorphSVG and the rest) is free, including for commercial use, under the "Standard 'no charge' licence". The licence is effective 2025-04-30 and was last modified 2025-05-30. VERIFIED: gsap.com/standard-license and webflow.com/blog/gsap-becomes-free.
  - It is **not open source**. It prohibits use in "tools that allow users to build visual animations without code" that compete with Webflow. It forbids removing branding. Webflow "may terminate this GSAP License … in its discretion" and may modify it at any time. VERIFIED: licence text.
  - A non-commercial fan site falls inside "Permitted Uses". VERIFIED reading; not legal advice.
  - Its weight (45KB for ScrollTrigger) duplicates native scroll-driven animations, which are now Baseline. Not recommended. INFERRED.
- **Theatre.js.** The studio is AGPL, but it is an authoring tool and never needs to ship. The core is Apache-2.0. It has had no release for 2.5 years. VERIFIED: npm.
- **cannon-es and matter.js** are unmaintained: no npm release since 2022 and 2024 respectively. VERIFIED.
- **three.js and HTML-in-canvas.**
  - VERIFIED: r187's `WebGLTextures.js` checks `'texElementImage2D' in _gl` and sets `layoutsubtree`, and `WebGPUTextureUtils.js` uses `copyElementImageToTexture`. These are the pre-Chrome-155 names.
  - INFERRED: on Chrome 157 stable, `HTMLTexture` silently stays empty until three.js updates.
  - VERIFIED: PixiJS 8.23 `HTMLSource` sets both `content="drawable"` and `layoutsubtree`, and tries `drawElementImageToTexture` before `copyElementImageToTexture`.

---

## 3. Architecture under the 60KB budget

### 3.1 Starting point (VERIFIED, measured)

| Page graph | Modules | gz |
|---|---|---|
| `index.html` | `main.js` + `data.js` + `dither.js` | **15.2KB** |
| `runners/*.html` | `runner.js` + `runners-data.js` + `figure.js` + `dither.js` | **21.2KB**. `figure.js` (6.2KB) is retired by §14 |

**No-JS today.** The runner pages generated by `tools/gen-pages.mjs` render nothing without JavaScript; their `<noscript>` says "needs JavaScript". The §14 rebuild should emit static HTML for all content, and every effect below assumes it does.

### 3.2 Split the budget into three tiers

The single "JS ≤ 60KB gz" line in §13 can't tell "blocks first paint" apart from "an opt-in toy that loads after LCP". Proposed amendment to §13 (INFERRED recommendation):

| Tier | What | Budget (gz, per page) | Loads when | Counts toward |
|---|---|---|---|---|
| **Core** | Router and Navigation API hooks; the View Transition fallback; type, Decrypt and scramble; media cursor; intro; ticker; memory and sound stubs; the capability probe; a hand-rolled `fx-core`, loaded **only if** a page declares an effect | **≤ 30KB target, ≤ 60KB hard** (the existing budget) | `<script type="module">`, deferred | Initial weight (1.2MB) and JS 60KB |
| **Enhancement** | One feature module per page: X2 shader, fluid, particles, physics, HTML-in-canvas lab | **≤ 40KB JS** each. **At most one heavy WebGL module active per viewport** (it falls under C9 when it is ambient) | `import()` after LCP **and** `load` **and** idle (`requestIdleCallback`, falling back to `setTimeout` 200ms on Safari), and only if the gates in §3.4 pass | A new "post-LCP JS ≤ 40KB" line, plus a new **effect-asset** line (textures, sequences) **≤ 600KB, fetched after LCP**. Neither counts toward the initial 1.2MB |
| **Never** | Rapier (≥ 1.17MB wasm); PixiJS (≥ 177KB); three.js (≥ 132KB minimal, 305KB WebGPU); Theatre studio (AGPL, authoring only); GSAP (non-OSI licence, duplicates native SDA); Lenis (smooth scroll fights M1 hard cuts and native scroll a11y; native SDA doesn't need it); regl (41KB, can't be tree-shaken) | — | — | — |

**Fallback libraries.** If hand-rolling proves too slow to build, OGL tree-shaken (14.5KB) fits the enhancement tier. For 2D physics, matter.js (27.5KB) fits too. A rotation-locked verlet solver of about 1.5KB is enough for square marks, and keeps rotation within C10's angles. INFERRED size.

### 3.3 `fx-core`: a single shared WebGL2 context (INFERRED design, all APIs VERIFIED Baseline)

**The problem.**
- A single `position: fixed` full-viewport canvas over the page lags DOM scrolling by a frame, because scrolling is composited off-thread while the canvas redraws on the main thread. That's why such sites add Lenis. INFERRED.
- One context per effect hits Chrome's live-context cap of about 16, and duplicates textures and shader compiles. INFERRED.

**Recommended pattern: one context, many sinks.**

```
fx-core (≈3–5KB gz, INFERRED; for scale, the whole fluid sim is 9.2KB gz)
 ├─ ctx: one OffscreenCanvas(w,h).getContext('webgl2', {antialias:false, alpha:true, premultipliedAlpha:true, powerPreference:'low-power'})
 │       (main thread by default; move it to a Worker for fluid and particles, see below)
 ├─ program cache (KHR_parallel_shader_compile where present; compile in idle, never during LCP)
 ├─ fullscreen triangle (no VBO, uses gl_VertexID)
 ├─ ping-pong FBO helper (fluid, dither feedback)
 ├─ texture cache: each texture comes from the already-decoded <img> (img.decode() → texImage2D).
 │       Never fetch a second copy of the hero.
 ├─ sinks: each effect element owns a <canvas> with getContext('bitmaprenderer').
 │       Per frame: resize the shared canvas to the sink's CSS box × DPR cap → draw →
 │       transferToImageBitmap() → sink.transferFromImageBitmap(bmp).
 │       The sink is in normal flow, so it scrolls with the DOM with no lag.
 ├─ scheduler: one rAF loop; ticks only sinks that are visible and active (IntersectionObserver);
 │       a per-effect fps cap; stops entirely when nothing is active
 └─ loss: on webglcontextlost, every sink falls back to its static <img>; restore lazily
```

- **Rules (INFERRED).**
  - The `<img>` hero stays in the DOM and stays the LCP element. VERIFIED: web.dev LCP counts `<img>`, but not canvas, and excludes opacity:0 elements in Chromium. So never set the hero to `opacity:0` before the effect is ready.
  - The sink covers the image with a **hard cut** (M1) once its first frame is ready.
- **Worker variant.**
  - For the fluid cursor and 100k particles, `transferControlToOffscreen()` hands the sink to a Worker running its own context. Worker WebGL2 needs Safari 17+, VERIFIED.
  - Pointer input goes to the worker over `postMessage` as packed `Float32Array`s. The main thread then does nothing per frame, which protects INP.
  - The price is a second context, so keep the shared core for everything else.

### 3.4 Gating (INFERRED policy; API availability VERIFIED, §1)

Compute the gates once, about 1ms, in the core, and cache them in `sessionStorage` (with try/catch):

```js
const mm = (q) => matchMedia(q).matches;
const tier = (() => {
  if (mm('(prefers-reduced-motion: reduce)')) return 0;    // M3 / §8: everything instant, no canvas created
  if (navigator.connection?.saveData) return 0;            // Chromium only
  if (!('OffscreenCanvas' in self)) return 0;              // Baseline since Safari 16.4
  let t = 2;
  if ((navigator.deviceMemory ?? 8) < 4) t--;              // Chromium only; others default high
  if ((navigator.hardwareConcurrency ?? 8) < 4) t--;
  if (mm('(pointer: coarse)') || innerWidth < 768) t = Math.min(t, 1); // the media cursor is off here anyway (§5.4)
  return t;                                                // 0 none · 1 light (CSS + X2 only) · 2 full
})();
const lessTransparency = mm('(prefers-reduced-transparency: reduce)'); // Chromium only: drop X1 overlay blend and glass layers
```

- **GPU probe, tier 2 only, after load in idle.**
  - Create the shared context.
  - Read `MAX_TEXTURE_SIZE`.
  - Optionally read `WEBGL_debug_renderer_info`. Firefox and Safari return masked strings such as "Apple GPU", so treat it as a hint only. INFERRED.
  - Time 20 frames of the real X2 dither shader at 512² with `gl.finish()` bracketing.
  - **p75 > 4ms → tier 1.**
  - This avoids `detect-gpu` (v5.0.70, last published 2025-02, ~980KB unpacked, fetches benchmark tables). VERIFIED: npm.
- **Battery: don't use it.** `getBattery()` is Chromium-only and a fingerprinting surface. VERIFIED / INFERRED.
- **Runtime governor.** Keep a rolling frame time.
  - If p75 > 20ms for 2s, step down: DPR → 1, then 30fps, then the static fallback.
  - Never step back up within the same page view, to avoid oscillation.
- **No-JS.**
  - All content is static HTML.
  - Scroll-driven CSS sits inside `@supports (animation-timeline: view())` **and** `@media (prefers-reduced-motion: no-preference)`.
  - Without SDA or JS, elements render in their end state. M1 already allows an instant swap.
- **Reduced motion.**
  - No canvas is created at all.
  - `@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }`
  - `document.getAnimations()` should be empty after settle; §6 tests this.

### 3.5 Frame-budget rules (INFERRED; derived from INP ≤ 200ms and a 16.7ms frame)

| Rule | Value |
|---|---|
| Main-thread effect work | ≤ 4ms per frame on a mid-range phone with 4× CPU throttle. Zero long tasks over 50ms caused by effects |
| Pause | IntersectionObserver with `rootMargin: '10%'`. Pause on `visibilitychange` (hidden), on `pagehide`, and while a View Transition runs (`document.activeViewTransition` or the transition's `finished` promise) |
| DPR cap | `min(devicePixelRatio, 1.5)` on desktop; 1 on coarse pointers. The dither look *wants* low resolution: render at ¼–½ res and upscale with `image-rendering: pixelated`, as `dither.js` already does |
| fps caps | X1 grain 12fps (spec); ambient shaders 30fps; pointer-driven effects 60fps on desktop, 30fps on coarse pointers or tier 1 |
| Input | `pointermove` listeners are passive and only write to a typed array. The rAF loop consumes it. No layout reads in handlers. Cache `getBoundingClientRect` on IntersectionObserver and resize events, not every frame |
| Shader compile | Never before LCP. Use `KHR_parallel_shader_compile` (not in Firefox) and poll `COMPLETION_STATUS_KHR` across frames |
| Memory | Sinks ≤ 2048² × DPR. Free textures on `pagehide`. Release the context when no effects are left on the page |
| CSS | Animate only `transform`, `opacity` and `filter` on the scroll timeline. VERIFIED: Safari ≤27.2 doesn't accelerate `steps()`; INFERRED: so test stepped SDA there. Budget `clip-path` animations as main-thread paints: keep the clipped element small, or use `contain: paint` |

---

## 4. Per-effect cost sheet (INFERRED unless a number is marked measured)

| Effect | Cheapest correct technique | JS gz (est.) | Assets | Engines |
|---|---|---|---|---|
| Bayer dither dissolve (= **X2**) | A GLSL port of `dither.js`'s 8×8 matrix in `fx-core`. For the page change: pure CSS on `::view-transition-old/new(root)` with 8 discrete `mask-image` keyframes (8 tiny 1-bit 8×8 PNG data URIs, `mask-size: 32px`, pixelated) | 0 for the CSS path; ~1KB for the shader | ~1KB | All (VT from Fx162) |
| Chromatic offset (= **X3**) during VT | `filter` on VT pseudo-elements. Whether `url(#svg-filter)` works on pseudo-elements in every engine is **unverified**, so test before relying on it | 0 | 0 | Test |
| Text scramble (= **Decrypt**, 3×60ms) | Existing `main.js` glyph code | ≤ 1KB | — | All |
| Clip-path reveals on scroll | `animation-timeline: view()` + `clip-path: inset()/polygon()` with `steps(n)` (M1) | 0 | — | Baseline 2026-10-27 |
| CSS 3D cylinder carousel | `transform-style: preserve-3d`, rotateY per item, `scroll()` timeline or buttons. It must stay a real `<ul>` with keyboard focus | 0–1KB | Uses existing images | All |
| Image tunnel | CSS `perspective` + `translateZ` on a `scroll()` timeline | 0 | Existing images, lazy | All |
| Scripted multi-cursor "build" | WAAPI keyframes on absolutely positioned cursor boxes. Runs once per trigger; looping makes it ambient (C9) | ~1–2KB | — | All |
| View Transitions page change | `@view-transition`, `pageswap`/`pagereveal`, `<link rel="expect" blocking="render">`. VERIFIED: MDN | ~0.5KB | — | Chrome 126, Safari 18.2, Fx162 |
| Fluid-sim cursor reveal | Worker + OffscreenCanvas; sim at ¼ res; final pass Bayer-quantised | ~8–10KB (reference sim measured at 9.2KB) | — | WebGL2, all |
| GPU particle disintegration (~100k) | `gl.drawArrays(POINTS)` with positions from `gl_VertexID` + an image texture. No vertex buffers | ~3KB | Image already decoded | WebGL2, all |
| Scroll-warped images | Subdivided plane in the vertex shader, scroll velocity as a uniform, in a sink canvas | ~2KB | — | WebGL2 |
| Depth-map 2.5D parallax | 2-texture fragment shader | ~1.5KB | **+1 depth map per image** (≈ 30–60KB AVIF each) | WebGL2 |
| Scroll-scrubbed product turn | Prefer an **all-intra / short-GOP video scrubbed via `currentTime`**, or an image sequence. 60 frames × ~35KB AVIF ≈ 2.1MB, which breaks the post-LCP asset line. Use 24–36 frames and preload them progressively | ~1.5KB | 0.6–2MB | All |
| Physics objects | Rotation-locked verlet (~1.5KB); matter.js 27.5KB (measured) if needed; **never Rapier** (1.17MB wasm, measured) | 1.5–28KB | — | All |
| 3D flythrough via HTML-in-canvas | Raw WebGL2 `texElementSubImage2D` + `paint` event + `updateElementGeometry()`. **Chromium-only**, feature-detected; the DOM page is the fallback for everyone else. Don't use three r187 `HTMLTexture` (stale API names) | ~4KB | — | Chrome / Edge 157+ only |

---

## 5. Fit against DESIGN-SPEC v1.5 (read the spec; not edited)

| Effect | Verdict | Rules involved |
|---|---|---|
| Bayer dither dissolve | **Already sanctioned.** It is X2 | §3.6 X2: only on plates entering or leaving, page change ≤ 500ms over text, and the 404 scatter |
| Text scramble | **Sanctioned** as Decrypt | §8: 3 × 60ms, with X3 |
| View Transitions page change | **Sanctioned** | §8 |
| Clip-path reveals | **Sanctioned pattern** (the intro bar wipe; the Bishop 45° cut) if stepped | M1, C10 (45° cuts only) |
| Multi-cursor build | Allowed as motion if it runs on a trigger, not on a loop | C9, M2 |
| Cylinder carousel, image tunnel | Allowed as motion (not a treatment), but they use eased 3D movement | M1 allows eases for movement; D16 says bio art is shown as-is; perspective distortion of bio art is arguably not "as-is" |
| Fluid cursor reveal | **Needs an amendment** | It isn't in the closed §3.6 list; C10 says organic shapes appear only inside official images; it collides with the media cursor (§5.4, D17 iii) |
| Particle disintegration | **Needs an amendment** (or re-express it as X2, which already does "plates leaving") | §3.6 |
| Scroll-warped images | **Conflicts** | §3.6, D1, D16 |
| Depth-map parallax | **Conflicts**. It also creates derived assets from official art that need manifest entries | §3.6, D16, §12 manifests |
| Scroll-scrubbed 3D turn | **Only with official turntable footage**. No official 3D models; in-game assets are banned | D1, D11, the memory "official imagery, never procedural figures" |
| Physics objects | Needs an amendment. Rotation must stay locked to 0°, 45° or 90° | C10 |
| HTML-in-canvas flythrough | Lab or experimental page only: Chromium-only, with a11y risk in 3D | §11 |

---

## 6. Testing (Playwright 1.65.1, Lighthouse 13.6.0, LHCI 0.16.1, all VERIFIED: npm 2026-11-29)

**What the tools give you (VERIFIED: playwright.dev).**
- `page.emulateMedia({ reducedMotion: 'reduce' | 'no-preference', contrast, forcedColors, colorScheme })`. There is **no reduced-transparency option**.
- `page.clock.install()` fakes `Date`, timers, `requestAnimationFrame`, `requestIdleCallback`, `performance` and `Event.timeStamp`. Whether it affects CSS animations is not documented; assume not (INFERRED).
- Lighthouse removed `budgets` in 12.x (#15950, GitHub releases). Lighthouse 13 (2025-10-10) moved diagnostics to insight audits, and scoring is unchanged.

**Per-effect harness (INFERRED design).**

1. **Frame-time probe.** `addInitScript` installs a rAF recorder (`window.__ft = []`) plus a LoAF observer (Chromium) and an Event Timing observer for an INP proxy. Then drive the effect for 3s with a scripted `mouse.move` path or `mouse.wheel` steps, and assert:
   - p95 frame interval ≤ 20ms (desktop) or ≤ 34ms (with a 30fps cap);
   - fewer than 2% of frames over 1.5× budget;
   - no LoAF with `blockingDuration` > 50ms attributed to `fx-*` scripts;
   - event duration ≤ 200ms.
2. **CPU throttling (Chromium).**
   ```js
   const cdp = await page.context().newCDPSession(page);
   await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
   ```
   Repeat probe 1 under it. Headless Chromium falls back to software GL, so GPU-bound numbers are only good for *relative* regressions. Take absolute numbers headed or on a real device. INFERRED.
3. **Stepped screenshots.**
   - **CSS/WAAPI.** Do `document.getAnimations().forEach(a => { a.pause(); a.currentTime = t; })` at t = 0, 25, 50, 75, 100% of the duration. Scroll-driven animations ignore time, so set `scrollTop` to the `animation-range` stops instead.
   - **WebGL.** Expose `?fxclock=manual` → `window.__fx.step(ms)` in test builds, then step and screenshot the sink. Pixel-diff against a baseline with a tolerance, and also assert *non-blank*, for example by sampling the variance of `readPixels`.
   - **View Transitions.** Pause them via `document.getAnimations()` during `::view-transition`.
4. **Reduced motion.** Under `emulateMedia({ reducedMotion: 'reduce' })`, assert:
   - `document.querySelectorAll('canvas[data-fx]').length === 0`;
   - `getAnimations()` is empty 100ms after load;
   - typed text is complete;
   - navigation has no VT (`pagereveal` → `e.viewTransition === null`).
5. **Reduced transparency (Chromium).** CDP `Emulation.setEmulatedMedia({ features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }] })`. INFERRED: I believe Chromium accepts this feature name, but I haven't verified it.
6. **Capability gates.** Use `addInitScript` to override `navigator.deviceMemory`, `hardwareConcurrency` and `connection.saveData`, then assert that the tier-0/1 paths load no `fx-*` module (check `page.on('request')`).
7. **No-JS.** `browser.newContext({ javaScriptEnabled: false })`. Assert that headings, images and body text are visible, then screenshot.
8. **Context loss.** `gl.getExtension('WEBGL_lose_context').loseContext()`. Assert that the sink is hidden and the `<img>` is visible.
9. **Weight and timing budgets.**
   - Lighthouse budgets are gone, so budget in Playwright. `page.on('response')` sums `content-length` (or the CDP `Network.loadingFinished` `encodedDataLength`) per resource type. Split at the LCP timestamp from a `PerformanceObserver('largest-contentful-paint')`.
   - Assert: initial ≤ 1.2MB; core JS ≤ 60KB gz; post-LCP JS ≤ 40KB; effect assets ≤ 600KB.
   - Run `@lhci/cli` assertions on `largest-contentful-paint` ≤ 2500, `cumulative-layout-shift` ≤ 0.05 and `total-blocking-time`, with the mobile preset.
   - INP needs a user flow, which Lighthouse timespan mode or the Playwright Event Timing probe can provide.
   - Whether `resource-summary` still exists as an assertable audit in LH13 is **unverified**; it isn't on the 13.0 removed list.

---

## Sources (accessed 2026-11-29)

- MDN browser-compat-data 8.1.11, `data.json` via jsdelivr (build 2026-11-26); web-features 3.48.0 (2026-11-26).
- MDN, Firefox 159 release notes (2026-10-27): https://developer.mozilla.org/en-US/Firefox/Releases/159
- MDN, Firefox 162 release notes (beta; ships 2026-12-08): https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162
- web.dev, New to the web platform in October 2026: https://web.dev/blog/web-platform-10-2026
- Mozilla dev-platform, Intent to Ship: Scroll-driven Animations (2026-09-25): https://groups.google.com/a/mozilla.org/g/dev-platform/c/uLZPrpA5Ic0
- Bugzilla 1860854 (cross-document VT meta, still NEW, updated ~2026-11-19): https://bugzilla.mozilla.org/show_bug.cgi?id=1860854
- Safari 27.3 Beta Release Notes (2026-11-16): https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes
- Chrome, HTML-in-Canvas in Chrome 157 (2026-10-26): https://developer.chrome.com/blog/html-in-canvas
- Chrome, HTML-in-Canvas updates (renames in 150 and 155; OT extended to 160): https://developer.chrome.com/blog/html-in-canvas-ot-changes
- Chrome, HTML-in-canvas docs: https://developer.chrome.com/docs/web-platform/html-in-canvas
- Chrome, Scroll-driven animations (2023-05-05): https://developer.chrome.com/docs/css-ui/scroll-driven-animations
- Chrome, hardware-accelerated animations (clip-path "slated"): https://developer.chrome.com/blog/hardware-accelerated-animations
- Mozilla bug 1718701 (clip-path on the compositor): https://bugzilla.mozilla.org/show_bug.cgi?id=1718701
- gpuweb Implementation Status (edited 2026-05-28): https://github.com/gpuweb/gpuweb/wiki/Implementation-Status
- web.dev, WebGPU supported in major browsers (2025-11): https://web.dev/blog/webgpu-supported-major-browsers
- web.dev, LCP (updated 2025-09-04): https://web.dev/articles/lcp
- MDN, Using the View Transition API: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using
- GSAP Standard Licence (effective 2025-04-30, modified 2025-05-30): https://gsap.com/standard-license/ ; Webflow, GSAP becomes free: https://webflow.com/blog/gsap-becomes-free
- Playwright Page API and Clock: https://playwright.dev/docs/api/class-page , https://playwright.dev/docs/clock
- Lighthouse 13.0 (2025-10-10): https://developer.chrome.com/blog/lighthouse-13-0 ; Lighthouse releases (budgets removed, #15950): https://github.com/GoogleChrome/lighthouse/releases
- npm registry metadata (`npm view`, 2026-11-29) for every library listed. Sizes measured locally with esbuild 0.28.2 and gzip -9 / brotli.
- PavelDoGreat/WebGL-Fluid-Simulation `script.js`: https://github.com/PavelDoGreat/WebGL-Fluid-Simulation
