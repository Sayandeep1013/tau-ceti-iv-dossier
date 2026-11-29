# Review R1: creative direction

**Reviewer:** creative director (R1). **Date:** 2026-11-29.
**Reviewed:** `EXPERIENCE-DIRECTION.md` v1.0, `MOTION-IMPLEMENTATION-PLAN.md` v1.0, against `research/00`, `research/11`, `research/13` and `DESIGN-SPEC.md` §1, §3.5–3.7, §4.
**Scope:** creative strength only. Rule compliance belongs to the other reviewer. Where an idea below sits close to a rule, I flag it for that reviewer and don't rule on it.

---

## 1. Verdict

| Axis | Score | One line |
|---|---|---|
| **Creative ambition** | **5 / 10** | A superb editorial filter wrapped around a pile of small, safe devices. It has no peak, and the opening borrows from other sites |
| **Lore through visuals** | **4 / 10** | Most of the lore reaches the reader as 11px mono strings, counters and hatch. Official images do little work beyond being correct plates |

### Why

**What is genuinely good, so it survives the cuts.**
- The three-layer law (§1) is the best idea in the document. "Paper does not move" is a real creative position, not a rule-check, and it will keep the site from turning into motion soup.
- A few devices land the lore with no explanation needed:
  - the frozen Ship (E12);
  - the toggle that sickens the chrome (E08);
  - Bishop filing himself late (research/13 idea 15);
  - the honest captions (`CAPTURE: PRESENT ORBIT`).
- The site-fiction rule (never fake the record) keeps the work honest. Keep it.

**Why it still scores low.**

1. **There is no unforgettable moment.** I took each candidate in turn:
   - The **shutter** is 320ms long and plays on every chapter hero, so it is a page-load habit, not a signature.
   - The **descent** is seven 1px squares scaling up: a wireframe screensaver placed at the dread peak, with no official image in it.
   - The **lamp** sits on two plates behind one toggle state.
   - The **404** is a page nobody visits on purpose.
   - The **replay** is about the website, not about Tau Ceti.
   - The **interval** (E07) comes closest, but it is one viewport tall and the direction treats it as a secondary beat.
2. **"Every visit is a run" is bookkeeping, not an experience.**
   - E02, E04, E05 and E06 are four views of one hidden tally, read through `IntersectionObserver` and shown in micro type in the spine, the exfil subtitle and the Codex.
   - A first-time visitor never notices any of it.
   - The one payoff that is visible (E06) needs the reader to finish the whole loop, About → Briefing. Almost nobody does that on a fan site.
   - What makes extraction feel like extraction in the game is risk. The direction removes the risk outright ("Nothing is lost"). That is the right ethics, but nothing replaces it as a feeling.
3. **Lore-through-strings outnumbers lore-through-visuals.**
   - About half of E01–E23 are, at heart, a string or a counter: E02, E04, E05, E06, E10, E14, E15, E16, E17, E20, the rangefinder labels and A26.
   - Hatch carries about ten meanings: unverified, locked, pending, unseen lamp plate, `LEFT IN FIELD`, Rook's contracts, unopened ticker entries, vault 07, the empty zone slot, Bishop.
   - Dither carries eight: transfer, plate enter and leave, toggle, lamp fringe, lamp resolve, Assassin cloak, shell print-in, the on-load fallback.
   - Glyph corruption carries three.
   - By the third page these read as wallpaper, and a device that means everything ends up meaning nothing.
4. **It is over-systematised.** The document has 30 amendments, 23 mechanics and 25 test IDs, and the "one signature moment per page" column is broken by the document's own tables:

   | Page | Devices on it |
   |---|---|
   | Shell | motif, print counter, contract flip, name assembly, Rook frame, rangefinder (6) |
   | Ship | frozen feed, descent, withheld vault, decrypt, drone (5) |
   | Zone | toggle health, lamp, numeral, quarantine tape (4) |

   research/00 point 2 says "one deliberately strange element… never two on one page". The direction keeps that rule in letter and breaks it in spirit.
5. **The reel adoptions read like a quota.**
   - Seven of the ten effects are adopted, and two of them are barely there: the flip (#6) and the agentic replay (#10).
   - Effect #2 is deferred into a Chromium-only side feature.
   - Adopting fewer, for stronger reasons, would read as taste.

### The opening 10 seconds, as written

| t | What happens (spec §5.1, E03) | Felt as |
|---|---|---|
| 0.0s | The page paints: the S2 Nightfall key art (runners posing in violet), the spine `NO SIGNAL`, and the copy block overlapping the hero | "A game website" |
| 0.5–1.3s | An acid square travels along the nav while the bar wipes in | **The official marathonthegame.com intro, reproduced** (research/00 point 15) |
| ~0.3s | The hero opens from a 2px slit in 4 steps | The Metalab slit, a 2024 agency staple |
| 1.3s | OPEN DOSSIER blinks | Also the official site's device |
| 1.8–10s | Grain crawls on the hero. Nothing else happens | — |

**Is it good enough? No.** Its two most visible beats come from somewhere else: Bungie's own site, and an agency showreel. The first image is the most "sold a game" image in the library, on the page whose stated beat is "You are handed a file, not sold a game". And the headline that should hit hardest, `30,000 COLONISTS. ONE SILENCE.`, shares a crowded copy block with a quote, a SRC line, a micro header and an acid button. The number and the silence, the two best words on the site, have to compete for attention. See N1 for the replacement.

---

## 2. The five weakest moments, and what replaces them

| # | Moment | Why it is weak | Replace with |
|---|---|---|---|
| **W1** | **The Briefing opening** (intro + E03 + the S2 key-art hero) | Borrowed vocabulary, a marketing image, and the headline buried in a busy block (see §1) | **N1 Cold open**: type, void and one small orbit capture, cut in sequence. The S2 key art moves to the mosaic or to Act 4 |
| **W2** | **E13 bulkhead descent** (Ship CH 3) | The site's climax is drawn in 1px line art with no evidence in it. Nested squares scaling toward you read as a 2004 Flash intro, not as a ship "hellbent on keeping you out". The scale-up direction is also wrong: the ship should close in on you, not open up | **N5 The narrowing**: seven official Cryo captures, each smaller in a growing void, ending at the withheld vault |
| **W3** | **Act 2 "The Fall" carried by damaged chrome** (dashed hairlines, every second `+` missing, a spine notch) | It is too subtle to be felt: nobody counts registration marks. The new plates are still "as found, present day", so nothing in Act 2 *looks* like loss. The emotional weight of the whole Story rests on hairline dash patterns | **N4 Density as layout** (the record thins: Act 2 literally has less on the page), **N3 the 30,000 block and its empty frame**, and **N2 the silence at scale** |
| **W4** | **E11 contract flip + E10 `WEAVE 000→100`** (shell pages) | The flip animates a card in order to reveal *one line*, `UPGRADES SOLD`. That hides the satire, whose whole force is seeing the same body priced six ways at once. The WEAVE counter runs inside the 240ms dither-in, too fast to read, and it is an invented number standing in for a real Bungie line | **N8 Boot line**: the official shell tagline types into the micro column during the transfer. A **static six-row contract table** goes on the pale kit sheet: every faction's offer for this body, side by side |
| **W5** | **E18 assembly replay** (and **E23 orbital view**) | Six seconds of labelled cursors placing cards is the exact "agentic build" trope the reel was named against, and it is about the website, not Tau Ceti. Calling it honest does not make it interesting. E23 is Chromium-only and carries no lore | **Nothing.** About stays a still, taped evidence locker (`-SOURCE-` tape). Spend the effort on N2 and N5 |

Runner-up, which I fold into the cuts: **the run tallies** (E02, E04, E05, E06). They are invisible to new readers. `LEFT IN FIELD` marks a reader down for using the top nav, which is the site's own wayfinding, and it relies on `pagehide`, which does not fire reliably on mobile.

---

## 3. New ideas (inside the guardrails)

The guardrails I held to:
- Official images are never altered; only X1, X2, X5 and X6 touch them.
- No text on photos.
- Hard cuts, with eases only for movement.
- One C-hum per viewport.
- Black and white, one spot colour, and acid as a state colour.
- No invented canon and no fake presence.
- No WebGL and no libraries.
- Static HTML.

Most of these ideas use composition, scale, sequencing and type rather than new effects. Cost is **S** (≤ ½ day, ≈0KB JS), **M** (1–2 days, ≤2KB JS) or **L** (3+ days).

### N1. Cold open (Briefing, first viewport). *The new opening 10 seconds*
- **Lore:** F0, L1.
- **Behaviour.** The first viewport is `--void`, the spine and one small image. The sequence runs once per session and is skippable: any key, click, wheel or touch jumps to the end state. **Every step is a hard cut; nothing eases.**

  | t | Beat |
  |---|---|
  | 0–400ms | Black. No top bar. This is the official trailers' blackout (08 §7) |
  | 400ms | Bottom-left of the content field, mono micro types `TAU CETI IV // SURFACE DATA` at 22ms per character. Then the attributed line appears whole: `"Accuracy is not guaranteed." SRC: MARATHONTHEGAME.COM [OFFICIAL]` |
  | 1.2s | The spine `NO SIGNAL` cuts in. In the same frame, `environments/tau-ceti-iv-orbit-reveal-cinematic.jpg` appears **small**: native 16:9, about 26vw wide, top-right on columns 9–12, as a captioned plate with no grain, captioned `CAPTURE: PRESENT ORBIT`. The planet is a long way away |
  | 1.6s | `30,000 COLONISTS.` cuts in, in `--f-wide` at about 11vw, set on columns 1–8 and cropped by the fold, not by the side edges. It never overlaps the plate |
  | 2.4s | `ONE SILENCE.` cuts in **at micro size** (`--t-micro`, mono), alone in the largest empty field on the screen. The silence is deliberately small: that is the scale-contrast joke |
  | 2.8s | The top-bar handshake runs, now read as the terminal coming online *after* the record. Then OPEN DOSSIER, the page's only acid control. It does not blink: blinking is the official site's device |
  | 3–10s | **Nothing moves.** The plate is a still, so it has no grain. The page holds its silence |

- **States.** Reduced motion and no-JS show the end state. All text is in the DOM from the start.
- **Variants on a return visit.** See N7. After a full loop, the E06 line takes the first typed line. At most one variant shows at a time.
- **Why it's memorable.**
  - It is the only game-fan site that opens on type and absence instead of a key-art hero.
  - The giant/micro contrast (research/00 point 9) makes the copy into the image.
  - It sets up N2, so the opening line pays off two pages later.
- **Cost:** S. CSS `animation-delay` steps, a `sessionStorage` flag and an input listener of about 0.3KB.
- **For the compliance reviewer:** this replaces the S2 key-art hero on the Briefing. LCP becomes the small plate, which helps LCP.

### N2. The silence at scale (Story, between Acts 2 and 3). *The single unforgettable moment*
- **Lore:** L1, L2. Decades with no contact; the record holds nothing.
- **Behaviour.** E07, made physical:
  - **Length.** The `--void` block's height is proportional to the undocumented span between the bracketing years from `timeline.js`, at **5svh per year**. For example, 2827 → 2893 is 66 years ≈ 330svh, about three and a half screens.
  - **The only text.** One sticky, centred line: `INTERVAL // NO RECORDS RECOVERED`.
  - **The only marks.** A hairline year ruler in the left gutter: one 8px tick per year, with every tenth tick labelled `2830`, `2840`… in mono micro. These are inert layer-A marks that pass only because the reader scrolls.
  - **The badges.** The bracketing years at top and bottom carry their `[COMMUNITY]` badges.
  - **No counter, no motion, no grain.** It is the only stretch of the run with nothing to read.
  - **The exit.** A hard cut into Act 3 at its densest (N4): the record floods back.
  - **Accessibility.** A `[ SKIP INTERVAL ]` link is the block's first focusable element, and the ruler is `aria-hidden`.
- **Why it's memorable.** The reader *spends time* in the silence the Briefing promised. Duration is a medium that no effect can fake. It is honest by construction: it shows absence and claims nothing.
- **Cost:** S. Pure CSS, plus a `calc()` from the two years at build time.
- **Lore caution.** The years are community-sourced (G13), so the ruler shows only the span between badged rows, never a new date.

### N3. 30,000, and then the empty frame (Story, Act 1 → Act 2)
- **Lore:** L1. 30,000 colonists, and contact lost.
- **Behaviour.**
  - **Act 1.** A unit block of exactly **30,000 cells**: 150 × 200 cells of 3px on a 4px pitch, so 600 × 800 CSS px. It is one static repeating background tile, sized so the count is exact, on columns 8–12 beside the colony plate. The caption reads `30,000 // UESC MARATHON COLONISTS [OFFICIAL]`, with the 24,000 conflict noted as `[COMMUNITY]`. On mobile it uses a 2px pitch (300 × 400) and keeps the count.
  - **Act 2.** In the same grid position at the same size, only the 1px outline of the block remains, empty. The caption reads `30,000 // CONTACT LOST [OFFICIAL]`.
  - **Motion.** None. The change happens between two places on the page, not in time.
- **Why it's memorable.** A number becomes a mass, and the mass becomes an outline. The reader recognises the same object, emptied. It uses composition and repetition only.
- **Cost:** S. Two CSS blocks.
- **For the compliance reviewer:**
  - Identical squares on an orthogonal grid are a unit chart, not a mixed-glyph "glyph map" (guardrail 1).
  - It claims no population after the loss of contact (research/13 "must not claim").

### N4. Density as layout: the record thins, floods, then stops (Story Acts 1–4)
- **Lore:** L2, L3, L12. The research already says Act 3 is dense "because everyone is recording". Make that literal in composition, rather than in hairline styles.
- **Behaviour.** Each act's grid has its own density:

  | Act | Composition | What it means |
  |---|---|---|
  | **1** | The full 12 columns; normal rhythm | The record is whole |
  | **2** | The text column narrows to 4 columns. Plates drop to inset width (≤ 560px). The void takes 70% of each row. Every badge is hatched | The page is *visibly emptier*, and its hatched badges are the honest state of the evidence |
  | **3** | 0px gutters. Rows are 30% tighter. The mosaic butts straight against the cards. `LINKED nn` and the `-RECORD-` tape stay | Crowded, like an era where everyone records |
  | **4** | The grid ends **unprinted**: after the last real row (`2026-12-08 // SYMBIOSIS`), two rows of empty grid cells carry only their `+` registration marks, then one hatched row: `MARCH 2027 // NOT YET FILED [OFFICIAL: ANNOUNCED]`. The page has no closing hairline | The story is still printing |

  The dashed hairlines can stay as a secondary layer. They stop being the main carrier.
- **Why it's memorable.** The reader *feels* the record get thin and then thick without reading a word about it.
- **Cost:** S–M. Per-act CSS only.

### N5. The narrowing (Ship CH 3; replaces E13)
- **Lore:** L7. "A ship that seems hellbent on keeping you out."
- **Behaviour.**
  - **Stage.** A 300svh section with a sticky 100svh stage. Scroll steps through **seven official Cryo captures**, one per step, each a hard cut, in this order:
    1. `cryo-archive-07`
    2. `cryo-archive-05`
    3. `cryo-archive-01`
    4. `ref-artblast-saleemi-cryo`
    5. `cryo-archive-02`
    6. `ref-artblast-astra-cryo-control`
    7. `cryo-archive-04`
  - **Scale.** Each capture is shown at native aspect, centred, with no crop. Its width steps down: 92vw, 72, 56, 42, 30, 20, 12vw. Each step, the void around it grows, so the ship closes in on you.
  - **Motion.** Only `transform: scale` steps on the box, or one `<img>` per step toggled by a `view()` timeline with `steps(7)`. The image itself is never altered.
  - **Readout.** `DECK 01 // CAPTURE 0n/07` sits in the left gutter. It says CAPTURE, not VAULT, because no image is vault-specific and saying so would invent canon.
  - **End.** The last step hard-cuts the 12vw capture into a hatched panel of the same size: `[ OPEN VAULT 07 ] // ACCESS WITHHELD` (E14).
  - **The rest of the page.** The Ship has no grain, so nothing hums. With sound on, the drone is the only thing alive on the page.
- **Why it's memorable.** It is the reel's tunnel turned inside out. Instead of flying forward into space, you are pushed out by a shrinking aperture of real evidence. It is the site's art showcase and its dread peak in the same gesture.
- **Cost:** M. CSS scroll timeline, seven lazy AVIFs; most are small at their final widths.
- **Caption rule.** Every capture's caption is visible beside it, never on it.

### N6. The lineup (faction index; replaces the rail + hero template there)
- **Lore:** L5. Six owners of the work; a proxy war.
- **Behaviour.**
  - The six agent strips (`ref-wiki-agent-*.png`, native 1:3.2) are butted with **0px gutters** at about 80svh: one wall of sponsors, read left to right like a shelf of competing products.
  - Under each strip is a `--void` caption cell: `CYAC // AGENT: ONI [COMMUNITY]`.
  - Then a hairline, `OPPOSING FORCE`, and the UESC as a **16:9 plate that does not fit the format** (`uesc-speaker-towers.jpg`): the enemy breaks the lineup.
  - Hover or focus inverts the caption cell only (layer B).
  - No motion.
- **Why it's memorable.** All three indexes currently share one template, which reads as monotony. This one shows the proxy war as a composition. It uses official images at native size and needs no effect.
- **Cost:** S.
- **For the compliance reviewer:** check source resolution (317px wide strips displayed at about 240px wide is a downscale, which is fine).

### N7. He took the first line (returning cold open; replaces E16's footer placement)
- **Lore:** L8. "Durandal is back."
- **Behaviour.**
  - After the reader decrypts the Ship CH 2 gate, the **next session's** cold open (N1) types a different first line: `"SOMEWHERE IN THE HEAVENS, THEY ARE WAITING."`, then `SRC: OPENING CUTSCENE (VIA MARATHONWIKI) [COMMUNITY]`.
  - Nothing else changes.
  - Optional: keep the footer epigraph too, but static, with no corruption replay.
- **Why it's memorable.** The site's opening sentence has been changed by what you read. The reader notices it on arrival, in the most-watched spot on the site, instead of in a footer nobody reaches. It is not fake presence: it is a quote shown because of the reader's own act.
- **Cost:** S. One `knowledge` flag.

### N8. Boot line (shell pages; replaces E10's WEAVE counter)
- **Lore:** L4. A consciousness moved into a new body.
- **Behaviour.**
  - On arrival, and on shell → shell moves through the roster (A15), the render prints in bottom-to-top as already planned.
  - While it does, the micro column types that shell's **official** tagline in quotes, with `[OFFICIAL]`. Examples:
    - `"Initiating consciousness transfer to DESTROYER SHELL"`
    - `"Neural sync initiated with ASSASSIN SHELL"`
    - `"ROOK ONLINE // ARCHETYPE: SCAVENGER"`
  - The typing takes about 1s. It is not crammed into 240ms.
  - On later visits, `REPRINT ×n` may sit under it as a static line.
- **Why it's memorable.** Bungie wrote the best lore string for this moment. Our invented percentage was a weaker copy of it.
- **Cost:** S.
- **For the compliance reviewer:** these are quoted marketing taglines with attribution, not Bungie HUD chrome reused as our own UI.

### N9. The dropout (sound, opt-in; replaces E15 Arachne's silence)
- **Lore:** L1, L2. Silence should belong to the colony, not to a joke on one faction page.
- **Behaviour.**
  - With sound on, entering N2's interval runs the 300ms tape-stop (the existing 404 cue), then mutes the master bus.
  - The sound toggle reads `NO SIGNAL` until the reader leaves the block.
  - On the hard cut into Act 3, one detuned tone plays (the tail of the page-change swell): the record returns.
  - Inside the block, every input cue is suppressed.
- **Why it's memorable.** A reader who opted into sound *hears* the silence begin. It is the one composed sound moment on the site, rather than a hundred ticks.
- **Cost:** S. About 0.3KB in `sound.js`.

### N10. The missing picture (Story Act 1)
- **Lore:** F0, L1, G2. No image of the colony before the fall exists.
- **Behaviour.**
  - Beside the present-orbit hero, Act 1 shows an **empty plate frame** at the same size: corner nodes, a 1px `--line` border and no hatch, captioned `CAPTURE: NEW CASCADIA, PRE-FALL // NONE IN RECORD`.
  - It shares N3's grammar on purpose: **an empty frame means it never existed in the record, or it is gone**, while hatch keeps its single meaning, "not cleared".
- **Why it's memorable.** The gap in the evidence becomes the image. Most fan sites would fake this shot.
- **Cost:** S.

**How the ideas join up.** N1 says "one silence". N3 and N10 show the colony as a number and as a missing picture. N4 thins the record. N2 makes you live through the silence, and N9 lets you hear it. N4 floods the record back. N5 closes the ship around you. N7 brings the voice from the ship back to the front door. That is one visual story told through composition, with almost no new effects.

---

## 4. Cut (it dilutes the best ideas)

| Cut | Why |
|---|---|
| **E18 assembly replay**, **E23 orbital view** | Off-lore and self-referential; T9 and T11 cost build time for nothing the reader learns |
| **E11 contract flip** | It animates a reveal that should be a juxtaposition. Ship the static six-row table instead |
| **E10 `WEAVE 000→100`** | Unreadable at 240ms, and an invented number where an official line exists (N8) |
| **E04 `RETAINED` subtitle**, **E05 `LEFT IN FIELD`** | Duplicate tallies. `LEFT IN FIELD` marks readers down for using the nav and depends on unreliable `pagehide`. Keep the E02 meta-strip count and the E17 ticker as the single quiet record of progress |
| **E15 Arachne's silence** | Needs sound on, plus that page, plus noticing an absence. Its idea moves to N9, where it carries the colony's story |
| **E03 shutter on every chapter hero** | Restrict it to the **Ship heroes only**, as a blast door (L7). Ten slit-reveals across the site make it a tic |
| **The acid-square nav intro and the OPEN DOSSIER blink** | Both are lifted from the official site, which conflicts with the originality guardrails in spirit. N1 re-sequences the handshake to *follow* the cold open. Drop the blink |
| **A17: 300ms `CALIBRATING` on every exfil band** | A ritual repeated about 30 times is a delay. Keep the 1100ms hold for the **Story finale only**, so the one real extraction feels like one |
| **E13 as 1px squares** | Replaced by N5 |
| **Rangefinder `X 041 Y 067` coordinates** | The 2025 "cursor coordinates" trend; it is noise. Keep `PLATE nn` and `FEED LIVE` / `FEED FROZEN` / `LAMP` only. The context labels are the clever part |
| **E21 name assembly as a separate first-visit flourish** | Keep it only inside the A15 shell → shell transfer, alongside N8. The shell page already has its motif as its strange element |
| **Reel #2 and #6 as "adopted"** | Say plainly that four reel ideas fit: **#1 lamp, #3/#4 404, #7 (as N5), #8 (Ship only)**. Fewer, stronger picks read as taste |

**One process note.** Make §2's "signature moment" column binding: **one per page**, and everything else on the page is apparatus. If a page needs two, cut one. The checklist in §9 tests compliance; add a tenth question: *"Would a first-time visitor notice this without being told? If not, is it worth its build cost?"* Most of the E-series fails that question, and N1–N10 are built to pass it.
