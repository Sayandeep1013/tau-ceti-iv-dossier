# Review R2: creative direction (v2.0)

**Reviewer:** creative director (R1/R2). **Date:** 2026-11-29.
**Reviewed:** `EXPERIENCE-DIRECTION.md` v2.0 and `MOTION-IMPLEMENTATION-PLAN.md` v2.0, measured against my own `research/review-R1-creative.md`.
**Scope:** creative strength only. I checked image contents against `assets/official/manifest*.json` where an image's choice matters.

---

## 1. Scores

| Axis | R1 | **R2** | Why |
|---|---|---|---|
| **Creative ambition** | 5 | **7.5 / 10** | The site now has a spine of its own: one story told through composition, and one binding signature per page. The opening is original instead of borrowed. The cuts were made cleanly and without hedging. It stops short of 8+ for three reasons: the climax's image sequence is wrong (§2.1), most of the new composition is desktop-only (§2.2), and two of the four zone pages still have no real signature (§2.3) |
| **Lore through visuals** | 4 | **7 / 10** | The colony story now lands without reading a label: the number (E3), the mass and its empty outline (E5), the missing picture (E6), the record thinning and flooding (E7), and the silence you scroll through (E8). The ship pushing you out (E18) is the right gesture. The faction lineup (E15) shows the proxy war as a wall. Strings are back to apparatus: the meta strip, captions and badges. The score is held down by E18's content and by the shell beat, which in practice plays where nobody sees it (§2.4) |

**Is there an unforgettable moment now?** Yes, **E8, the interval**, provided it is built at full length with the ruler, and with no counter added later "for orientation". **E18** is a credible second, once it is re-sequenced. **E3** is a strong first impression on desktop.

---

## 2. What still fails

### 2.1 E18's image sequence works against the gesture (the worst remaining problem)
The narrowing should go from vast and empty to small and watching. The adopted order goes from combat to gameplay:

| Step | Image | What it shows (manifest) | Problem |
|---|---|---|---|
| 1 (92vw) | `cryo-archive-06` | UESC robots firing pink lasers | It opens the dread beat on an action shot. The biggest image on the climax is a firefight |
| 3 | `cryo-archive-01` | Runners on catwalks | People in frame break "a frozen snapshot of the past" |
| 5 | `cryo-archive-02` | **A first-person rifle in frame** | A gameplay screenshot. It reads as "buy the game" |
| 7 (12vw) | `cryo-archive-04` | **A first-person pistol with a `07` counter** | The last, smallest image (the one the reader is left holding) is a gun |

Part of this is mine: R1 picked by filename without reading the manifest. The fix is change 1 below.

### 2.2 The new composition mostly stops at 1024px
- **E3** never runs below 1024px, and the mobile end state is not designed anywhere. A 26vw plate is about 100px on a phone, and `--t-super` is undefined at 390px.
- **E5** shrinks to 300 × 400.
- **E15** becomes "a list of rows with head crops", which is just another index.

Phones are likely half the audience, and on a phone the Briefing currently has no designed first impression. E8 and E7 survive on mobile; most of the rest does not.

### 2.3 The zone signatures are uneven, and one contradicts the fiction
- **Outpost's** signature is E13, an 8%-opacity numeral rising in 4 steps. That is apparatus, not a signature. No first-time visitor will notice it, so it fails the direction's own checklist item 9.
- **Cryo Archive** is aboard the ship: "Cryo Archive is its first deck" (L7, L10). Yet its zone hero crawls with X1 grain, while the Ship page's whole signature idea is the frozen feed (E16). The same deck is live on one page and frozen on the other. It costs one line to fix, and fixing it gives Cryo a real signature, the stillness, for free. **Recommendation:** extend A10/E16 to the Cryo Archive zone page (no grain; `FEED FROZEN`), with the drone as its only hum.
- **Outpost** keeps the numeral until it has a better idea. A former-job/current-status line pair in giant/micro type, built from the official explorer text and quoted verbatim only, would be one.

### 2.4 E14 probably types out of sight
- The shell header is `min(100svh − 60px, 56.25vw)` tall. At 1440 × 900 the body starts at about 870px, so the "first body line" sits at or below the fold.
- It types on first visit, which means on arrival. Most readers will scroll down to a line that has already finished typing.
- The beat that mattered was the **sync**: the body prints in while Bungie's own line says "Initiating consciousness transfer". That sync is lost. Fixed in change 3 below.

### 2.5 A tension to watch, not a change: Act 1 spends the absence early
Act 1 ("Wonder, thinly held") now holds:
- the present-orbit hero, which shows debris;
- an empty frame beside it (E6);
- the 30,000 block beside the colony plate.

That is two absence devices before the fall happens. Keep E6, which is honest and good. But make the 30,000 block the **brightest, most solid object in Act 1**: `--fg` cells, not a grey `--line`. That way Act 1 reads as fullness and Act 2's empty outline lands as a loss. If E5 renders as a mid-grey tone, the contrast between the two acts flattens.

---

## 3. Further changes (at most three, ranked)

### Change 1. Re-sequence E18 from vast and empty to small and watching, and make the door the seventh step
- **New order.** No first-person weapons and no runners:

  | Step | Width | Image | What it shows |
  |---|---|---|---|
  | 1 | 92vw | `ref-artblast-mayle-cryo-cargo-lighting` | Vast blue cargo hall, empty |
  | 2 | 72vw | `ref-artblast-casey-cryo-revival` | Dark revival bay |
  | 3 | 56vw | `cryo-archive-05` | Pod racks |
  | 4 | 42vw | `ref-artblast-saleemi-cryo` | Frozen, crashed pods |
  | 5 | 30vw | `cryo-archive-06` | Security opens fire, as the space closes |
  | 6 | 20vw | `ref-artblast-astra-cryo-control` | The black "OPTICAL SYSTEM ARRAY" sphere |
  | **7** | **12vw** | **The vault 07 panel itself** | Hatched, `[ OPEN VAULT 07 ] // ACCESS WITHHELD` (E19), in the stage at the size the next capture would have had |

  Readout: `DECK 01 // CAPTURE 0n/06`, then `DECK 01 // VAULT 07` on the last step.
- **Why it is better.**
  - The smallest image is the thing that looks like an eye. Its caption only describes what the image shows, so it claims nothing about the unnamed Panopticon presence (L7).
  - The sequence ends at the closed door instead of on a gun.
  - The separate vault-07 panel after the stage goes away. One step removed, one gesture.
- **Check.** The vault-07 button must be keyboard-reachable inside the sticky stage. In the reduced and no-JS column it becomes the last item.
- **Cost:** S. A data change plus moving one panel.

### Change 2. Design the Briefing's mobile end state as its own composition
Below 1024px (static, no sequence), top to bottom:
1. The typed line, set whole, in mono micro.
2. The orbit plate at **56vw**, right-aligned. It stays the farthest object on screen, but it must be big enough to be a planet.
3. `30,000 COLONISTS.` fitted to the full content width in `--f-wide` 700, on two lines (`30,000` / `COLONISTS.`). The scale contrast must survive on a 390px screen.
4. A **40svh empty field** holding only `ONE SILENCE.` at micro size, bottom-left.
5. OPEN DOSSIER.

This viewport is the phone's first impression and must be specified, mocked and screenshotted in P2 like any signature. If a sequenced version can hold mobile LCP (the giant line is text, which needs no network), consider running the cuts on mobile too, at 0.8× timing.
- **Cost:** S.

### Change 3. Make E14 play while it can be seen, in sync with the print-in
- Put the boot line in a **28px `--void` strip directly above the shell header**, full width and mono. The header height becomes `min(100svh − 88px, 56.25vw)`.
- It types during the transfer's dither-in and the render's bottom-to-top print. Both are on screen at arrival, so the line and the body arrive together.
- It carries no text on the image, so D17 holds. The header's measured title-block grid stays intact, because only its height changes.
- On later visits, the strip shows the line whole, with `REPRINT ×n` on the right.
- **Fallback if the strip is refused.** Keep the body position, but trigger the typing when the line is ≥50% in view, not on arrival.
- **Cost:** S.

---

## 4. Did the adjustments break anything creatively?

| Adjustment | Verdict |
|---|---|
| **E5 as a PNG tile, not a gradient** | No creative loss. **One risk:** at fractional device pixel ratios (Windows 125% and 150%, browser zoom 110%), a 4px tile with 3px cells resamples. The block then turns to mush or shows a beat pattern every few cells. Add `image-rendering: pixelated` to the tile and screenshot it at 1, 1.25, 1.5 and 2 DPR in P2. If it still beats, use an SVG `<pattern>` with `shape-rendering: crispEdges`. The test E5t checks the arithmetic, not the look; add a visual check |
| **E8 capped at 400svh** | No harm. 66 years × 5svh = 330svh, which is under the cap. If a later timeline edit ever hits the cap, show it on the ruler: the last labelled tick reads `…` before the bottom year, so the compression is honest |
| **E18 starts at `cryo-archive-06`** | **Broke the gesture** (see §2.1). Moving E18 between vaults 01–06 and vault 07 was **an improvement**. Change 1 goes one step further and folds vault 07 into the stage |
| **The Durandal line as a cold-open variant only** | **Better than my proposal.** One placement, at the most-watched spot, with no footer replay to dilute it |
| **E14 moved to the body's first line** | **Broke the beat** (see §2.4). Fixed by change 3 |
| **E3 limited to ≥1024px** | Defensible for LCP, but it left mobile undesigned. Fixed by change 2 |
| **`30,000 COLONISTS.` fully visible** instead of cropped by the fold | A small loss of the Swiss crop. It is acceptable and better for readability. The micro-size `ONE SILENCE.` carries the joke alone |
| **Section mode dropped for shells** | A minor loss: shell → shell is no longer a "mind moving between bodies" transfer. Once change 3 is in, E14 carries that beat well enough |
| **Rejecting the sticky spine** | Fine. With the spine sticky, the interval and the narrowing would have to share the viewport with a slab. Without it, they own the screen |

**Bottom line.** v2 turned a system into a story. Fix the climax's images, design the phone's first screen, and let the shell boot line be seen, and the direction is ready to build.
