# TAU CETI IV // MOTION IMPLEMENTATION PLAN

**Owner:** design lead, with the front-end build. **Version 2.1**, 2026-11-29. It follows `EXPERIENCE-DIRECTION.md` v2.1. Dispositions of review findings are in `research/review-R1-experience.md` §3 and `research/review-R2-experience.md` §4. v2.1 has not been re-reviewed.

**Purpose.** For every motion and mechanic that the direction adopts (E1–E21, the transfer, X2, the rangefinder), this plan says how to build it, in what order, within what budget, with what fallbacks, and which test proves it.

**Inputs.**

| File | What it provides |
|---|---|
| `EXPERIENCE-DIRECTION.md` | What and why; amendments A1–A28 and their audit |
| `DESIGN-SPEC.md` v1.5 | The binding rules, apart from the amendments |
| `research/12-motion-stack.md` | Support data, sizes, harness |
| `research/11` | Techniques |
| `research/10a`, `10b` | How the reel's sites do it |

**Relation to the rebuild.** DESIGN-SPEC §14 rebuilds the site as static HTML from `tools/gen-pages.mjs`, with all content present without JS. This plan runs inside that rebuild. **No effect is built on the old procedural pages.** The existing `js/` files (`main.js`, `runner.js`, `figure.js`, `dither.js`, `data.js`, `runners-data.js`) belong to the old site. As checked on 2026-11-29, `js/dither.js` exports only `hexToRgb`, `makeNoise`, `ditherIndex`, `DitherBody`, `renderTerrain` and `DitherStatic`: procedural renderers with **no element or page dissolve**. Nothing here reuses it.

---

## 1. Decisions that shape the build

1. **No WebGL and no libraries in v1.**
   - Every adopted effect is CSS (View Transitions, scroll-driven animations, masks) or Canvas 2D (the 404 only).
   - research/12 §3.2 lists each rejected library with its measured size and the reason for rejecting it.
   - The shared-WebGL2 design (research/12 §3.3) stays on file, unused.
2. **One dither implementation: CSS Bayer masks.** X2 is the same nine mask states everywhere:
   - plates entering and leaving;
   - the toggle swap;
   - the lamp fringe and resolve;
   - Assassin's re-cloak;
   - the page transfer;
   - the no-View-Transition veil.

   A mask animates **visibility**, never image pixels, so the image is never altered (A9).
3. **Reduced motion is not a capability tier** (A3).
   - Every module that a page declares **always loads**.
   - Each module reads `html.rm` (set by the inline head script from `prefers-reduced-motion`) and renders its reduced state.
   - The only thing that can stop a module loading is a hard technical failure (no ES modules), and then the page shows the no-JS state, in which all content is present.
4. **An inline head script** (`boot-inline.js`, ≤ 0.6KB, inlined, render-blocking by design) sets classes on `<html>` **before first paint**:

   | Class | Set when |
   |---|---|
   | `js` | Always (scripts are running) |
   | `rm` | `prefers-reduced-motion: reduce` |
   | `vt` | Cross-document View Transition support (`'onpagereveal' in window`) |
   | `coldopen` | The Briefing at ≥1024px, when `sessionStorage.coldOpenSeen` is not set and `rm` is not set |
   | `durandal` | `localStorage tc4.durandal` |

   Every "closed at first paint" state is keyed on these classes. This fixes the open-then-shut glitch the review found. No-JS has no `js` class, so it always shows end states.
5. **Budget** (A27):

   | Tier | Budget | Expected (estimate, measured in P1/P3) |
   |---|---|---|
   | Core JS | ≤ 60KB gz (target ≤ 30KB) | ≈ 12–18KB gz |
   | Per-page modules | ≤ 40KB gz each, after LCP | 404 ≈ 3KB, lamp ≈ 1KB, vaults ≈ 1KB |
   | Effect assets | ≤ 600KB, after LCP | E18's seven captures, lazy, AVIF at their stepped widths; expected ≈ 450–550KB, verified in P2 |

6. **Every effect has three states, all shippable, none hiding content:** full, reduced and none.

---

## 2. File layout

```
css/
  tokens.css         tokens (DESIGN-SPEC §3)
  motion.css         keyframes, scroll timelines, View Transition rules; motion only under html.js:not(.rm)
  masks/bayer-0..8.png   8×8 1-bit threshold tiles: bayer-0 fully transparent (hidden) … bayer-8 fully opaque (shown); 9 states.
                         `mask-image: none` means unmasked (fully shown) and is used only after the last step
  masks/lamp.png         160px square, 2-cell Bayer fringe
js/
  boot-inline.js     inlined into <head> by gen-pages (§1.4)
  core.js            every page: imports the modules below
  core/state.js      E1 (knowledge-only localStorage 'tc4'; in-memory fallback)
  core/transfer.js   pageswap/pagereveal hooks, handshake flag, section mode, no-VT veil
  core/recover.js    E2 IntersectionObserver
  core/cursor.js     rangefinder (A14)
  core/type.js       typing, decrypt, E3 sequence and skip, E14
  core/sound.js      WebAudio cues (§9) + E9 dropout; AudioContext only after opt-in
  fx/lamp.js         E11 (Dire Marsh)
  fx/vaults.js       vault panels + E19 (Ship)
  fx/scatter.js      E21 (404)
tools/
  check-motion.mjs   Playwright harness (§5)
```

Pages declare modules with `<body data-fx="lamp">`, and `core.js` imports them with `import()` after `load`, **at every motion setting** (§1.3).

---

## 3. Build cards

Each card gives the technique, its full, reduced and none states, the failure modes checked, and the tests (§5 IDs).

### C1. The transfer (A13)
- **Opt-in.** `html.js:not(.rm)` cannot gate `@view-transition` (an at-rule cannot sit under a class selector), so:
  - `@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }`
  - Under reduced motion, the navigation is a plain swap.
- **Masks.**
  - `::view-transition-old(root)` steps through `mask-image: bayer-8 … bayer-0` in 160ms (8 steps of 20ms). It ends **hidden** on the transparent `bayer-0`, so it cannot pop back during the handshake or the in-phase.
  - `::view-transition-new(root)` steps in **bottom to top** in 200ms (8 steps of 25ms), from `bayer-0` to `bayer-8`, using two mask layers with `mask-composite: intersect`:
    1. the Bayer tile;
    2. a hard-stop row mask whose filled height steps 0 → 100% in 8 bands. It is a mask, never visible, so it is not a C5 gradient.
  - `animation-timing-function: steps(1)` per keyframe, with 8 keyframes.
  - **Failure mode checked:** UA default animations on `::view-transition-old/new` (an opacity cross-fade) must be overridden with explicit `animation` values, or M1 breaks.
- **Handshake square.**
  - Element `#handshake` (20px, acid, `view-transition-name: handshake`) is `display: none` by default.
  - `pageswap` sets `html[data-vt]` on the old page before its snapshot. `pagereveal` sets it on the new page and removes it on `viewTransition.finished`.
  - Its group animation holds 120ms between out and in.
  - **Total 480ms.** "Covered" runs from the start of out to the end of in, so it is ≤ 500ms (A13). V1 allows ±1 frame.
  - **Failure mode checked:** a real element would be visible outside transitions. It is shown only under `[data-vt]`.
- **X3.**
  - SVG filter `#x3`: `feColorMatrix` splits R and cyan → `feOffset` ±2px → `feBlend`.
  - It is applied to `::view-transition-old(root)` (and `-new` if prototype P0-2 passes) for ≤ 200ms.
  - If any engine ignores filters on these pseudo-elements, X3 is dropped there. The dither alone is compliant.
- **Section mode** (zone↔zone, faction↔faction).
  - `pageswap` reads `activation.entry.url` and `pagereveal` reads `navigation.activation.from`. If both are in the same section, `html[data-vt=section]` is set.
  - If either value is unavailable (`pageswap.activation` is partial in Safari, research/12 §1), the full transfer runs. This is part of the P0-2 test.
  - In section mode: `view-transition-name: spine` on the spine; `::view-transition-old(spine) { display: none }`; `::view-transition-new(spine) { animation: none }`.
  - The result is that the new spine is simply there: a hard cut, with no `plus-lighter` blending of two floods. Only `main` dithers.
- **The veil (no View Transition support).**
  - On `html.js:not(.vt):not(.rm)`, a fixed `--void` `#veil` covers the page from first paint and steps its mask from `bayer-8` to `bayer-0`, bottom to top, in 200ms. Total text cover is 200ms.
  - The new page arrives under the veil, so there is no flash.
- **States.**
  - full: as above.
  - reduced: an instant swap.
  - none: a normal navigation.
- **Limits.** The browser skips a transition if snapshots take more than 4s; acceptable. Never render-block on anything below the hero.
- **Tests:** V1, V2, V3, R1, N1, B3.

### C2. X2 on elements (A9)
- **Technique.** `.x2-in` and `.x2-out` classes run `steps()` keyframes over `mask-image: url(bayer-k.png)` with `mask-size: 32px` and `image-rendering: pixelated` (8×8 tiles scaled 4×), in `--d-dither` (480ms).
  - Entering and leaving are triggered by one shared IntersectionObserver in `core.js`, `rootMargin: -10%`.
  - Toggle swaps run out, then in.
  - The in-animation ends by removing the mask (`none`, fully shown). The out-animation ends on `bayer-0` (hidden).
- **Failure mode checked.** `mask-image` is discrete, so keyframes must list all 8 states explicitly. Prototype P0-3 confirms that each engine steps rather than snapping to the end.
- **States.**
  - full: as above.
  - reduced: no mask, shown.
  - none: shown.
- **Tests:** X2t, R1.

### C3. Cold open and its Durandal variant (E3, E4)
- **Markup.**
  - Every element of the end state is in the HTML.
  - Both first lines are present: `.line-default` (`FILE TC4-BR-00-001 // RECOVERED DOSSIER`, our own string) and `.line-durandal`. `html.durandal` decides which one displays.
  - The official quote row sits after the first viewport, with its SRC.
  - The footer epigraph is omitted on this page (A4, A16).
- **Sequence.** Under `html.coldopen`, each element has `visibility: hidden` and `animation: cut 0s steps(1) <delay> forwards`, where `@keyframes cut { to { visibility: visible } }`. The delays are 400ms, 1.2s, 1.6s, 2.4s and 2.8s.
- **Typing.** The first line types with the CSS `steps(N)` width technique (single line, mono).
- **Skip.** Any `keydown`, `pointerdown`, `wheel` or `touchstart` removes `coldopen`, so every element jumps to its end state. Then set `sessionStorage.coldOpenSeen = 1`; the timeout at 3s also sets it.
- **Fit.**
  - `30,000` / `COLONISTS.` is sized by `fitText`, with its ceiling raised to `--t-super`, its floor at `--t-h2`, at most 2 lines, inside columns 1–8. That is the T4 rule with one raised ceiling (A4).
  - The plate spans columns 9–12 at its native **2:1** aspect.
  - CO3 asserts no overlap at 1024, 1440 and 1920 using the real font files.
- **Mobile** (< 1024px): no sequence. The direction's E3 mobile end state is plain static layout.
- **LCP.**
  - The giant line appears at 1.6s, inside the 2.5s budget on a fast connection.
  - On mobile the cold open never runs, so it cannot hurt mobile LCP.
  - **Measured in B3.**
- **Failure mode checked.** Elements under `visibility: hidden` are removed from the accessibility tree until they cut in. A screen-reader user therefore gets the page's always-present, visually hidden `<h1>` and copy first. The sequence never delays what assistive technology reads.
- **States.**
  - full: as above.
  - reduced (`rm`, so no `coldopen`): the end state.
  - none: the end state.
- **Tests:** CO1, CO2, CO3, R1, N1, B3.

### C4. Story composition (E5, E6, E7, E8, E9)
- **E5.**
  - A fixed `600×800px` box with `background-image: url(masks/cell-3on4.png)`: a 4×4px tile holding a 3×3 white square, repeating, so exactly 150 × 200 = 30,000 cells.
  - A PNG tile is used rather than a CSS gradient, because a gradient that renders visibly would break C5.
  - Below 1024px: `cell-2on2.png` in a `300×400px` box.
  - Act 2: the same box with a 1px `--line` border and no background.
  - `image-rendering: pixelated`, so cells stay crisp at DPR 1.25–1.5.
  - **Test** E5t screenshots the box at DPR 1, 1.25 and 1.5 and **counts the rendered cells** by connected-component scan. The count must be exactly 30,000.
  - **Open risk:** P0-1 compares E5 visually with Bungie's Code Fragments field (guardrail 1). If they read alike, the tile becomes a 1px outline cell.
- **E6.** A `figure.empty` with corner nodes and a caption. There is no `<img>`.
- **E7.** Per-act CSS (`[data-act="2"] .grid { grid-template-columns: … }`). No JS.
  - Act 2 places its two ≤560px insets on alternating rows: columns 1–4, then 9–12.
- **E8.**
  - `gen-pages.mjs` computes `years = firstAct3Year − lastAct2Year` from `timeline.js` and emits `style="--years: 45"`. The rows are 2827 (the last Act 2 row) and 2872–85 (the first Act 3 row), from research/06 §2.
  - The build **fails** if any timeline row falls strictly inside the span, because the device claims no records there.
  - CSS: `height: min(calc(var(--years) * 5svh), 400svh)`.
  - Ruler: a `repeating-linear-gradient` is banned (C5), so the ticks are an SVG `<pattern>` with an 8px tick per year step, plus labels emitted at build time every 10 years. The label positions are `calc()`s of the same per-year height.
  - The line is `position: sticky; top: 50%`.
  - `[ SKIP INTERVAL ]` links to `#act-3`.
- **E9.** `sound.js` observes the interval: on entry, tape-stop → `gain → 0` and toggle text `NO SIGNAL`; on exit into Act 3, a detuned tone → `gain` restored. Only if sound is on.
- **States.** All are static, except E9 (audio, opt-in).
- **Tests:** E5t, E8t, E9t, R1, N1.

### C5. Zones (E10, E11, E12, E13)
- **E10.** The toggle radiogroup sets `[data-state]` on the chapter. CSS maps `night` to the state-2 rules and `symbiosis` to `--line-strong` hairlines. Plates swap via C2.
- **E11, the lamp** (`fx/lamp.js`).
  - On `html.js:not(.rm)` in the night state, each plate gets a text-free `.lamp-veil` (**X7**, A8): hatched `--void`, absolutely positioned over the `<img>`.
  - Veil mask: `mask-image: linear-gradient(#000 0 0), url(masks/lamp.png); mask-composite: exclude; mask-position: 0 0, var(--lx) var(--ly); mask-repeat: no-repeat; mask-size: 100% 100%, 160px 160px`.
  - The one-colour `linear-gradient(#000 0 0)` is a solid mask layer, not a visible gradient (C5).
  - The cursor module writes `--lx` and `--ly`, snapped to 8px, at most once per frame.
  - Each plate keeps a `Map` of cumulative inspection time. At 1.2s, or on `click`, Enter or a tap, the veil leaves through `.x2-out`, and the id goes into `knowledge`.
  - The figure is focusable (`tabindex=0`), and its `aria-label` is "Plate 04, not recovered. Press Enter to recover."
  - The caption strip shows `NOT RECOVERED // INSPECT`, then `RECOVERED`.
  - `[ RECOVER ALL ]` sits above the grid.
  - **Failure modes checked:**
    - a single inverted mask layer cannot cut a hole, hence `exclude`;
    - the veil carries no text (A8).
- **E12.** Static edge-tape markup.
- **E13.** Outpost and Cryo Archive only. `animation-timeline: view()` with `steps(4)` on `translate`. Transform only. On toggle zones the numeral is static.
- **States.**
  - reduced: no veil, numeral placed, toggle instant.
  - none: no veil (JS adds it), numeral placed, and the toggle falls back to two anchored sections (`#day`, `#night`) rendered statically.
- **Tests:** L1, L2, K1, R1, N1, X2t, E13t.

### C6. Shells and factions (E14, E15, A12, A18)
- **E14.** A 28px `--void` strip above the shell header, spanning its full width; the header height becomes `min(100svh − 88px, 56.25vw)`.
  - It types with `core/type.js`, starting at `pagereveal` (or at load without a View Transition), so it runs during the print-in.
  - It types on the first visit only (`knowledge.shellsSeen`).
  - The text is in the DOM from the start, and the visual copy is `aria-hidden`.
- **Sentinel (A12).** `pointerenter` on the X6 overlay computes the cell under the pointer and toggles `.hit` for 150ms. It does nothing more until `pointerleave`.
- **E15.** A static flex row of `<a>` figures: 6 strips, then a hairline, then the UESC plate.
  - Strip height is `min(80svh, (contentWidth / 6) × 1012/317)`, with `contentWidth` in CSS as `calc(100vw − 2 × max(10px, 4.4vw))`. The row therefore never overflows, and strips are never upscaled past 1012px.
  - Breakpoint grids as in the direction.
- **Rook (A18).** Data-driven hairline and `FRAME` label.
- **Tests:** T1, SN1, K1, R1, LU1.

### C7. Ship (E16, E17, E18, E19)
- **E16.** The Ship template and the Cryo Archive zone omit the grain layer.
- **E17.**
  - `html.js:not(.rm) .ship-hero:not(.open) { clip-path: inset(49.9% 0) }` from first paint.
  - An IntersectionObserver (≥ 30%) adds `.open`, which runs `steps(4)` over `--d-slab`, and then disconnects.
  - Heroes in view at load open on the first observer callback, the frame after first paint.
  - **LCP note:** the clipped hero paints small, so LCP may register when it opens, about 320ms later. Measured in B3.
- **E18, the narrowing.**
  - `<section class="narrow" style="view-timeline: --narrow block">`, 300svh tall.
  - Inside it, a sticky stage (`top: 60px; height: calc(100svh − 60px)`).
  - Six capture `<figure>`s plus the vault 07 panel as step 7, absolutely centred, each with `visibility: hidden` as its base, plus:
  - The capture order runs from empty to watching: `ref-artblast-mayle-cryo-cargo-lighting`, `ref-artblast-casey-cryo-revival`, `cryo-archive-05`, `ref-artblast-saleemi-cryo`, `cryo-archive-06`, `ref-artblast-astra-cryo-control`.
  - `ref-artblast-*` files carry only the §7.1 bottom-6% frame-bar crop.
  - `[ SKIP TO VAULT 07 ]` is the section's first focusable element.
    ```css
    animation: show linear none; animation-timeline: --narrow;
    animation-range: contain calc(var(--i) * 100% / 7) contain calc((var(--i) + 1) * 100% / 7);
    @keyframes show { from, to { visibility: visible } }
    ```
    With `fill: none`, each figure is visible only inside its own seventh of the range. The timeline is the 300svh **section's** view timeline (`contain` range), not the sticky stage's own, so it does not stall while the stage is stuck.
  - Widths come from `--w`: 92, 72, 56, 42, 30 and 20vw for the captures, and 12vw for the vault 07 panel.
  - Images use `loading="lazy"` and `decoding="async"`, AVIF at each figure's display width × DPR ≤ 1.5.
  - **Failure modes checked:**
    - a `view()` timeline on the sticky element stalls, hence the named section timeline;
    - a `calc()` inside `animation-range` needs prototype P0-4 in Safari. The fallback is seven literal ranges emitted by `gen-pages`.
- **E19** (`fx/vaults.js`). Vault panels open in order; 07 is enabled only when `knowledge.vaults ⊇ {1..6}` and `knowledge.decrypted` includes `ship-durandal`.
- **States.**
  - reduced: hero open; the narrowing as a static descending column (CSS under `html.rm` or without `.js`); vaults 01–06 open.
  - none: as reduced. Vault 07 and the Durandal gate render as native `<details>`, which the reader can open with no JS, so no content is hidden. JS upgrades them into the gate and the withheld vault.
- **Tests:** S1, N5t, ST4, P1, R1, N1.

### C8. Codex and About (E20, A22)
- **E20.** The ticker markup is generated with both forms. A class from `knowledge.codexOpened` picks which one each item shows.
- **Purge.** Clears `tc4` and reloads.
- **Tests:** TK1, ST1, R1.

### C9. 404 (E21, `fx/scatter.js`)
- **Technique.**
  - Canvas 2D at DPR ≤ 1.5. About 400 12px squares, in `#F24723`.
  - Seeded RNG: mulberry32, seed 404.
  - Verlet integration with gravity. Floor collision. Square–square separation on a 12px uniform grid; no rotation.
  - A radial impulse within 48px on pointer down or move.
  - The rAF loop stops when kinetic energy has stayed below ε for 30 frames, and restarts on input.
- **States.**
  - full: as above.
  - reduced: one static draw from the same seed (the module still loads, §1.3).
  - none: `<img src="404-scatter.png">` with the same pattern, pre-rendered at build.
- **Limits:** ≤ 2ms per frame at 4× CPU throttle.
- **Tests:** P3, R1, N1.

### C10. Rangefinder (A14)
- **Technique.**
  - A fixed `div` with `pointer-events: none`.
  - A passive `pointermove` handler writes to a `Float32Array(2)`.
  - The rAF loop runs only while over `[data-plate], .hero`. It writes `translate`, snapped to 8px, and the label via `textContent` when it changes.
  - Rects are cached on enter and on resize.
- **States.**
  - full: `pointer: fine` and ≥ 768px.
  - reduced: off.
  - none: the system cursor.
- **Limit:** ≤ 0.3ms per frame.
- **Test:** P2.

### C11. Type and decrypt (core/type.js)
- **Typing.** Single-line typing uses CSS `steps(N)`; multi-line typing uses JS. The real text is in the DOM throughout.
- **Decrypt.**
  - 3 frames × 60ms, each swapping 1–3 characters per word from `~%^&*0-9A-Z/._`. Never katakana.
  - X3 (the `#x3` filter) runs on the block for 180ms.
- **States.** reduced and none show the final text.
- **Test:** T1.

---

## 4. Phases and gates

| Phase | Contents | Exit gate |
|---|---|---|
| **P0. Merge and prototype** | **P0-1:** merge A1–A28, close the direction's §9 open items (CO3 font fit; the guardrail 1 visual check), into DESIGN-SPEC v1.6 and rebuild its §16 audit, including the row changes listed in the direction's §9. **P0-2:** the transfer masks, `mask-composite`, the handshake flag, the X3 filter on VT pseudo-elements, and `pageswap`/`pagereveal` activation data for section mode, in Chrome, Safari 18.2+ and Firefox 162 beta. **P0-3:** stepped `mask-image` keyframes on elements in all three engines. **P0-4:** E18's named view timeline and `calc()` ranges in Safari. **P0-5:** the lamp's `mask-composite: exclude` plus `mask-position` at ≤ 0.5ms per frame at 1440p | The v1.6 audit has no open conflicts. Each prototype either passes in all three engines, or its fallback is written into the card |
| **P1. Core** (with the §14 rebuild) | `boot-inline`, `tokens.css`, `motion.css`, masks, `core.js`, state, transfer (C1), X2 (C2), recover, cursor (C10), type (C11), sound | V1–V3, X2t, ST1, T1, R1, N1 and B1–B3 pass. Core JS is measured ≤ 30KB gz |
| **P2. Template signatures** | C3 (cold open), C4 (Story), C5 (zones), C6 (shells and factions), C7 (Ship), C8 (Codex and About) | Every row of the direction's §5 placement map is checked on its page. CO1–CO3, E5t, E8t, E9t, E13t, L1–L2, LU1, K1, SN1, S1, N5t, ST4, TK1, P1, P2 and M1t pass. E18 assets are measured ≤ 600KB |
| **P3. Edges** | C9 (404); the Bishop date logic; the purge | P3 passes. A full run (Briefing → About → Briefing, plus a second session after a Durandal decrypt) in Chrome, Safari and Firefox, recorded as stepped screenshots |

**Order rationale.**
- The inline head script, the transfer and X2 come first, because almost everything depends on them.
- The prototypes come before code, because five recipes rest on engine behaviour that has not been verified (research/11 open question 1, plus the review's findings).

---

## 5. Test plan (`tools/check-motion.mjs`, Playwright; harness per research/12 §6)

| ID | What | How | Pass |
|---|---|---|---|
| V1 | Transfer | Pause animations during `::view-transition`; step through and screenshot | 8 out-steps (160ms) and 8 in-steps (200ms), in-steps bottom to top; total cover ≤ 500ms ±1 frame; the old snapshot ends on `bayer-0`, with no pop-back; handshake visible for 100–140ms and never outside `[data-vt]` |
| V2 | Section mode | Zone → zone, faction → faction | The spine box is unchanged; the flood changes in one frame; no blended frame (sample the spine colour at every step) |
| V3 | Veil | Same navigation with VT disabled (`--disable-features=ViewTransitionOnNavigation` in Chromium) | The veil covers from first paint; it clears in 8 steps over ≤ 200ms |
| X2t | Element dither | Toggle a zone state; scroll a plate in and out | 8 distinct mask frames each way; no opacity change on the `<img>` |
| CO1 | Cold open | Fresh session at 1440×900 | Elements appear at 0.4, 1.2, 1.6, 2.4 and 2.8s (±50ms) with no opacity animation; nothing animates after 3s |
| CO2 | Cold open skip and variant | Key press at 0.5s; separately, `tc4.durandal = true` | Jumps to the end state at once; the Durandal line shows with its SRC and badge; the default line is hidden |
| E5t | 30,000 | Screenshot the box at DPR 1, 1.25 and 1.5; connected-component count | Exactly 30,000 cells, at both breakpoints and all three DPRs |
| CO3 | Cold-open fit | Real fonts loaded; viewports 1024×768, 1440×900 and 1920×1080 | The headline box stays within columns 1–8 in ≤ 2 lines; zero intersection with the plate's box; the plate at 2:1 |
| LU1 | Lineup width | 1280×800, 1440×900, 1920×1080 | The row width is at most the content width; no strip is rendered taller than 1012px |
| E13t | Stepped numeral | `scrollTop` across the numeral's view range, on Outpost and on Dire Marsh | 4 discrete positions on Outpost; static on Dire Marsh |
| TK1 | Ticker states | Open 2 Codex entries, then reload | Those 2 scroll as titles and the rest as `ITEM: ░░░░` |
| E8t | Interval | Compare the build output with `timeline.js` | Height = min(years × 5svh, 400svh), with years = 45; labels only every 10 years within the span; **no timeline row strictly inside the span** (otherwise the build fails); the skip link is first in tab order |
| E9t | Dropout | Sound on; scroll into and out of E8 | Gain is 0 inside; the toggle reads `NO SIGNAL`; gain is restored after |
| L1 | Lamp | Scripted mouse path over a night plate for 1.3s | The veil leaves through X2; `knowledge` holds the id; the caption reads `RECOVERED` |
| L2 | Lamp cost | Frame probe over 3s of movement | ≤ 0.5ms per frame at p95 |
| K1 | Keyboard | Tab through lamp plates, the lineup, vault buttons and skip links | All operable; focus brackets visible |
| T1 | Typing and decrypt | First view vs repeat | Types once; instant on repeat; text in the DOM before typing |
| SN1 | Sentinel cell | Pointer enters the grid twice | One `.hit` per entry, 150ms |
| S1 | Shutter | Load the Ship with CH 1 in view; capture first paint | The first paint shows the slit (never fully open), then 4 steps to open; no replay on scroll-back |
| N5t | Narrowing | `scrollTop` at the 7 range midpoints | Exactly one figure visible per step, in order (6 captures, then the vault 07 panel); widths match; no layout shift; `[ SKIP TO VAULT 07 ]` is first in tab order |
| ST1 | Recovered | Records seen for 1.1s and 0.5s; one record taller than the viewport | Only the 1.1s records count, and the tall one counts |
| ST4 | Withheld vault | 01–06 without the decrypt, then with it | 07 disabled, then enabled |
| P1 | Scroll | 4× CPU throttle; scroll the Story and the Ship | p95 frame ≤ 20ms; no site long task over 50ms |
| P2 | Cursor | Movement over plates | ≤ 0.3ms per frame |
| P3 | Fragments | 404, 4× throttle, 3s drag | ≤ 2ms per frame; no rAF once settled |
| M1t | Motion rules | `document.getAnimations()` audit on every page | No `opacity` keyframes, **except** the X5 ring's 4-step removal and the block-cursor blink (both spec'd); no element flashes more than 3 times a second |
| R1 | Reduced motion | `emulateMedia({ reducedMotion: 'reduce' })` on every page | `getAnimations()` empty 100ms after load; **every declared `fx/*` module still loads**; every control present (lamp shows plates, vaults work, 404 static scatter drawn) |
| N1 | No JS | `javaScriptEnabled: false` | All text and images visible; no veil or lamp overlay; the 404 PNG; the toggle's static sections; the Ship gate and vault 07 open as `<details>` |
| B1 | Core JS | gz sum | ≤ 30KB target, fail at 60KB |
| B2 | Modules and assets | Post-LCP per page | ≤ 40KB JS; ≤ 600KB assets |
| B3 | Web vitals | LHCI mobile and desktop; Event Timing probe | LCP ≤ 2.5s (including the Briefing cold open and the Ship shutter), CLS ≤ 0.05, INP ≤ 200ms |

---

## 6. Risk register

| Risk | Likelihood | Mitigation |
|---|---|---|
| Masks or `mask-composite` don't step on VT pseudo-elements in one engine | Medium | Decided at P0-2. Fallback: the veil (C1), which uses the same masks on a normal element |
| Stepped `mask-image` keyframes snap to the end in one engine | Low–medium | P0-3. Fallback: 8 stacked sibling layers toggled by `visibility` steps |
| A `calc()` in `animation-range` is unsupported in Safari | Medium | P0-4. Fallback: literal ranges from `gen-pages` |
| Safari ≤ 27.2 doesn't accelerate `steps()` scroll animations (research/12 §1) | Known | Scroll timelines drive only transform (E13) and visibility (E18), both cheap |
| The cold open delays LCP on desktop | Low | B3 measures it. If LCP exceeds 2.5s, move the giant line's cut to 0.8s |
| Readers find the lamp tedious | Medium | 1.2s threshold, instant on click or tap, `[ RECOVER ALL ]`, one zone state only |
| Spec drift across v1.5, these amendments and v1.6 | High (history) | P0-1 merges and rebuilds §16 before any page work |
| Symbiosis (2026-12-08) changes Act 4 and Bishop data | Certain | Bishop date logic; re-check after 12-01 and 12-08 |

---

## 7. Open questions (none block P0)

1. Is 5svh per year right? At 45 years that is 225svh, about 2.5 screens. Feel-test in P2, with a 3–6svh range allowed.
2. Does the Markham aerial read as Act 2 when captioned "as found"? If not, Act 2 runs with the single Mayle plate plus E5's empty frame.
3. Does the E3 cold open feel too slow on repeat sessions? It already runs only once per session.
