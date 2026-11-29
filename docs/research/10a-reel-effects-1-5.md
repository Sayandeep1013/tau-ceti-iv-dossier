# 10a: Reel effects 1 to 5, technical teardown

Source reel: Charles Liu, "10 website effects that don't feel like AI slop" (Instagram, 2026-11-28). This file covers effects 1 to 5 only.
Method: live visits on 2026-11-29 with Playwright Chromium 152 (desktop 1350x642, DPR 1.25), `performance.getEntriesByType('resource')`, window globals, and keyword greps of the downloaded production bundles. I did not copy any source; the sketches below are my own.
Tags: **[V]** = VERIFIED (I saw it: URL, script, string or screenshot). **[I]** = INFERRED.
Screenshots are in `research/sources/reel/teardown/10a-*.png`.

## Attribution check

| # | Effect | Reel attribution | Live page confirmed | Verdict |
|---|---|---|---|---|
| 1 | Liquid cursor reveal | Lando Norris | https://landonorris.com/ hero, built by OFF+BRAND | Correct [V] |
| 2 | 3D page flythrough | Shopify | https://www.shopify.com/editions/fall2026, "Fall '26 Edition / Exponential", opt-in **Expo Mode** | Correct. It is the **Fall '26** Edition, not Winter '26, which is the Renaissance-themed edition [V] |
| 3 | Object click momentum | Lusion | https://lusion.co/ home hero | Correct [V] |
| 4 | Particle disintegration | igloo.inc | https://www.igloo.inc/, the final "links" chamber after the scroll journey | Correct [V] |
| 5 | Genie scroll | synchronized.studio (likely) | https://synchronized.studio/ work card list | Mechanism found [V]. My headless capture shows only mild edge curvature, so I could not visually confirm it is the exact reel effect [I] |

---

## 1. Liquid cursor reveal (landonorris.com)

**What you see [V]:** a portrait of Norris, rendered from a WebGL head built from diffuse, depth, normal, alpha and shadow maps. Moving the cursor leaves a liquid trail, and the 3D helmet shows through the face inside that trail (`10a-lando-fluid-hover.png`).

**Stack [V]**
- Webflow site (`window.Webflow`, `cdn.prod.website-files.com`). The custom bundle is `lando.itsoffbrand.io/dev-js/lando-by-OFF+BRAND.05.js`: 1.32 MB raw, about 369 KB gzipped.
- three.js r174 (`__THREE__ = "174"`), GSAP 3.13.0, Lenis 1.1.20. Rive (`@rive-app/canvas-lite@2.26.4`, many `.riv` files) handles the UI micro-animations.
- One full-viewport WebGL2 canvas `canvas.gl` inside `.gl-wrap`, sitting behind the DOM (parent `z-index:-1`). Assets: `helmet-21.glb` (Draco), PBR helmet textures, and MSDF fonts rendered in GL.

**Algorithm [V from bundle strings]:** a real stable-fluids solver, not a fake trail. The bundle has passes named advection (with a `isBFECC` flag), external force, viscous and Poisson pressure solves, divergence and boundary handling, all ping-ponging between FBOs. Defaults:
- `iterations_poisson: 4`, `iterations_viscous: 4`
- `dissipation: 0.96`, `mouse_force: 50`, `cursor_size: 18`
- `resolution: 0.1`, so the sim grid is 10% of the viewport

The fluid output `fluidCursor.sourceTarget.texture` is fed as `tCursorEffect` into the portrait plane's shader. That shader also receives `tHelmet`, the helmet rendered into its own render target, plus `tDefaultDiffuse`, `uHelmetHover` and `uCursorIntensity`.
- [I] The composite is `mix(portrait, helmetRT, smoothstep(a, b, fluidMagnitude))`.
- [I] The option names (`iterations_poisson`, `cursor_size`, `mouse_force`, `resolution`, BFECC) match the open-source MIT "fluid-three" stable-fluids port by mnmxmx, or a derivative of it.

**Inputs:** pointer position and velocity become the external force. Lenis and GSAP drive scroll. GSAP's Observer detects touch via `(hover: none), (pointer: coarse)` [V].

**Cost:**
- The sim is cheap, because it runs at 0.1 resolution with 4+4 iterations, roughly 12 full-screen passes on a tiny grid [I].
- The page as a whole is heavy: about 1.3 MB of JS, a GLB and Draco WASM, about 25 WebP texture maps, the Rive WASM and 10+ `.riv` files [V from the resource list].

**Degradation:**
- I found no `prefers-reduced-motion` string in the main bundle [V], so the effect probably ignores reduced motion [I].
- No WebGL [I]: the hero would be blank, because the portrait itself is GL.
- Touch [I]: with no hover there is no trail, so the reveal only happens on drag.

**Recipe (no library, WebGL2).** This is the cheap "ink trail" version, about 90% of the look. For true swirl, swap step 2 for full stable fluids: advect velocity, add the splat, compute divergence, run N Jacobi pressure iterations, then subtract the gradient.
```js
// Two RGBA16F FBOs at 1/8 res: A=read, B=write. R = mask intensity, GB = velocity
const trailFS = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D prev; uniform vec2 mouse, mouseVel; uniform float aspect, dt;
void main(){
  vec4 p = texture(prev, uv - texture(prev, uv).gb * dt);   // self-advect: ink drifts with its own velocity
  vec2 d = (uv - mouse) * vec2(aspect, 1.0);
  float splat = exp(-dot(d,d) / 0.002);                       // gaussian brush
  o.r  = min(1.0, p.r * 0.965 + splat * length(mouseVel) * 4.0); // decay + deposit (moving cursor only)
  o.gb = p.gb * 0.95 + splat * mouseVel;                      // carry momentum
}`;
const compositeFS = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D base, reveal, trail;
void main(){
  float m = texture(trail, uv).r;
  vec2 warp = texture(trail, uv).gb * 0.02;                   // slight liquid refraction at the edge
  float edge = smoothstep(0.15, 0.45, m);
  o = mix(texture(base, uv), texture(reveal, uv + warp), edge);
}`;
// per frame: bind B, draw trailFS(prev=A), swap(A,B); draw compositeFS to screen
// pointermove: mouse = uv, mouseVel = (uv - lastUV) / dt, lerped toward 0 when idle
// reduced motion: skip trail pass and show a static crossfade on hover/focus instead
```

**Accessibility:**
- Low vestibular risk: the motion is local and user-driven.
- The second image is decorative, so make sure the portrait has alt text in the DOM.
- Do not hide content behind the reveal: hover-only content is unreachable by keyboard and touch.
- No flashing.

---

## 2. 3D page flythrough using HTML-in-Canvas (shopify.com/editions/fall2026)

**What you see [V]:** a blue "Exponential" theme. With **Expo Mode** on, the real HTML page becomes a 3D slab tilted about 30°. It curves away like a road, with section cards ("Shop Pay in more agents", "Store preview in agents") and floating labels that you fly over as you scroll (`10a-shopify-expo-1.png`). Expo Mode is off by default: the normal flat page loads first (`10a-shopify-fall26-top.png`).

**Is it really HTML-in-Canvas? Yes [V]:**
- The page response carries an `origin-trial:` header. Its decoded payload is `{"origin":"https://shopify.com:443","feature":"HTMLInCanvas","expiry":1803945600 (2027-03-02),"isSubdomain":true}`.
- With that token, Chromium 152 exposes `drawElementImage` and `HTMLCanvasElement.prototype.requestPaint`. On `/editions/winter2026`, which has no token, the same browser reports `drawElementImage` as absent.
- Support gate (`htmlInCanvasSupport-*.js`): it requires `requestPaint`, a post-Chrome-150 `texElementImage2D` signature (length ≠ 6), `navigator.gpu`, and `GPUQueue.drawElementImageToTexture`. It also accepts the pre-155 name `copyElementImageToTexture`, so it handles both API generations.
- 3D renderer (`htmlInCanvasWebGpu.client-*.js`, lazy, 297 KB raw / 121 KB gzipped): custom **WebGPU**, not three.js (no `__THREE__`).
  - `requestAdapter` → `requestDevice({label:"inception", requiredLimits:{maxTextureDimension2D: adapter max}})` reserves the largest texture size so the tall page fits.
  - The DOM is copied into GPU textures with `drawElementImageToTexture({source, sourceX…}, {texture, size, premultipliedAlpha:true, colorSpace:"display-p3"})`.
  - Hit-testing and focus are kept in sync with `canvas.updateElementGeometry(el, {canvasTransform: DOMMatrix})`.
  - Redraws are driven by the canvas `paint` event.
- Shader `mesh.wgsl` [V]: PBR (`specularBRDF`, `environmentBRDF`, `multipleScattering`), a procedural "studio" environment, `blurredBox` plus `erf` soft slab shadows, and `edgeFactor` wire edges.
- Camera constants [V]: `pitch ≈ -30.2°`, `fov [50,45]`, `height ≈ 1.015`, plus "rise", "slab", "bend", "city" parameters. These drive the curve-away deformation and the isometric "city" of section blocks.
- 2D fallback path (`htmlInCanvas.client-*.js`, used for the easter-egg and graph widgets) [V]:
  - It creates `<canvas content="drawable" layoutsubtree>`, setting both the new and legacy attribute, and slots the real DOM through a shadow root.
  - On `paint` it calls `ctx.drawElementImage(el, x, y, w, h)`.
  - It aborts back to plain DOM after a 3 s timeout, on `contextlost`, and around `beforeprint`/`afterprint`.
- Entry UX [V]:
  - The "Expo Mode" button (`data-component-name="expo-mode"`) is only visible at large widths with `pointer: fine`, so it never appears on touch or phones.
  - The `?expo-mode` URL param also enters the mode.
  - An `aria-live` sr-only `<output>` announces "Expo Mode on".
  - Entering and leaving uses View Transitions with types `html-in-canvas`.
- Reduced motion [V]: the View Transition is skipped and the tilt animation jumps to its end state (`tilt.finish()`).
- Cost [V]: the initial page loads 125 JS chunks (876 KB raw / 304 KB gzipped). The WebGPU client plus WGSL (about 310 KB raw) loads only on entry.

### HTML-in-Canvas API status (as of 2026-11-29)
- **Spec:** WICG incubation, "HTML-in-Canvas" (github.com/WICG/html-in-canvas, draft at wicg.github.io/html-in-canvas). It is not in WHATWG HTML yet [V].
- **Origin trial:** first announced for Chrome 148–150, testable in Canary 149+ with `chrome://flags/#canvas-draw-element` [V, Chrome blog]. Later extended **through Chrome 160** [V, "OT changes" post].
- **API churn [V]:**
  - Chrome 150: `texElementImage2D(target, internalFormat, element)` dropped arguments, and the WebGPU parameters were regrouped.
  - Chrome 155:
    - `copyElementImageToTexture` became `drawElementImageToTexture`.
    - `texElementImage2D` became `texElementSubImage2D`, which needs storage pre-allocated with `texImage2D`.
    - `layoutsubtree` became `content="drawable"`, with per-child `drawable`.
    - 2D `drawElementImage()` returns void and syncs hit-test bounds automatically.
    - 3D contexts use `canvas.updateElementGeometry(el, {canvasTransform})`.
- **Ship:** the Chrome blog post "HTML-in-Canvas in Chrome 157: Interactive DOM inside 2D, WebGL, and WebGPU" (dated 2026-10-26) says "Chrome 157 marks the official stable release" [V].
  - **[V, corrected by the lead 2026-11-29]** The Chromium schedule (chromiumdash `fetch_milestone_schedule?mstone=157`) gives M157 early stable on 2026-10-21, with stable following in early November (12-motion-stack.md records 2026-11-03). The API is therefore **on Chrome stable now**, Chromium only. The earlier "around January 2027" estimate here was wrong.
- **Other engines:** the Blink-dev "Ready for Developer Testing" thread lists Gecko and WebKit as "No signal". I saw this only in a search summary and did not open the thread. I found no Mozilla or WebKit standards-position entry. Treat it as **Chromium-only** [I].
- **Library wrappers** (per Chrome docs, all third-party and experimental): three.js `HTMLTexture`, Babylon `HtmlTexture`, PlayCanvas, and PixiJS ≥ 8.19.0 `HTMLSource` [V].
- **Accessibility claim** (Chrome blog): drawn content stays in the accessibility tree, and find-in-page, translation and autofill keep working [V, vendor claim, untested by me].

**Recipe (WebGL2 path; feature-detect, and otherwise leave the page flat).** API names changed twice, so check the current signatures in the Chrome docs.
```html
<canvas id="stage" content="drawable" layoutsubtree><main id="page" drawable>…real page…</main></canvas>
```
```js
const c = stage, gl = c.getContext('webgl2');
const ok = 'requestPaint' in HTMLCanvasElement.prototype && (gl.texElementSubImage2D || gl.texElementImage2D);
if (!ok || matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) {
  c.replaceWith(page);                                       // plain DOM, zero cost
} else {
  const tex = gl.createTexture(); let W, H;
  c.addEventListener('paint', () => {                        // fires when the DOM subtree repaints
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (W !== page.offsetWidth || H !== page.offsetHeight) { W = page.offsetWidth; H = page.offsetHeight;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); }
    gl.texElementSubImage2D?.(gl.TEXTURE_2D, 0, 0, gl.RGBA, page); // Chrome 155+ shape [I: verify arg order]
  });
  // Vertex shader: grid plane 1 x (H/W), 64x256 segments. Bend away from the camera beyond the scroll head:
  //   float d = max(0., y - uScroll);  pos.z -= uBend * d*d;  pos.y -= uRise * d;
  // Camera: pitch -30deg, fov 45, follows uScroll (lerped). View = perspective * lookAt.
  function frame() {
    const s = scrollY / innerHeight;                         // keep native scroll: a tall spacer drives it
    draw(tex, s);
    // keep clicks/focus on the real elements: map the element's quad into canvas space
    c.updateElementGeometry?.(page, { canvasTransform: projectedMatrixFor(page, s) });
    requestAnimationFrame(frame);
  }
  frame(); c.requestPaint();
}
```

**Accessibility:**
- **High vestibular risk:** large-field perspective motion tied to scroll. Shopify makes it opt-in, desktop-only, and reduced-motion aware, and you should copy all three.
- Text at a 30° pitch is hard to read, so give a one-click way back to flat (Shopify's "Back" button).
- Focus rings must follow the projected geometry (`updateElementGeometry`), otherwise keyboard users lose their place.
- It is Chromium-only, so it must be progressive enhancement.

---

## 3. Object click momentum (lusion.co)

**What you see [V]:** about 20+ cross/jack-shaped tubes (`assets/models/home/cross.buf`) in white, black and lime, clustered at the centre. The cursor shoves them, a glass "lens" blob follows the pointer, and a click blasts them apart and cycles the palette (`10a-lusion-hero-click.png`).

**Stack [V]:**
- Astro site, one `/_astro/hoisted.*.js` bundle: 1.25 MB raw / 305 KB transfer.
- three.js r158. A matcap EXR (`home/matcap.exr`), SMAA post (`smaa-area/search.png`), plus an mp4 reel and OGG audio.
- No physics library: no Rapier, cannon, Ammo, Oimo or WASM strings.

**Algorithm (custom JS, `HomeBalloonsPhysics`) [V]:**
- Each object is a **sphere collider**: radius = 1.05 × the mesh radius, with mass from volume × density, `inertia = 0.4·m·r²` (solid sphere), and per-body friction and restitution.
- Each step:
  - a central spring "gravity": `F = −position × GRAVITY_FACTOR(40)`, divided by (1 + accumulated friction);
  - O(n²) pairwise sphere overlap tests, with positional correction (half the overlap each way) and a normal-velocity exchange using restitution;
  - the mouse: the pointer is unprojected onto the z=0 plane and acts as a kinematic sphere (`MOUSE_RADIUS .025`, `MOUSE_PUSH_FORCE .12`) that adds the mouse's velocity to nearby bodies.
- Mesh position and quaternion are copied from the bodies each frame.
- **Click:** `balloonsColorIndex++` (palette cycle) and a black/white toggle, then every body gets `applyImpulse()`. That impulse reverses velocity and adds a random force (×80) plus the centre pull, which gives the burst-and-regroup.
- [I] Rotation comes from friction torque at contacts, or from slerp toward angular velocity.

**Cost:**
- CPU physics is trivial at n≈20–30 (under 1k pair tests).
- The GPU cost is the glass refraction pass, SMAA and the matcap/EXR shading [I].
- The 1.25 MB bundle also carries the whole site, including tunnels and an astronaut scene.

**Degradation:** no `prefers-reduced-motion` string in the bundle [V]. The site has `isMobile` branches [V], for example a smaller particle sim texture on mobile. Touch input reads as drag [I].

**Recipe (no physics engine):**
```js
const N = 24, bodies = [...Array(N)].map(() => ({ p: rnd3(2), v: v3(), r: 0.5 + Math.random()*0.2, q: new THREE.Quaternion(), w: v3() }));
const mesh = new THREE.InstancedMesh(crossGeo, mat, N);           // one draw call; per-instance colour via setColorAt
const PAL = [['#fff','#111','#9f0'], ['#111','#9f0','#fff']]; let pal = 0;
function step(dt, mouse, mouseVel) {                               // mouse = ray ∩ plane z=0
  for (const b of bodies) {
    b.v.addScaledVector(b.p, -6 * dt);                             // spring to centre
    const d = b.p.clone().sub(mouse), L = d.length();
    if (L < b.r + 0.4) b.v.addScaledVector(mouseVel, 0.6);         // shove with cursor velocity
    b.v.multiplyScalar(Math.exp(-1.5 * dt));                       // air drag (frame-rate independent)
  }
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {    // sphere-sphere
    const a = bodies[i], b = bodies[j], n = a.p.clone().sub(b.p), L = n.length(), R = a.r + b.r;
    if (L > 0 && L < R) {
      n.divideScalar(L); const pen = (R - L) / 2;
      a.p.addScaledVector(n, pen); b.p.addScaledVector(n, -pen);   // de-penetrate
      const rel = a.v.clone().sub(b.v).dot(n);
      if (rel < 0) { const J = -(1 + 0.4) * rel / 2; a.v.addScaledVector(n, J); b.v.addScaledVector(n, -J); }
      const spin = n.clone().cross(a.v.clone().sub(b.v)).multiplyScalar(0.3); a.w.add(spin); b.w.sub(spin);
    }
  }
  bodies.forEach((b, i) => { b.p.addScaledVector(b.v, dt); b.w.multiplyScalar(0.97);
    b.q.premultiply(new THREE.Quaternion().setFromAxisAngle(b.w.clone().normalize(), b.w.length() * dt));
    mesh.setMatrixAt(i, new THREE.Matrix4().compose(b.p, b.q, ONE)); });
  mesh.instanceMatrix.needsUpdate = true;
}
canvas.addEventListener('click', () => { pal = (pal + 1) % PAL.length; recolour(PAL[pal]);
  bodies.forEach(b => b.v.negate().add(rnd3(8))); });               // burst; the spring regroups them
// reduced motion: run step() only on click, with high drag, and settle within ~0.5 s
```

**Accessibility:**
- Moderate vestibular risk from a burst of full-hero motion on click. The colour swap is instant but not strobing: one change per click, so no flashing.
- Make the canvas `aria-hidden` and decorative. Keep the headline in the DOM, as Lusion does [V: headline is DOM text].
- Do not make the click the only path to anything.

---

## 4. Particle disintegration (igloo.inc)

**What you see [V]:** after the long scroll journey, a glass chamber shows a 3D sculpture made of points. It is a Pudgy-Penguin-like figure, one shape per social link (Medium / LinkedIn / X). The cursor smears and scatters the points, which then flow back into the shape (`10a-igloo-step5.png` at rest, `10a-igloo-particles-hover.png` scattered).

**Stack [V]:**
- Vite build: `assets/index-*.js` (16 KB) and `assets/App3D-*.js` (1.49 MB raw / 423 KB transfer).
- three.js r165, GSAP. Draco (`*.drc`) and KTX2/Basis textures, with EXR, MSDF and bitmap Web Workers.
- **The DOM holds only `<div id="webgl"><div></div></div>`.** All UI text is MSDF in WebGL (`IBMPlexMono-Medium` atlas).
- Scroll is virtual: `scrollY` stays 0 and wheel events are captured.
- I could not find the `<canvas>` with `querySelectorAll` (no iframes, no open shadow roots). [I] It sits in a closed shadow root or is detached from the queried tree. Unresolved.
- First ~15 s transfer [V]: more than 15 MB, including 1.3 MB `scroll-datatexture.ktx2`, 0.84 MB `volumes/peachesbody_64.ktx2`, 1.1 MB normal maps and 1.5 MB music.

**Algorithm [V from bundle strings]:** class `containerparticles`.
- `this.particles = 150*1e3`, exactly **150,000**. The sim texture is sized by `ceil(sqrt(n)/4)*4`, which gives 388×388 = 150,544 texels.
- Seeds are random positions in a 0.65 cube, stored in `Float32` `DataTexture`s.
- A generic `GPU Particles` class ping-pongs float `RenderTarget`s (MRT `count`) and renders `THREE.Points`.
- **Target shapes** come from 3D volume textures (`volumes/*.ktx2`, loaded as `"3d-data"`: `peachesbody_64`, `x_64`, `medium_32`), one per link (`Be.links[].vdb`, a VDB-derived density). [I] Particles are pulled toward high-density voxels or along the density gradient.
- **Cursor interaction:** a 2D screen-space fluid sim drives it (`simRes 128, dyeRes 128, curlStrength 0, splatRadius .22, splatForce 35, pressureIterations 2, densityDissipation .88, velocityDissipation .98, pressureDissipation .86`).
  - [I] The particle velocity shader samples the fluid velocity at each particle's projected screen position. Particles get advected, then spring back to the volume target.
- Colour uniforms `uColorInitial #b5d5ff`, `uColorLight`, `uColorDark`, `uColorFast #d7ebfa` [V]. [I] Speed-based tint: fast particles go pale.
- Particle volume also modulates audio (`_particlesVolume = .04*e + splatVelocity*.21`) [V].
- Clicking the box opens the link (`window.open`) [V].

**Cost:**
- GPU: one 388² sim pass, a 128² fluid sim, and 150k point sprites (`uSize 10`) with overdraw. Fine on desktop; heavy on low-end mobile [I].
- Memory: 3D textures plus many large KTX2 files.
- No `prefers-reduced-motion` string found [V].
- Touch: there is `touch_click` / `touch_end` handling [V].

**Recipe (GPGPU, WebGL2, no library):**
```js
// Textures (RGBA32F, S×S, S = ceil(sqrt(N))): POS (xyz, life), VEL, TARGET (xyz sampled from a mesh/volume).
const velFS = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D pos, vel, target; uniform mat4 viewProj; uniform vec2 mouse, mouseVel; uniform float dt;
void main(){
  vec3 p = texture(pos,uv).xyz, v = texture(vel,uv).xyz, t = texture(target,uv).xyz;
  v += (t - p) * 4.0 * dt;                                   // spring home
  vec4 c = viewProj * vec4(p,1.); vec2 s = c.xy / c.w * .5 + .5;      // particle in screen space
  float f = exp(-dot(s - mouse, s - mouse) / 0.004);         // cursor falloff
  v += vec3(mouseVel * 6.0, 0.) * f + normalize(p - t + 1e-4) * f * 2.0; // smear + burst outwards
  o = vec4(v * exp(-3.0 * dt), 1.);                          // damping
}`;
const posFS = `... o = vec4(texture(pos,uv).xyz + texture(vel,uv).xyz * dt, 1.); ...`;
// Each frame: velFS → VEL_B; posFS(VEL_B) → POS_B; swap A/B.
// Render: gl.drawArrays(gl.POINTS, 0, N); vertex shader reads POS via texelFetch(ivec2(id % S, id / S)).
//   gl_PointSize = size / -mvPos.z;  fragment: round sprite + lambert from a fake normal.
// TARGET: sample N points on mesh triangles (area-weighted), or rejection-sample a 3D density texture.
// Upgrade: replace the gaussian cursor with a 128² 2D fluid sim and sample its velocity at s (igloo's approach).
// Mobile: N = 40k; reduced motion: freeze mouse forces, keep the static sculpture.
```

**Accessibility (igloo is a cautionary example):**
- No DOM text means no screen-reader content, no find-in-page and no text selection. The links live only in WebGL [V].
- Scroll-jacked virtual scroll plus heavy motion and chromatic glitches is a high vestibular risk [V visually].
- No reduced-motion path was found.
- For our site: keep all text in the DOM and use the canvas only as decoration.

---

## 5. Genie scroll (synchronized.studio)

**What you see [V]:** a column of case-study cards ("Google Ventures", "Playful Collective", "Cure"…) drawn in WebGL. While you scroll fast, the cards distort near the top and bottom viewport edges, pinching in and bowing out, then relax when scrolling stops. My headless capture shows only a slight curve on the card edge (`10a-sync-cards-moving.png`). The full genie pinch probably needs real trackpad velocity [I].

**Stack [V]:** Nuxt 2 (`__NUXT__`), **PixiJS 4.8.9** (`window.PIXI.VERSION`), GSAP 3.3.4, pixi-filters. One full-viewport WebGL canvas, and a custom `smooth-scroll` component (virtual scroll; `scrollY` stays 0). Initial JS is about 400 KB transfer (vendors 217 KB + app 110 KB + commons 68 KB).

**Algorithm [V from bundle]:**
- Each `bulge-filter` component wraps `PIXI.filters.BulgePinchFilter`, a fragment-shader UV warp inside a circle: radius plus a strength from −1 (pinch) to +1 (bulge).
- The cards list mounts two **static** instances, centred at the **top edge (y=0)** and the **bottom edge (y=1)** of the screen, with radius `0.6 × max(screenW, screenH)`.
- A watcher on scroll speed (`scrolling`, px/frame) sets `strength = (s<60 ? 0 : (s−60)) × 1.15/1000`, tweened over 0.5 s with Power4.easeOut. That gives a dead-zone, then distortion proportional to velocity, so cards entering or leaving the viewport get squeezed into the edge.
- Other bulge instances follow the mouse (`center` tweened to the mouse over 1.5 s) and grow on mousedown (radius ×1.8, strength 1).
- Cards themselves are `PIXI.mesh.Plane(texture, 10, 5)` [V]. A separate component wiggles vertices with `cos(count + .15·i)`.
- Also present: ZoomBlur, Twist, CRT, Displacement and Adjustment filters.

**Cost:** cheap on the GPU, since it is one full-screen filter pass per active filter. But PIXI 4 is a 2018-era stack.
- No `prefers-reduced-motion` or `matchMedia` found [V].
- Touch and mobile get separate layouts (`$device.isMobileOrTablet`) [V].

**Recipe (WebGL vertex version, closer to a true genie; or the cheap CSS version):**
```js
// WebGL: each card = plane with 2×32 segments. Uniforms: uVel (smoothed scroll px/frame), uViewportH.
const vs = `
attribute vec2 aPos; uniform mat3 uModel; uniform float uVel, uViewportH; varying vec2 vUv;
void main(){
  vec3 w = uModel * vec3(aPos, 1.);                      // world (screen px) position
  float yN = w.y / uViewportH;                           // 0 top … 1 bottom
  float edge = max(smoothstep(.35, 0., yN), smoothstep(.65, 1., yN)); // near top or bottom
  float k = clamp(abs(uVel) / 80., 0., 1.) * edge;       // velocity-gated, like synchronized's dead-zone
  float cx = uCardCenterX;                               // pinch toward the card's centre line
  w.x = mix(w.x, cx, k * .45 * (aPos.y*aPos.y));         // more pinch at far rows → genie taper
  w.y += sign(uVel) * k * 40. * edge;                    // lag/stretch in the scroll direction
  gl_Position = vec4(toClip(w.xy), 0., 1.); vUv = aPos * .5 + .5;
}`;
let vel = 0, last = scrollY;
function tick(){ const raw = scrollY - last; last = scrollY;
  vel += (raw - vel) * 0.2;                              // smooth
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) vel = 0;
  uniforms.uVel = Math.abs(vel) < 4 ? 0 : vel; requestAnimationFrame(tick); }
// CSS fallback (no WebGL): set --v on <html> per frame; card { transform: perspective(800px)
//   rotateX(calc(var(--v) * .15deg)) scaleX(calc(1 - min(abs(var(--v)), 60) * .002)); }
```

**Accessibility:**
- Moderate vestibular risk, but only during fast scroll: honour reduced motion by setting velocity to 0.
- Real problem on synchronized.studio [V]: case titles exist only in the canvas, and the DOM has 13 identical "Explore" links with no accessible names.
- Keep card text and images in the DOM and warp only a mirrored texture, or a DOM-free decorative layer.

---

## Cross-cutting notes for the Marathon site
- **Only Shopify ships a reduced-motion path, an input-type gate (`pointer: fine`) and an explicit opt-in.** Every other site had no `prefers-reduced-motion` string in its main bundle [V]. Use Shopify's gating as the template.
- Cheapest wins, in order:
  1. effect 5, the velocity edge-warp (one shader, works with DOM-mirrored textures);
  2. effect 1, the cursor reveal as an ink trail (two tiny FBOs);
  3. effect 3, momentum objects (around 20 instanced meshes, about 60 lines of JS physics).
  
  Effect 4 is a moderate GPGPU build. Effect 2 is Chromium-only progressive enhancement until other engines signal support.
- Keep all lore text in the DOM. igloo and synchronized show the failure mode where content lives only in WebGL [V].
- Flashing: none of the five strobe. Lusion's click recolour and igloo's chromatic glitch are single events, well under 3 flashes per second [I].

## Sources
- Live pages (visited 2026-11-29): https://landonorris.com/, https://www.shopify.com/editions/fall2026 (also `?expo-mode`), https://www.shopify.com/editions/winter2026 (for comparison), https://lusion.co/, https://www.igloo.inc/, https://synchronized.studio/
- Bundles inspected (strings and keyword counts only):
  - `lando.itsoffbrand.io/dev-js/lando-by-OFF+BRAND.05.js`
  - Shopify `cdn.shopify.com/oxygen-v2/58886/167724/342939/5204604/assets/`: `htmlInCanvasSupport-jvDIQ00h.js`, `HtmlInCanvasEntry-5W8jeofA.js`, `HtmlInCanvasRuntime-DZWgGtR_.js`, `htmlInCanvas.client-Dq0_-fLm.js`, `htmlInCanvasWebGpu.client-CPvP1UFL.js`, `mesh.wgsl-CahI0rXV.js`, `htmlInCanvasTilt-BU1xBiHq.js`, `HtmlInCanvasCornerButton-BHaXkMGs.js`
  - `lusion.co/_astro/hoisted.CUO_IjfL.js`
  - `igloo.inc/assets/App3D-d68cb154.js`
  - `synchronized.studio/_nuxt/app.912aa85.js`, `5.e82302e.js`
- Shopify `origin-trial` response header (decoded token; feature `HTMLInCanvas`, expiry 2027-03-02)
- Chrome: [Introducing the HTML-in-Canvas origin trial](https://developer.chrome.com/blog/html-in-canvas-origin-trial) (Chrome 148–150, flag `#canvas-draw-element`)
- Chrome: [HTML-in-Canvas updates: Iterating toward a better Web API](https://developer.chrome.com/blog/html-in-canvas-ot-changes) (OT through Chrome 160; Chrome 150/155 renames)
- Chrome: [HTML-in-Canvas in Chrome 157: Interactive DOM inside 2D, WebGL, and WebGPU](https://developer.chrome.com/blog/html-in-canvas) (2026-10-26, "official stable release")
- Chrome docs: [HTML-in-Canvas](https://developer.chrome.com/docs/web-platform/html-in-canvas) and [Technical concepts](https://developer.chrome.com/docs/web-platform/html-in-canvas/concepts) (library wrappers; PixiJS 8.19.0)
- WICG: [github.com/WICG/html-in-canvas](https://github.com/WICG/html-in-canvas), [wicg.github.io/html-in-canvas](https://wicg.github.io/html-in-canvas/)
- Blink-dev: [Intent to Experiment: HTML-in-canvas](https://groups.google.com/a/chromium.org/g/Blink-dev/c/t_nGEmJ_v4s); [Ready for Developer Testing: HTML in Canvas](https://groups.google.com/a/chromium.org/g/Blink-dev/c/LYJyOdLbOfY) (Gecko/WebKit "No signal", seen via search summary only)
- Stable-fluids reference, used for the [I] match on effect 1: mnmxmx "fluid-three" (GitHub, MIT); Jos Stam, "Stable Fluids" (SIGGRAPH 1999)

## Not verified / open
- Exact Lando composite formula (mask thresholds), and whether its fluid code derives from fluid-three: both [I].
- igloo: where the `<canvas>` lives (not found in the queried DOM), and the exact volume-attraction rule [I].
- synchronized.studio: a visually strong genie frame. Headless smooth-scroll velocity stayed low, so only mild curvature was captured. The reel's exact page could be a different synchronized page or project.
- Chrome 157 stable date: resolved by the lead (see the ship line above; chromiumdash). Gecko/WebKit positions: still not read from primary sources (standards-positions repos not opened).
- Mobile and real-device performance: not measured. All cost notes are from bundle and asset sizes, not profiling.
