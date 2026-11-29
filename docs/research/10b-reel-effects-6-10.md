# 10b: Reel teardown, effects 6 to 10

Reel: Charles Liu, "10 website effects that don't feel like AI slop", Instagram, 2026-11-28. This file covers effects 6 to 10 only.
Research date: 2026-11-29. Method: live visits in a Playwright browser (`performance.getEntriesByType('resource')`, window globals, computed styles, and stepped scroll/hover sampling), plus a read of the shipped bundles. I grepped the bundles for identifiers and did not reuse their code. All code sketches below are my own.
Tags: **[V]** = verified, with the source given inline. **[I]** = inferred (my reading, not proven).
Screenshots are in `research/sources/reel/teardown/` with the prefix `10b-*.jpg`.

## Attribution summary

| # | Effect | Live site | Status |
|---|---|---|---|
| 6 | 3D can flip + label swap | https://manayerbamate.com/ (home hero + flavour slider) | **[V]** Three.js r141 canvas, GLTF can, 4 label textures. Screenshot `10b-mana-hero-500.jpg` |
| 7 | Hyperspace tunnel | **https://joshpuckett.me/** (footer). Not jhey.dev, offbrand.studio or joelcalifa.com | **[V]** Screenshot `10b-puckett-tunnel-8000.jpg`. The bundle registers a scene `id:"wormhole"` |
| 8 | Slit clip reveal | https://www.metalab.com/ (title "Metalab \| We make interfaces") and `/work/*` case studies | **[V]** SVG `<clipPath><rect>` starting at 0 px tall/wide, and a `MaskReveal` component on case pages. Correction: on the homepage the reveal fires on **hover/click** of the case-study pills, not on scroll. The scroll reveal is on case-study pages |
| 9 | Cylinder carousel | **https://outpacestudios.com/** (confirmed: "The design & technology studio", Ghost/Heyclicky/Graphify/Parameter cards) | **[V]** Three.js r187 **WebGPU** canvas `.orbit-canvas` plus CSS-3D DOM labels. Screenshots `10b-outpace-0.jpg`, `10b-outpace-scrolled.jpg` |
| 10 | Agent cursors build the page | Sahir Veerancheri. Site **not reachable** | **NOT VERIFIED**: see section 10. Analysed on a live clone of the pattern instead |

Side note: `offbrand.studio` returns NXDOMAIN, so the caption domain is wrong. The studio is OFF+BRAND. (Glasgow), but I did not find its domain [I]. It is not the tunnel site either way.

---

## 6. 3D product flip (MANA yerba maté)

### What ships [V]
- Shopify theme. A single `assets/global.js` (296 KB over the wire, 1.13 MB decoded) bundles **Three.js r141** (`window.__THREE__ = "141"`), **GSAP + ScrollTrigger** (58 hits), **Lenis** and **lottie-web** (`bodymovin` strings). One WebGL2 canvas sits in `.mainCanvas`.
- Assets:
  - `MANA_canettes__v5_WEBGL.gltf`: 16 KB JSON plus a 704 KB `.bin`, loaded with GLTFLoader.
  - `MANA_hdr.hdr`: 425 KB, loaded with RGBELoader and set as `scene.environment`.
  - Per-flavour label colour maps: `MANA_canette_{pamp,hibiscus,tropical,melon_mint}…png`, 295 to 403 KB each, about 1.3 MB in total.
  - A roughness/metal map and a top normal map.
  - The material is MeshPhysical with clearcoat (194 hits).
  - Renderer settings: ACESFilmic tone mapping, sRGB output, DPR capped at 2.
- **A real 3D model with a texture swap. It is not an image sequence.** The label mesh is `canGeometry.children[1]`, and the code assigns `children[1].material.map = textureX`.
- Three swap paths appear in the code:
  1. **Flavour arrows (the reel's "label changes mid-turn")**. A GSAP timeline spins `rotation.y` to 0.3 turn (`power2.in`, 0.3 s) and then on to the full turn (`elastic.out`, 1.3 s). `gsap.delayedCall(0.3, …)` swaps the map at the moment of peak angular velocity, so motion blur hides the cut. The can also yoyos on x.
  2. **Scroll**. A ScrollTrigger timeline on `.c-HomeHero--part1` with `scrub:true` tumbles the group (`x: 1.12π, y: -π, z: -π`), dollies `position.z` and raises the camera. On `.sectionCercle` a second tween scrubs `rotation.y` through 2π.
  3. **Wheel accumulator** on another template. Every 700 px of accumulated `deltaY` it calls `changeTexture()`, which cycles the map and recolours the background through `data-fond`. Rotation is then `distScroll/1000 + t·3`. I did not identify which page uses this.
- Flowers: Lottie JSON per flavour (`lottie_pamp_1…`, 27 to 320 KB decoded each), plus DOM PNG elements that ScrollTrigger scrubs outwards (`.step3 .gauche/.droite`, x ±50%, rotation ±20°).
- Degradation:
  - Desktop gating is `window.innerWidth > 600`. Below that the scroll tumble is skipped.
  - The bundle contains **no `prefers-reduced-motion`** string (0 hits).
  - I found no WebGL-absent fallback [I: canvas stays blank].

### Cost [V sizes / I runtime]
About 2.9 MB before the Lottie files (JS, HDR, mesh, 4 PNG labels). The continuous `renderer.render` sits on the `gsap.ticker` [V: `gsapWithCSS.ticker.add(this.animate)`], so it keeps rendering while idle [I]. The fill-rate cost on a phone is moderate. The main costs are 4 uncompressed PNG textures, which should be KTX2/WebP, and the 425 KB HDR, which could be a small prefiltered env map [I].

### Recipe A: WebGL (Three.js + GSAP), swap the label when it faces away
```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector('#can');
const r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
r.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
cam.position.z = 8; scene.add(new THREE.HemisphereLight(0xffffff, 0x333344, 2.2));
const tl = new THREE.TextureLoader();
const labels = ['/l/a.webp', '/l/b.webp', '/l/c.webp'].map(u => {
  const t = tl.load(u); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; return t; });
const { scene: can } = await new GLTFLoader().loadAsync('/can.glb');
const label = can.getObjectByName('Label'); scene.add(can);
const fit = () => { const { clientWidth: w, clientHeight: h } = canvas;
  r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); draw(); };
let shown = 0; const s = { turn: 0 };
function draw() {
  can.rotation.y = s.turn * Math.PI * 2;          // 1 full turn per flavour
  const i = Math.round(s.turn);                   // flips at x.5 = label on far side
  if (i !== shown) { label.material.map = labels[i]; shown = i; }
  r.render(scene, cam);                           // render on demand only
}
addEventListener('resize', fit); fit();
if (!rm) gsap.to(s, { turn: labels.length - 1, ease: 'none', onUpdate: draw,
  scrollTrigger: { trigger: '#flavours', start: 'top top', end: '+=300%', pin: true, scrub: 0.6 } });
// reduced motion: buttons set s.turn = i; draw();  (no spin, instant swap)
```
Key point: rounding `turn` switches the map at half turns. At that moment the label points away from the camera, so the swap never shows. Unlike Mana's time-based `delayedCall`, it also survives reverse scrolling.

### Recipe B: CSS-only "can" (no WebGL fallback, or the whole effect)
24 vertical strips form a prism. Each strip shows its slice of the label. A discrete `background-image` keyframe swaps the label at 50%, which is when the front strips face away.
```css
.can{--n:24;--w:220px;--r:calc(var(--w)/(2*tan(180deg/var(--n))));
  width:var(--w);height:380px;position:relative;transform-style:preserve-3d;
  animation:spin linear both;animation-timeline:view();animation-range:contain 0% contain 100%}
.can i{position:absolute;inset:0 auto 0 calc(50% - var(--w)/var(--n)/2);width:calc(var(--w)/var(--n));
  --k:calc(sibling-index() - 1);
  transform:rotateY(calc(var(--k)*360deg/var(--n))) translateZ(var(--r));
  background:url(a.webp) calc(var(--k)*-100%) 0/calc(var(--n)*100%) 100%;
  animation:label steps(1) both;animation-timeline:view();animation-range:contain 0% contain 100%}
@keyframes spin{to{transform:rotateY(-1turn)}}
@keyframes label{50%,100%{background-image:url(b.webp)}}
@media (prefers-reduced-motion:reduce){.can,.can i{animation:none}}
```
(The markup is `<div class="can" role="img" aria-label="MANA Pamplemousse can">` followed by 24 `<i></i>`. Without `sibling-index()`, set `style="--k:N"` inline.)

### Support (late 2026) [V, MDN BCD]
- Scroll-driven animations (`animation-timeline`, `view-timeline`, `animation-range`): Chrome 115, Safari 26, Firefox 159.
- `sibling-index()`: Chrome 138, Safari 26.2, Firefox 154.
- `tan()`: Chrome 111, Safari 15.4, Firefox 108.
- WebGL2 is effectively universal.

### Accessibility
- Spinning, tumbling objects are a vestibular trigger, and Mana ships no reduced-motion path.
- The label is the product information, so put the flavour name and ingredients in real text, not only in the texture.
- An elastic overshoot spin on every click is attention-grabbing. Keep it under 1 s and never autoplay it in a loop.
- Arrow buttons need `aria-label` and should announce the new flavour (`aria-live="polite"`).

### Similar or better
- **More Nutrition**, Awwwards SOTD 3 Nov 2025: 3D product animation, including a mobile-specific version (https://www.awwwards.com/inspiration/3d-product-animation-on-mobile-more-nutrition). It is better here because it treats mobile as a first-class case, where Mana drops the effect below 600 px [V that the mobile element exists; quality I].
- **La Revoltosa** soda rebrand case study (https://www.awwwards.com/la-revoltosa-rebooting-a-70-year-old-spanish-soda-brand-for-the-scroll-generation.html): WebGL for all 3D on a custom WordPress build. It documents the scroll choreography [V from the search summary].
- **Codrops "On-Scroll Folding 3D Cardboard Box"** (https://tympanus.net/codrops/2022/12/13/how-to-code-an-on-scroll-folding-3d-cardboard-box-animation-with-three-js-and-gsap): the canonical tutorial for binding a GLTF/Three object to a scrubbed ScrollTrigger. Use it to learn the pattern. **Codrops "Cinematic 3D Scroll Experiences with GSAP"** (2025-11-19, https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/) applies a canvas-generated texture to a cylinder, which is a cheaper way to build labels than shipping 4 PNGs.

---

## 7. Hyperspace tunnel ("Wormhole"), joshpuckett.me

### What ships [V]
- Next.js (Turbopack chunks) with **Three.js r182** (canvas `data-engine="three.js r182"`, 1666×818 at DPR 1.25).
- The tunnel lives in the page footer. `.DqitNa_footer` is **23,224 px tall**. Inside it, `.DqitNa_stage` is `position: sticky`, one viewport tall, and holds the canvas. Total page height is 25,319 px.
- The bundle (`0fsn2ro4owpwe.js`) registers a scene preset:
  - `id:"wormhole", name:"Wormhole"`, with the hint *"scroll to fly in and back out · scroll sideways to spin · squish or spin the lemon"*.
  - A config of `[default, min, max, step]` tuples: `columns:[20,…]`, `rows:[60,…]`, `tunnel:[52,…]`, `throat`, `tube`, `depth`, `power`, `rim`, `taper`, `ripple`, `twist`, `spin`, `fov:[50,…]`, `background:"#000000"`, and about 40 more. The tuple shape suggests a tuning panel; he publishes "DialKit", a floating parameter panel [I that this is the link].
- Geometry is **procedural, not a cylinder**:
  - The tunnel is a funnel whose radius profile is exponential: `-g·exp(-power·t)`, with an optional taper and a sinusoidal "ripple".
  - Ring spacing is solved with a **4th-order Runge-Kutta** integration and a binary-search inverse, so tiles keep equal arc length as the throat narrows.
  - The instance count is capped near 1,200 (`min(rows, tunnel+1, floor(1200/columns))` × columns).
  - The bundle contains `InstancedMesh`, `ShaderMaterial` (`uMap`, `uHasMap`, `uLight` uniforms), `DataArrayTexture` and `VideoTexture` [V present; exact use I].
- Media library: `/gallery-studio-library/process/manifest.json` lists **100 clips**, each with `src`, `hd`, `poster`, `start`, `width`, `height` and `duration`.
  - About 100 WebP posters at 0 to 10 KB each are fetched.
  - The MP4s come from Vercel Blob with a `#t=` start fragment. For each tile the code builds `{texture, aspect, kind:"image"|"video"}`, and an **HD** variant loads on focus.
  - Tiles are `focusable`, and paused videos are unloaded (`removeAttribute('src'); load()`).
- Input map: `interaction:{drag:"scroll", wheel:"scroll2d"}`.
  - Vertical scroll moves the camera along the tunnel, in and back out (a `swoop`/`linger`/`finish` path with a `heading` curve).
  - Horizontal wheel or drag spins the tunnel.
  - A 3D lemon at the end can be squished or spun with pointer and pinch.
- Reduced motion:
  - The site checks it for View-Transition page swaps and highlight animations, and inside the lemon gesture.
  - With `reducedMotion: 'reduce'` emulated, **the tunnel still renders and scrolls** (canvas present, page still 25 k px) [V].

### Cost [V sizes / I runtime]
- JS: three-related chunks of about 361 + 329 + 161 KB decoded, plus app code.
- Media: posters about 300 KB in total. Video costs bandwidth only near focus.
- GPU: one instanced draw for ~1,200 quads plus video uploads. That is cheap in draw calls, but heavy fill at full-screen DPR 1.25 [I].
- On mobile, 23 k px of scroll is a long trip, and drag is remapped to scroll [V `drag:"scroll"`].

### Core algorithm (plain cylinder version, my words)
- Tile i: `col = i % C`, `row = ⌊i / C⌋`, `θ = 2π·col/C + twist·row`, `z = −row·gap`.
- Position: `(R cos θ, R sin θ, z)`, with the quad's normal pointing at the axis.
- `camera.z = −progress · depth`, where `progress` is the sticky section's scroll progress.
- Fade tiles by distance (fog) and recycle rows that pass behind the camera for an infinite version.
- Textures: one atlas or `DataArrayTexture` layer per tile, plus a per-instance `layer` attribute. Upgrade the nearest tiles to `VideoTexture`.

### Recipe: CSS-only tunnel (fine up to ~100 cards; no WebGL)
```html
<section class="hole"><div class="stage"><div class="tube">
  <!-- 10 rings × 10 slots: <a href="/lore/x" style="--ring:R;--slot:S"><img alt="…" src="…"></a> -->
</div></div></section>
```
```css
.hole{height:600vh;view-timeline:--hole block}
.stage{position:sticky;top:0;height:100vh;overflow:hidden;perspective:700px;contain:strict;background:#000}
.tube{position:absolute;inset:50% auto auto 50%;transform-style:preserve-3d;
  animation:fly linear both;animation-timeline:--hole;animation-range:contain}
.tube a{position:absolute;width:240px;height:150px;margin:-75px -120px;
  transform:translateZ(calc(var(--ring)*-420px)) rotateZ(calc(var(--slot)*36deg))
            translateY(-360px) rotateX(-90deg)}          /* lay card on the wall, facing the axis */
.tube img{width:100%;height:100%;object-fit:cover}
@keyframes fly{to{transform:translateZ(4000px) rotateZ(60deg)}}   /* camera "flies" = tube moves toward viewer */
@media (prefers-reduced-motion:reduce){
  .hole{height:auto}.stage{position:static;perspective:none;contain:none}
  .tube{position:static;animation:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
  .tube a{position:static;transform:none;margin:0;width:auto;height:auto}}
```
Notes on this recipe:
- [I] Flip the sign of `rotateX` if you see card backs.
- Engines cull elements that pass behind the perspective origin. Add a `mask-image` radial fade on `.stage` to hide pop-in.
- Above ~150 cards, or with video, use WebGL with InstancedMesh as described above.
- No-WebGL fallback for the WebGL version: this CSS tunnel, or the reduced-motion grid.

### Support [V, MDN BCD]
- Scroll-driven animations: Chrome 115, Safari 26, Firefox 159.
- 3D transforms: universal.
- `backface-visibility`: Safari 15.4 unprefixed.

### Accessibility
- **Vection.** Forward flight plus rotation through 23 k px of scroll is one of the strongest vestibular triggers on the web, and the site does not gate it on reduced motion [V].
- Scroll-jacking: horizontal wheel input repurposed as spin [V].
- A canvas offers nothing to screen readers. Puckett marks tiles `focusable` [V], but each tile should also map to a real link list.
- Autoplaying video wall: provide pause control (WCAG 2.2.2).

### Similar or better
- **Codrops "Infinite Tubes with Three.js"** (2017, https://tympanus.net/Development/InfiniteTubes/): the classic spline-tube fly-through. It runs the camera along a curved path, which feels more "hyperspace" than a straight cylinder.
- **Codrops "Scroll-Driven 3D Image Tube with R3F"**, Matis Dené, 2026-02-17 (Codrops hub, author page https://tympanus.net/codrops/hub/author/matisdene/): the same image-wall tube in React Three Fiber, scroll-driven, as a tutorial. It is the easiest one to adapt [V listing; content I].
- **"Data Tunnel"**, Sabo Sugi, 2026-01-11 (https://codepen.io/sabosugi/full/azZmLoB), and **Akella "Hollow"**, Codevember 2026 (https://akella.github.io/codevember-2026/7/): shader tunnels with no image tiles. They are lighter and suit a Marathon-style signal or void aesthetic [V listed on Codrops tag "tunnel"].
- The Framer marketplace has a "Wormhole" component and a "3D Tunnel Grid" (https://www.framer.com/marketplace/components/wormhole/). They are no-code, with less control.
- What makes Puckett's version better than all of these: the RK4 equal-arc-length funnel (tiles don't smear at the throat), real video tiles with HD-on-focus, and the reversible "fly in and back out" path.

---

## 8. Clip-path slit reveal (Metalab)

### What ships [V]
- Next.js pages router. Globals `gsapVersions`/`_gsap` (GSAP) and `lenisVersion` (Lenis).
- **Homepage** (`/`, title "Metalab | We make interfaces"):
  - The document is only one viewport tall (654 px), so there is no page scroll.
  - Each case study has a `.CaseStudyPreview_transitionImageFullContainer` with `clip-path: url(#mask<slug><rand>)`. The SVG `<clipPath>` holds one `<rect>` that starts **as a slit**, e.g. `width:337px; height:0px` or `height:327px; width:0px`.
  - On **hover** of a pill (Robinhood, Nike…), the rect grows to `height:360px` at a scattered position. Screenshot `10b-metalab-hover.jpg`.
  - On **click**, it expands to the full frame (`width:1289px; height:637px`, with `opacity`/`visibility: inherit`, which is GSAP autoAlpha's signature), then routes to `/work/robinhood`. It is a shared-element page transition.
  - Wheel input on the homepage changed nothing.
- **Case-study pages**: about 15 `.MaskReveal_MaskReveal` media containers per page, each starting at `clip-path: polygon(0 0,100% 0,100% 0%,0 0%)`, a zero-height line at the top. Each becomes `…100% 100%, 0 100%` once its top passes roughly 75% of the viewport. My samples jumped straight from 0% to 100%, which points to a **time-based tween fired on enter, not a scrubbed animation** [I; rAF was throttled in headless].
- So the reel's "grows as you scroll" is either the case-page MaskReveal or the reel's own phrasing [I].

### Cost
Negligible JS beyond GSAP and Lenis. Animating `clip-path` (and SVG rect attributes) **repaints each frame** in most engines, unlike transform or opacity [I]. It is fine for 1 to 3 simultaneous reveals. Avoid it on large videos.

### Recipe: native scroll-driven (scrubbed) plus trigger-once fallback
```css
.reveal{clip-path:inset(50% 0 50% 0)}                     /* horizontal slit; use inset(0 50%) for vertical */
.reveal img{scale:1.2}
@supports (animation-timeline:view()){
  .reveal{animation:open linear both;animation-timeline:view();animation-range:entry 15% cover 45%}
  .reveal img{animation:settle linear both;animation-timeline:view();animation-range:entry 15% cover 45%}}
@keyframes open{to{clip-path:inset(0 0 0 0 round 0)}}
@keyframes settle{to{scale:1}}
.reveal.in{clip-path:inset(0);transition:clip-path .9s cubic-bezier(.7,0,.2,1)}
.reveal.in img{scale:1;transition:scale 1.2s cubic-bezier(.2,.7,.2,1)}
@media (prefers-reduced-motion:reduce){.reveal,.reveal img{animation:none!important;transition:none!important;clip-path:none;scale:1}}
```
```js
if (!CSS.supports('animation-timeline: view()')) {             // Metalab-style "fire once"
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting &&
    (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -25% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}
```
Two native options exist for the other variants:
- **Page-transition slit (homepage)**: same-document View Transitions. Give the thumbnail and the case hero the same `view-transition-name`, then animate `::view-transition-new(hero)` from `clip-path: inset(50% 0)` to `inset(0)`. Use cross-document `@view-transition { navigation: auto; }` for MPA routing.
- **CSS scroll-*triggered* (fire-once) animations**: the `timeline-trigger` family. It is Chrome 146 only [V BCD], so keep the IntersectionObserver path.

### Support [V]
- `clip-path` basic shapes: universal (Chrome 55, Safari 9.1, Firefox 3.5, per BCD). caniuse marks Chrome and Safari "partial", for `url()` on HTML.
- Scroll-driven animations: Chrome 115, Safari 26, Firefox 159.
- Same-document View Transitions: Chrome 111, Safari 18.0, Firefox 144 (caniuse).
- Cross-document View Transitions: Chrome 126, Safari 18.2; Firefox partial in caniuse, while BCD lists `@view-transition` at Firefox 162.

### Accessibility
- Low risk.
- Do not let clipped images hide content that is needed (an alt is still exposed).
- Avoid revealing text by clipping alone. If the reveal fails, content stays invisible, so default to visible when there is no JS or no support.
- Hover-only reveals (Metalab home) give nothing to touch or keyboard users unless focus triggers them too. Bind `:focus-visible` as well.

### Similar or better
- **Codrops "Fullscreen Clip Animation"** (2023, http://tympanus.net/Development/FullscreenClipEffect/) and **"Grid To Full Preview"** (2025-05-27, https://tympanus.net/Tutorials/GridToFullPreview): the slit-to-fullscreen page-transition pattern, with source code.
- **"ScrollTrigger GSAP Horizontal Clip Path"**, Moussa Mamadou, 2025-02-09 (https://codepen.io/moussamamadou/full/XJWrMEx): the scrubbed version, closest to the reel's wording.
- **Codrops "Experimental On-Scroll Text Animations with SVG Clip-Path"** (2024, https://tympanus.net/Development/TextClipScroll) and **"GSAP EaseReverse Clip Menu"** (2026-04-22, https://tympanus.net/Development/EaseReverseClipMenu): richer shapes than a rectangle. A slanted or segmented slit would suit a Marathon HUD look.

---

## 9. Cylinder carousel (Outpace Studios)

### What ships [V]
- Next.js (Turbopack). The hero ring is `.hero-ring` and contains a `UL aria-label="Case studies"` with 12 `.ring-tag` items: Ghost, Heyclicky, Graphify, Parameter, Beacon, Akai by Deel… repeated.
- **Hybrid renderer**:
  - The card images and videos are drawn on a canvas (`.orbit-canvas`) by an `OrbitThree` class running **Three.js r187 `WebGPURenderer`**, which falls back to WebGL2 (`forceWebGL` when `requestAdapter` fails).
  - If there is no GPU at all, an `Orbit2D` **canvas-2D** renderer draws the ring. The console strings are "the GPU renderer failed, canvas 2D takes it" and "the browser gives this page no GPU, so canvas 2D draws the ring".
- **Truly bent cards.** The geometry is a custom triangle strip from a shared layout module. The TSL node material computes `sin()` and `cos()` of an angle derived from the vertex's x, so each card wraps onto the cylinder in the vertex stage [V that sin/cos are applied to x-derived values; exact formula I]. CSS 3D cannot bend; it only gives flat facets.
- The **labels and captions are DOM** (`.ring-tags`, `perspective: 1584px`, children `preserve-3d` with `matrix3d`). They are positioned to match the GL ring, so the text stays crisp and selectable.
- **Scroll drives rotation**: with the wheel, `scrollY` going from 6439 to 7039 changed every ring-tag matrix. `drag: e => scrollBy(0, -e)` means dragging the ring scrolls the page. `repeat: true` makes it infinite.
- Card media: `thumb-1920.*.mp4` per case. An IntersectionObserver plays and pauses them, and the code also pauses on `visibilitychange` and on **`prefers-reduced-motion: reduce`** (0 videos playing under emulated reduce).
- Clicking a panel runs a shared-element transition to the case page (`onPanel` → push). Meta/Ctrl+click opens a new tab.

### Cost [V sizes]
- JS: one chunk of 854 KB decoded (three/webgpu + TSL) plus 348 KB, lazily imported for the renderer.
- Video: 5 MP4 thumbs.
- GPU: tiny (12 strips), but video decode is the real cost on mobile.

### Recipe: CSS-only ring (flat facets), scroll-driven
```html
<section class="ring-wrap"><div class="ring-stage">
  <ul class="ring" aria-label="Lore archive" style="--n:8">
    <li><a href="/lore/tau-ceti"><img src="…" alt="Tau Ceti IV survey"><span>Tau Ceti IV</span></a></li>
    <!-- …8 items -->
  </ul></div></section>
```
```css
.ring-wrap{height:400vh;view-timeline:--ring block}
.ring-stage{position:sticky;top:0;height:100vh;display:grid;place-items:center;perspective:1600px;overflow:hidden}
.ring{--w:min(36vw,480px);--step:calc(360deg/var(--n));
  --r:calc(var(--w)/2/tan(var(--step)/2) + 24px);                 /* gap-free radius */
  position:relative;width:var(--w);aspect-ratio:16/10;margin:0;padding:0;list-style:none;
  transform-style:preserve-3d;animation:turn linear both;animation-timeline:--ring;animation-range:contain}
.ring li{position:absolute;inset:0;backface-visibility:hidden;
  transform:rotateY(calc(var(--step)*(sibling-index() - 1))) translateZ(var(--r))}
.ring img{width:100%;height:100%;object-fit:cover;border-radius:12px}
@keyframes turn{
  from{transform:translateZ(calc(-1*var(--r))) rotateY(0)}
  to  {transform:translateZ(calc(-1*var(--r))) rotateY(calc(var(--step) - 1turn))}}
.ring a:focus-visible{outline:3px solid #c8ff00;outline-offset:4px}
@media (prefers-reduced-motion:reduce){
  .ring-wrap{height:auto}.ring-stage{position:static;perspective:none}
  .ring{animation:none;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;width:100%;gap:16px}
  .ring li{position:static;transform:none;flex:0 0 70%;scroll-snap-align:center}}
```
To make the cards actually curved:
- In CSS, split each card into k slices. Each slice gets `rotateY(base + j·step/k) translateZ(r)` and `background-position` offsets, the same trick as recipe 6B.
- In WebGL, use a vertex shader on a segmented plane: `a = uAngle + pos.x / uR; p = vec3(sin(a)·uR, pos.y, cos(a)·uR − uR)`. Run CSS 3D labels in sync, as Outpace does.

### Support [V, MDN BCD]
- `tan()`: Chrome 111, Safari 15.4, Firefox 108.
- `sibling-index()`: Chrome 138, Safari 26.2, Firefox 154. Fall back to inline `--i`.
- Scroll-driven animations: Chrome 115, Safari 26, Firefox 159.
- **WebGPU** (`GPU`): Chrome 113, partial before 144; Safari 26; Firefox 141 on Windows, partial (macOS Apple-silicon from 145); caniuse adds iOS Safari 26. Ship a WebGL2 fallback, as Outpace does.

### Accessibility
- Outpace does this well. The list is a real `<ul aria-label>`, the tags are DOM text, and video pauses under reduced motion.
- Remaining risks:
  - Rotation keeps going under reduced motion.
  - Back-facing cards are still in the tab order, so focus can land on an invisible card. Scroll the focused card to the front, or `inert` the back half.
  - Mirrored text appears if `backface-visibility` is omitted.
  - Drag remapped to page scroll can surprise users.

### Similar or better
- **Codrops "On-Scroll 3D Carousel"** (2025-05-07, https://tympanus.net/Development/3DCarousel) and **"Experimental CSS-Only Carousels with Scroll-Driven Animations"** (2024-01-24, http://tympanus.net/Development/ScrollCarousel/): the second is pure CSS, the closest match to the recipe above.
- **Codrops "R3F Experimental Carousels"** (2025-11-26, https://tympanus.net/Tutorials/R3FExperimentalCarousels) and **"Infinite 3D Gradient Carousel"** (2025-11-11, https://tympanus.net/Tutorials/3DGradientCarousel/): curved WebGL ring variants with source.
- **"DomGL Cloth"** (Codrops demo, 2026-11-17, https://tympanus.net/Demos/ClothCarousel/): cards that physically bend like cloth, a step past rigid cylinder bending.
- **"3D Carousel"**, Thibaut Lefrançois (2026-06-06, https://3d-carousel.thibaut-lefrancois.com/).
- What makes Outpace better: the tiered fallback (WebGPU → WebGL2 → canvas2D), DOM labels over GL media, and the reduced-motion video policy. It is the reference to copy.

---

## 10. Agentic build, many AI-agent cursors (Sahir Veerancheri)

### Attribution: NOT VERIFIED
- Sahir Veerancheri's site is **https://saai.pro/** ("Sahir Veerancheri — AI & Autonomous Systems Architect" in search indexes; GitHub `sahi-hub` lists `blog: https://saai.pro`) [V].
- On 2026-11-29 **`saai.pro` fails DNSSEC validation** (Cloudflare DoH: SERVFAIL, "DNSKEY Missing no SEP matching the DS"). Fetching with checking disabled resolves to 2.57.91.92, but HTTPS fails the handshake and HTTP serves a **"Your domain is expired"** parking page [V]. The Wayback Machine has only 301/403 captures.
- No GitHub repo of his matches. The Behance profile (behance.net/sahirveeranc) returns 403 to fetchers.
- So I could not see the "PORTFOLIO / Hello, I'm SAHIR" page. It may have been on saai.pro before it lapsed [I].
- The pattern is now widespread: several Nov 2026 GitHub portfolios copy it, e.g. "a site that a swarm of cursors builds as you scroll", "Rebuild the portfolio as a page assembled live by agent cursors" [V, GitHub]. I analysed a reachable clone.

### Reference implementation observed [V]: https://portfolio-muhammad-sharjeel.vercel.app/
- Astro with GSAP (`gsapVersions`), about 110 KB of JS in total. Screenshots: `10b-cursors-variant.jpg`, `10b-cursors-variant-build.jpg`, `10b-cursors-variant-later.jpg`.
- A gate screen ("The swarm is ready to build this page", with "Enter with sound" and "Enter without sound" buttons; the status line is `aria-live="polite"`) satisfies the autoplay-audio policy and gives consent before the motion starts.
- The cursors are drawn on **one fixed `<canvas aria-hidden="true">` with `pointer-events:none`**, not as DOM nodes. Each carries a role label ("review", "implement", "verify"). Design-tool props sell the "being built" fiction: rulers, I-beam text carets, resize handles with a "143 × 38" badge, and a column guide.
- Real headings are present in the DOM but `visibility:hidden` until their task completes. A dock offers "Building N%", Skip, Sound, "Swarm on/off" and Theme toggles.

### How it's built (generic) [I]
- A scripted queue of tasks maps to the page sections, read with `[data-build]` and `getBoundingClientRect()`.
- N agent sprites, each with simple steering (ease to the target, overshoot, jitter), take tasks from the queue.
- Arriving at a target triggers a micro-animation: type text, draw a selection box, fade in an image, or snap a layout box.
- Progress = done / total.
- "AI" is theatre. There is no model call [I; nothing network-side observed on the clone].
- Real multi-agent presence would use something like Liveblocks "agentic users" (https://liveblocks.io/docs/use-cases/agentic-users).

### Recipe (WAAPI, about 35 lines; the content stays real and accessible)
```html
<div class="agents" aria-hidden="true"></div>
<button class="skip">Skip build</button>
<main><h1 data-build>Hello, I'm …</h1><p data-build>…</p><img data-build src="…" alt="…"></main>
```
```css
.js [data-build]{opacity:0}                         /* opacity, NOT visibility: stays in a11y tree */
[data-build].building{opacity:.4;outline:1px dashed currentColor;outline-offset:4px}
[data-build].done{opacity:1;transition:opacity .4s}
.agents{position:fixed;inset:0;pointer-events:none;z-index:50}
.agent{position:absolute;left:0;top:0;display:flex;gap:4px;font:600 11px/1 ui-monospace,monospace}
.agent span{background:#111;color:#fff;padding:3px 6px;border-radius:4px}
```
```js
const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tasks = [...document.querySelectorAll('[data-build]')], layer = document.querySelector('.agents');
const finish = () => { tasks.forEach(t => t.classList.add('done')); layer.replaceChildren(); sessionStorage.built = 1; };
document.querySelector('.skip').onclick = finish;
if (rm || sessionStorage.built) finish(); else build(['layout', 'type', 'assets', 'review']);
async function build(roles) {
  const queue = [...tasks];
  const agents = roles.map(role => {
    const el = document.createElement('div'); el.className = 'agent';
    el.innerHTML = `<svg width="12" height="18" viewBox="0 0 12 18"><path d="M0 0v16l4-4h7z"/></svg><span>${role}</span>`;
    layer.append(el); return { el, x: innerWidth / 2, y: innerHeight * 0.8 };
  });
  await Promise.all(agents.map(async a => {
    for (let t; (t = queue.shift()); ) await work(a, t);
    await a.el.animate([{ opacity: 1 }, { opacity: 0 }], 300).finished; a.el.remove();
  }));
  finish();
}
async function work(a, t) {
  const r = t.getBoundingClientRect(), x = r.left + r.width * (0.2 + Math.random() * 0.6), y = r.top + 6;
  await a.el.animate([{ translate: `${a.x}px ${a.y}px` }, { translate: `${x}px ${y}px` }],
    { duration: 400 + Math.hypot(x - a.x, y - a.y) * 0.5, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' }).finished;
  Object.assign(a, { x, y });
  t.classList.add('building'); await new Promise(res => setTimeout(res, 300 + Math.random() * 400));
  t.classList.replace('building', 'done');
}
```
(Add `document.documentElement.classList.add('js')` in `<head>` so no-JS visitors see everything.)
- Use a canvas layer instead of DOM sprites for more than about 20 agents.
- Limit the build to the first viewport, and build lower sections on `view()` entry or with IntersectionObserver so the page never waits on theatre.

### Support [V, MDN BCD]
- WAAPI with the individual `translate` property: Chrome 104, Safari 14.1, Firefox 72.
- Nothing exotic is needed.

### Accessibility (the highest risk of the five)
- Content gated behind an animation fails "get to the content" expectations. The clone hides headings with `visibility:hidden` until they are built [V], which also hides them from screen readers. Use opacity, or don't gate at all.
- Many independently moving objects: provide pause/stop (WCAG 2.2.2) and honour reduced motion by showing the final state immediately.
- Fake cursors can be mistaken for the user's own pointer. Keep them visibly different (labels, colour) and never move the real cursor or focus.
- Sound must be opt-in, as the clone's gate does [V].
- Remember completion in `sessionStorage` so repeat visits are instant.

### Similar or better
- **portfolio-muhammad-sharjeel.vercel.app** (repo https://github.com/isharjeeldd/portfolio-muhammad-sharjeel, Nov 2026): the best clone I could reach. Its sound gate, Skip and "Swarm off" controls and canvas-drawn cursors are all improvements on a bare version.
- **inworks.ahmedatif.in** (repo https://github.com/SigniorAtif/Portfolio; see issue #23 "agents type the text" and PR #26 "Build the work page with agent cursors"): applies the build to a work page, with typed text.
- **saatwik-1157.github.io** (PR https://github.com/saatwik-1157/saatwik-1157.github.io/pull/2): a cursor swarm with a crosshair burst and a grey wireframe that fills in.
- For a Marathon fan site, a diegetic version fits better: "UESC terminal" processes compiling a dossier, rendered like the cursors above but styled as HUD readouts [I, design suggestion].

---

## Not verified / open items
- **Effect 10's original site**: saai.pro is expired or misconfigured (DNSSEC SERVFAIL, then a parking page). The "Hello, I'm SAHIR" page was not seen. The analysis uses a clone of the pattern.
- Mana: I did not identify which template runs the 700 px wheel-accumulator texture cycle. I did not test the absence of a no-WebGL fallback directly (it is inferred from the code).
- Metalab: whether the case-page MaskReveal is scrubbed or time-tweened is inferred, because headless rAF was throttled (samples jumped from 0% to 100%).
- Josh Puckett: the exact use of `DataArrayTexture`/`VideoTexture` per tile is inferred from the identifiers present.
- Outpace: the exact bend formula is inferred, from sin/cos on x-derived values in TSL.
- I did not test mobile or touch behaviour on any site. Desktop viewport was 1348×654 and 1685×817.
- OFF+BRAND.'s real domain was not found (`offbrand.studio` is NXDOMAIN).

## Sources
- Live sites (visited 2026-11-29): https://manayerbamate.com/ · https://joshpuckett.me/ · https://www.metalab.com/ · https://www.metalab.com/work/robinhood · https://outpacestudios.com/ · https://portfolio-muhammad-sharjeel.vercel.app/
- Bundles read: Mana `cdn/shop/t/18/assets/global.js`; Puckett `/_next/static/immutable/chunks/0fsn2ro4owpwe.js` and `/gallery-studio-library/process/manifest.json`; Outpace chunks `3j60v9kr9ljuk.js`, `3raov1ohklcyj.js` and `0jznfa3_h8mcy.js`.
- Sahir: https://saai.pro/ (expired) · https://api.github.com/users/sahi-hub · https://www.behance.net/sahirveeranc · https://dns.google/resolve?name=saai.pro&type=A&cd=1
- Browser support: MDN browser-compat-data (https://github.com/mdn/browser-compat-data: `css/properties/animation-timeline`, `view-timeline-name`, `animation-range`, `scroll-timeline-name`, `timeline-trigger-name`, `css/types/sibling-index`, `css/types/tan`, `css/properties/translate`, `clip-path`, `backface-visibility`, `css/at-rules/view-transition`, `api/GPU`) · caniuse (https://caniuse.com/view-transitions, https://caniuse.com/cross-document-view-transitions, https://caniuse.com/css-clip-path, https://caniuse.com/webgpu)
- Codrops tag listings: https://tympanus.net/codrops/demos/?tag=tunnel · ?tag=clip-path · ?tag=carousel · ?tag=cursor · https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/ · https://tympanus.net/codrops/2022/12/13/how-to-code-an-on-scroll-folding-3d-cardboard-box-animation-with-three-js-and-gsap · https://tympanus.net/codrops/2026/08/17/creativity-at-enterprise-scale-without-compromise-the-offbrand-story/
- Awwwards: https://www.awwwards.com/inspiration/3d-product-animation-on-mobile-more-nutrition · https://www.awwwards.com/la-revoltosa-rebooting-a-70-year-old-spanish-soda-brand-for-the-scroll-generation.html
- Other: https://www.framer.com/marketplace/components/wormhole/ · https://liveblocks.io/docs/use-cases/agentic-users · https://github.com/SigniorAtif/Portfolio/pull/26 · https://github.com/saatwik-1157/saatwik-1157.github.io/pull/2
