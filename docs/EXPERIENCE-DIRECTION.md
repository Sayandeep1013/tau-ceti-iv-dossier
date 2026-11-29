# TAU CETI IV // EXPERIENCE DIRECTION: telling the lore through the visuals

**Author:** design lead. **Version 2.1**, 2026-11-29.

## Review history

| Round | Review | Result | File |
|---|---|---|---|
| R1 | Compliance | ACCEPT WITH FIXES, 5/10 | `research/review-R1-experience.md` |
| R1 | Creative | 5/10 ambition, 4/10 lore through visuals | `research/review-R1-creative.md` |
| R2 | Compliance | ACCEPT WITH FIXES, 6/10 | `research/review-R2-experience.md` |
| R2 | Creative | 7.5/10 ambition, 7/10 lore through visuals | `research/review-R2-creative.md` |

v2.0 adopted R1's creative ideas N1–N10, apart from W4's static contract table: one more device on the shell page, and the satire is carried by the faction lineup. It also made R1's cuts and fixed R1's compliance findings.

v2.1 applies:
- every R2 compliance finding, with dispositions in `review-R2-experience.md` §4;
- R2's three creative changes: the narrowing re-sequenced, the mobile Briefing composed, the boot strip above the shell header;
- the Cryo Archive zone made consistent with the frozen ship.

**v2.1 has not been re-reviewed.**

## What this is

`DESIGN-SPEC.md` v1.5 says what each element looks like. This document says:
- what each element **is** in the fiction, how it **behaves** because of that, and **where** it lives and why;
- how a reader **finds what they came for**;
- which outside motion ideas the site adopts, translated into Marathon's grammar.

The build is in `MOTION-IMPLEMENTATION-PLAN.md`.

**Precedence.**
- §8 lists amendments A1–A28 to DESIGN-SPEC v1.5.
- §9 audits each one as clause → test → result, and lists what is still open.
- Where an amendment and the spec disagree, the amendment wins. Everything else in the spec stands.
- Phase 0 of the plan merges the amendments into v1.6, rebuilds the spec's §16 audit, and closes the open items.

**Evidence.**

| File | What it holds |
|---|---|
| `research/13` | Lore facts F0 and L1–L12, gaps G1–G17 |
| `research/10a`, `10b` | The reel teardowns |
| `research/11` | Scouting #1–#28 |
| `research/12` | Browser support and budget |
| `research/06` §2 | The timeline |
| `research/sources/reel/` | The reel's frames |

---

## 0. The idea

**The site tells one story through composition, not effects.** A colony of 30,000 went silent, a century passed, and the silence is being looted.

The reader is an Analyst handed a recovered file. Each page is entered and left the way a run is:
- **infil:** OPEN DOSSIER, or a page change;
- **transfer:** render out, handshake, print in;
- **exfil:** the band at the page foot.

Nothing is scored, tallied or taken away.

**Four rules.**
1. **Official images are evidence.** They are never animated, warped, recoloured or written on (D1, D16, D17). Motion happens to frames, masks and chrome. Only the closed treatments X1–X7 touch an image.
2. **Nothing moves without an in-world reason** (§1).
3. **The site never fakes the record.** There is no invented canon, presence or date. Invented devices describe only the reader's own session.
4. **One signature per page.** Everything else is apparatus.

---

## 1. The three-layer law

Every element belongs to exactly one layer, and its layer decides how it may move. **Name the layer, or cut the element.**

| Layer | In the fiction | May move… |
|---|---|---|
| **A. The Record** | Recovered documents and captures: file IDs, badges, captions, plates, hatch, registration marks, the spine as file tab, kit sheet, threat eval, empty frames | **Never by itself.** It changes only when the Analyst acts on it (open, decrypt, toggle, inspect), or where the story says it is damaged (chrome states) |
| **B. The Terminal** | The reading apparatus: top bar, cursor, focus, toggles, buttons, transfer, typing, sound | **Only in reply to input,** including scroll and arrival. It resolves within DESIGN-SPEC §3.5 durations |
| **C. The Signal** | What the reader did not ask for. **C-hum** is the machinery of a live feed: grain, sonar ring, ticker, drone. **C-intrusion** is the world getting into the record: chrome damage, lattice, 404 scatter | **Unbidden, but rationed.** At most one C-hum per viewport (C9). C-intrusion never touches images or reading text, and §5 lists every one |

Scroll is input. "Ambient" in C9 means C-hum (A2).

---

## 2. The run, page by page

The **signature** column is binding: exactly one per page.

| # | Page | Lands | Plants | Beat | **Signature** (§7) |
|---|---|---|---|---|---|
| 1 | Briefing | F0, L1 | L4, L9 | **Curiosity.** You are handed a file, not sold a game | **E3 Cold open.** Black; our file ID typed; a small, far planet; `30,000 COLONISTS.` giant; `ONE SILENCE.` at micro size, alone in the largest empty field |
| 2 | Story Act 1 | L1 | L7 | **Wonder, thinly held** | (The Story's signature is the interval, row 4.) Composition: E5 the 30,000 block, E6 the missing picture |
| 3 | Story Act 2 | L2 | L8 | **Unease. The record thins** | Composition: E7 (the page empties) and E5's empty frame |
| 4 | Story interval | L1, L2 | — | **The silence, lived** | **E8 The interval at scale:** 45 years of black, 5svh per year |
| 5 | Story Act 3 | L3–L6 | L11 | **The record floods back** | Composition: E7 at its densest |
| 6 | Story Act 4 | L9, L12 | — | **Still printing** | Composition: E7's unprinted end, the violet spine, the lattice |
| 7 | Story finale | L11 | — | **Relief, then ambivalence** | Hold-to-exfil (spec) |
| 8 | Zones | L10, L9 | — | **Fieldwork** | Dire Marsh and Perimeter: **E10 the toggle**. Dire Marsh's night state includes E11 the lamp. Outpost and Cryo Archive: **E13 the stepped numeral** |
| 9 | Shells | L4 | L5 | **Complicity** | The shell's §6.3 motif (spec). Apparatus: **E14** the boot strip, Bungie's own transfer line typed above the header during the print-in |
| 10 | Factions | L5, L6 | — | **Cynicism** | Index: **E15 the lineup**. Faction page: the agent strip (spec) |
| 11 | Ship | L7, L8 | — | **Peak dread** | **E18 The narrowing:** six captures from empty halls to the thing watching, each smaller, then the closed vault 07 door. Apparatus: E16 frozen feed, E17 blast-door shutter |
| 12 | Codex | F0 | — | **Reflection** | The ticker (E20) |
| 13 | About | real world | — | **Disclosure** | The taped evidence locker (spec) |
| — | 404 | — | — | **Loss** | **E21** Scatter and fragments |
| ↺ | Next session, after the Durandal decrypt | L8 | — | **He followed you** | **E4:** the cold open's first typed line is his |

**The visual story in one sentence.** E3 says "one silence". E5 and E6 show the colony as a number and as a picture that does not exist. E7 thins the record. E8 makes you live the silence, and E9 lets you hear it. E7 floods the record back. E18 closes the ship around you. E4 brings the ship's voice back to the front door.

---

## 3. Element behaviour bible

L = layer; RM = reduced motion. Under RM every element shows its end state, and **every feature still works** (A3).

### 3.1 Structure and chrome

| Element | L | In-world | Trigger → behaviour | Where, and why | Never |
|---|---|---|---|---|---|
| **Spine slab** | A | The file tab. Polarity (a), the subject's flood, means *belongs to its subject*. Polarity (b), black with acid ink, means *the Analyst's working file* | The over-scale settle plays once per chapter (spec §8). Zone↔zone and faction↔faction moves keep it on screen and hard-cut the flood (A13) | Left 20% of the chapter opener (L1). Content below the opener runs full width | Chosen for looks |
| **Meta strip** | A | The catalogue card | `RECOVERED nn/NN` (E2) | Inside the spine | Scroll %, clocks |
| **File IDs** | A | Catalogue numbers | Static. Pending records show `---` (A24) | Headers, meta strip, captions | Animating outside DECRYPT |
| **Badges** | A | Source reliability, which is also the real canon status (A22) | Static | Every claim. In Act 2 nearly all are hatched | Self-upgrading |
| **45° hatch** | A | "Not cleared": locked, unverified, pending, not yet recovered (C8) | Static | Badges, vaults, the empty zone slot, the X7 veil | Meaning "never existed" |
| **Empty frame** | A | "None in record": gone, or never in the record | Static: corner nodes and a 1px `--line` border, no hatch | E5 (Act 2), E6 (Act 1) | Hatch inside it |
| **`+` marks** | A | Print registration | Static. Act 2 loses every second `+` (secondary to E7). Act 4's unprinted rows carry only `+` marks | Plate, card and band corners | — |
| **Edge tape** | A | Sealing tape. `-RECORD-` (Act 3), `-SOURCE-` (About), `-QUARANTINE-` (Dire Marsh, E12) | Static | Those three places | Over images |
| **Top bar** | B | The terminal header | Hover inverts. No intro (A5) | Fixed, 60px | Hiding on scroll |
| **Footer epigraph** | A | An attributed official line (A16) | Static | Every page except the Briefing, whose cold open carries the same line (A4) | Unattributed lines |

### 3.2 Evidence (official images)

| Element | L | In-world | Behaviour | Where | Never |
|---|---|---|---|---|---|
| **Hero** | A + C-hum | A live uplink feed: X1 grain | Static | Chapter openers. No Briefing hero (E3). **No grain on the Ship or the Cryo Archive zone** (E16) | Text on it; picture motion |
| **Ship hero** | A | A blast-door view | E17 shutter, once | Ship CH 1, CH 3 | Grain |
| **Plate** | A | An archived still | X2 on entering and leaving (CSS Bayer masks, A9) | Mosaics, captures | Zoom, tilt, warp |
| **Night plate** | A | A capture not yet recovered in the dark | Under the X7 veil until inspected (E11) | Dire Marsh `[NIGHT]` | Text on the veil |
| **Narrowing capture** | A | The ship's interior, ever farther away | One at a time, native aspect, at a stepped width. Only the §7.1 frame-bar crop on `ref-artblast-*` (E18) | Ship CH 3 | Other crops, grain |
| **Bio art** | A | The UESC's threat-file art | As-is (D16) | Shell body | Overlay |

### 3.3 The Terminal

| Element | L | Trigger → behaviour | Where | Never |
|---|---|---|---|---|
| **Rangefinder** (A14) | B | `pointer: fine`, ≥768px. 8px snap, no easing. Labels: `PLATE nn`; `FEED LIVE` on heroes; `FEED FROZEN` on Ship and Cryo Archive heroes; `LAMP` on night plates. RM: off | Plates, heroes | Coordinates, trails |
| **L-brackets** | B | Snap on with focus, exactly one | Focus, selection | Decoration |
| **OPEN DOSSIER** (acid) | B | Press → transfer to Story. No blink (A5) | Briefing | A second acid control |
| **Exfil band** (acid) | B | Press or Enter → transfer. The finale keeps its 1100ms hold; Esc cancels | Every page except the Briefing and 404 | Delay rituals |
| **DECRYPT** | B on A | 3 × 60ms glyph corruption with X3, then resolve; remembered (spec). Without JS: native `<details>` | Story teasers, Ship CH 2, Vault 07 | — |
| **Typing** | B | First view only. The real text is in the DOM from the start | Titles, terminals, E3, E14 | Body copy |
| **Toggle** | B | Swaps hero, plates and flood, and sets chrome health (E10) | Dire Marsh, Perimeter | Both states at once |
| **Transfer** | B | Out 160ms → handshake 120ms → in 200ms, bottom to top: **≤ 500ms in total**, which is the whole cover time. Section mode keeps the spine. With no View Transition support, a CSS veil dithers off in 200ms (A13) | Global | Cover over 500ms |
| **Sound** (opt-in) | B; drone = C-hum | Spec §9 plus E9 | Global; drone on Ship and Cryo | Autoplay |

### 3.4 The Signal

| Element | Kind | Behaviour | Where |
|---|---|---|---|
| X1 grain | hum | 4%, 12fps | Heroes, except on the Ship and the Cryo Archive zone (A10) |
| X5 ring | hum | From the hero's focal point (A11) | Recon hero |
| Codex ticker | hum | Opened entries in full; unopened ones as `ITEM: ░░░░` (E20) | Codex |
| Drone | hum | Opt-in sound only | Ship, Cryo Archive |
| Chrome states | intrusion | §3.7; state 4 renamed (A6); set on zones by the toggle (E10) | Story; Dire Marsh night; Perimeter Symbiosis |
| X4 lattice | intrusion | Static: a record still printing | Act 4; the Perimeter-Symbiosis spine |
| 404 scatter | intrusion | Plays once, then rests (E21) | 404 |

---

## 4. Wayfinding

| Intent | Path | What helps |
|---|---|---|
| **"Tell me the story"** | Briefing → OPEN DOSSIER → Story → Exfil → … | One chain. The Exfil band names the next file; `→` / `←` move next and previous |
| **"Show me one thing"** | Top bar → index → item, or Codex `/` | One click or one arrow key selects. Item pages lead with the facts |
| **"What does X mean?"** | `/` anywhere | Each Codex record lists the pages that use it (`LINKED nn`) |
| **"Skip the theatre"** | Any input during E3; `[ SKIP INTERVAL ]` (E8); `[ SKIP TO VAULT 07 ]` (E18); `[ RECOVER ALL ]` (E11) | No effect ever stands between a reader and content for more than one input |

**Where am I?** The spine names the file, the meta strip shows how much is recovered, and the current link has the acid underline. On mobile, the spine band names the file.

**Shortcuts** (footer keybind chips):

| Key | Action |
|---|---|
| `/` | Search |
| `←` / `→` | Previous / next file |
| `D` | Decrypt |
| `M` | Sound |
| `Esc` | Skip, or close |

---

## 5. Placement map

If a motion is not listed here, it does not ship. Per viewport: at most one C-hum and one acid control.

| Template | Signature | B: input and arrival motion | C-hum | C-intrusion | Sound (opt-in) |
|---|---|---|---|---|---|
| **Briefing** | E3 (E4 variant) | E3 sequence; transfer; spine settle; OPEN DOSSIER; rangefinder on the mosaic | none | none | Ticks; commit |
| **Story** | E8 | Transfer; spine settle; rangefinder; DECRYPT; finale hold; Exfil press; plate X2 | X1 on the Act 1 and Act 4 heroes | Chrome states; X4 in Act 4 | Typing; decrypt; E9 |
| **Zone with toggle** (Dire Marsh, Perimeter) | E10 (Dire Marsh night includes E11) | Transfer (section mode); spine settle; toggle; E11; rangefinder; plate X2; Exfil press. The numeral is static | X1 | Chrome state via the toggle | — |
| **Zone without toggle** (Outpost, Cryo Archive) | E13 | Transfer (section mode); spine settle; E13; rangefinder; plate X2; Exfil press | X1 on Outpost; **none on Cryo Archive** | none | Drone (Cryo Archive) |
| **Shell** | §6.3 motif | Transfer; E14 boot strip; rangefinder; plate X2; Sentinel cell (A12); Exfil press | X1, or X5 on Recon | none | Ticks |
| **Shell / zone index** | Rail (spec) | Transfer; rail selection; OPEN FILE; Exfil press | X1 on heroes (none on the Cryo Archive hero) | none | Ticks |
| **Faction index** | E15 | Transfer; caption inversion; Exfil press | none | none | Ticks |
| **Faction** | Agent strip | Transfer (section mode); spine settle; rangefinder; Exfil press | none | none | Ticks |
| **Ship** | E18 | Transfer; spine settle; E17; DECRYPT; vault OPEN; E19; Exfil press | none, or the drone | none | Drone |
| **Codex** | Ticker | Transfer; spine settle; search; filters; typing; Exfil press | Ticker | none | Typing |
| **About** | Taped locker | Transfer; spine settle; purge; Exfil press | none | none | Ticks |
| **404** | E21 | Transfer in; fragments | none | Scatter (once) | Tape-stop |

---

## 6. The reel, translated

The reel is Charles Liu, "10 website effects that don't feel like AI slop", 2026-11-28. Its frames are in `research/sources/reel/`, and the teardowns are in research/10a and 10b. The test for each effect: **does the idea behind it tell a Marathon truth when expressed in Marathon's grammar?**

**Four ideas ship in translated form. For the six that don't, the table gives the circumstance under which they would fit.**

| # | Effect (site) | What it really does | Verdict | Circumstance on our site | Why |
|---|---|---|---|---|---|
| 1 | Liquid cursor reveal (Lando Norris) | The cursor uncovers a hidden layer | **Adopt, translated** | **E11 the lamp,** Dire Marsh `[NIGHT]`: a square lamp with a Bayer fringe uncovers plates under the X7 veil | Night Marsh is survival with sight lost (research/13 idea 6). Fluid becomes a square and a dither (C10, X2) |
| 3 + 4 | Click momentum (Lusion) + particle disintegration (igloo.inc) | Physics bodies; a form dissolving | **Adopt, merged** | **E21**, 404: about 400 square fragments, rotation locked, that you can knock | The official "lost data" look is a square-pixel scatter (08 §7). Never on an official image |
| 7 | Hyperspace tunnel (joshpuckett.me) | Scroll flies you through images | **Adopt, inverted** | **E18 the narrowing,** Ship CH 3: pushed *out* through shrinking official captures to a closed door | "A ship that seems hellbent on keeping you out" (L7). It is the art showcase and the dread peak together |
| 8 | Clip-path reveal (Metalab) | An image opens from a slit | **Adopt, Ship only** | **E17**, the Ship heroes | A door on the ship; a tic anywhere else |
| 2 | 3D page flythrough (Shopify Editions, HTML-in-canvas) | The DOM as a plane you fly over | **Reject for v1** | It would fit only as an opt-in "evidence table" sitemap on About, if HTML-in-canvas leaves Chromium-only status and passes a keyboard and screen-reader audit | It is Chromium-only today (stable in Chrome 157, research/12 §1), and it carries no lore |
| 5 | Genie scroll (synchronized.studio) | Images pinch with scroll velocity | **Reject** | None. Every candidate surface is either an official image (D16) or text people read | Distortion contradicts M1 and §3.6 |
| 6 | Product flip (Mana) | A label swaps mid-turn | **Reject** | It would fit only on a page about sponsor livery, if Bungie published per-faction shell variants as separate images. Even then a static side-by-side would say it better | The lineup (E15) tells the one-body-many-owners satire without motion |
| 9 | Cylinder carousel (outpacestudios.com) | Cards bent around a cylinder | **Reject** | None. Shell Select is flat (09 §2a), and bending art is distortion (D16) | — |
| 10 | Agentic build (Sahir Veerancheri; offline) | AI cursors build the page | **Reject** | It would fit only with real concurrent readers, shown honestly as their own anonymous presence, which needs a backend this static site does not have (D7) | A scripted version would be fake presence (research/13) |

**Scouted effects adopted** (research/11):

| # | Effect | Used as |
|---|---|---|
| 1 | Bayer masks on View Transitions | The transfer, and X2 everywhere |
| 8 | Glyph decode | DECRYPT |
| 9 | `steps()` typing | E3, E14, titles |
| 14 | Stepped scroll reveals | E13, E18 |
| 21 | Rangefinder labels, no coordinates | The media cursor |
| 27 | Persistent spine | Zone↔zone and faction↔faction only |

**Scouted effects rejected:**

| # | Effect | Why |
|---|---|---|
| 15 | Scroll counter | Layer A is inert |
| 17 | Sticky spine | Conflicts with L1 |
| 23, 24 | Slice-offset fault; audio meter | Each needs a rule change for little gain |
| 7, 10, 11 | Type flourishes | Device count |
| — | Everything rated Low | — |

---

## 7. The mechanics (E1–E21)

Strings are site fiction unless badged. Quotes use the §10 `SRC: BUNGIE / <source>` format.

| ID | Name | Lore | L | Behaviour and strings | RM / no-JS |
|---|---|---|---|---|---|
| **E1** | State model | F0 | — | One `localStorage` key, `tc4`, holding **knowledge only**: decrypted gates, opened vaults, opened Codex entries, recovered lamp plates, recovered record IDs, `shellsSeen`, `durandal`. The session flag `coldOpenSeen` is in `sessionStorage`. Nothing leaves the browser. About has `[ PURGE LOCAL RECORD ]`. If storage fails, everything works per page view | Same |
| **E2** | Recovered count | F0 | A | A record (dossier card, Codex entry, plate) is recovered once ≥50% of it is visible **or** it covers ≥50% of the viewport, continuously for 1s. The meta strip reads `RECOVERED 07/23` | Same |
| **E3** | Cold open | F0, L1 | B | **Briefing at ≥1024px, once per session.** Hard cuts via `visibility`, never opacity. **0ms** black, top bar idle. **400ms** `FILE TC4-BR-00-001 // RECOVERED DOSSIER` types (22ms per character); then `"Accuracy is not guaranteed." SRC: BUNGIE / MARATHONTHEGAME.COM [OFFICIAL]` appears whole. **1.2s** the spine `NO SIGNAL` and a **small plate**, `environments/tau-ceti-iv-orbit-reveal-cinematic.jpg` (native **2:1**, spanning columns 9–12, captioned `CAPTURE: PRESENT ORBIT`, no grain), cut in. **1.6s** `30,000` / `COLONISTS.` cuts in on **two lines**, wide 700, sized by `fitText` with its ceiling raised to `--t-super`, inside columns 1–8, never overlapping the plate (CO3). **2.4s** `ONE SILENCE.` at `--t-micro`, alone in the largest empty field. **2.8s** OPEN DOSSIER. **3s on:** nothing moves. Any key, click, wheel or touch jumps to the end state. **Directly below the first viewport** is a `--void` copy row: the official "left Mars… Then… silence." line from §10, with `SRC: BUNGIE / CRYO ARCHIVE OVERVIEW [OFFICIAL]`, then the mosaic | RM, no-JS and below 1024px: end state. **Mobile end state:** spine band `NO SIGNAL`; the typed and attributed lines; `30,000` / `COLONISTS.` full width, sized by `fitText`; then 30svh of void; `ONE SILENCE.` micro, right-aligned; the orbit plate full width at 2:1; OPEN DOSSIER; the quote row |
| **E4** | He took the first line | L8 | A | After the Ship CH 2 decrypt, E3's first typed line becomes Durandal's 2888 message, in quotes, then `SRC: OPENING CUTSCENE (VIA MARATHONWIKI) [COMMUNITY]`. The inline head script picks the line. Nothing else changes | Same |
| **E5** | The 30,000 block | L1 | A | Act 1: exactly **30,000 cells**, 3px squares on a 4px pitch, 150 × 200 in a fixed 600 × 800px box, drawn from one repeating PNG tile with `image-rendering: pixelated`. It sits beside the colony plate. Caption `30,000 // UESC MARATHON COLONISTS [OFFICIAL]`, with a `[COMMUNITY]` note on the manual's 24,000. Below 1024px: 2px pitch, 300 × 400px. Act 2, same position: the empty frame, `30,000 // CONTACT LOST [OFFICIAL]`. **Open risk** (§9, guardrail 1) | Static |
| **E6** | The missing picture | F0, L1, G2 | A | Act 1, beside the present-orbit hero: an empty frame of the same size, captioned `CAPTURE: NEW CASCADIA, PRE-FALL // NONE IN RECORD`. This is true of the dossier: no pre-fall image exists (09 §7.2) | Static |
| **E7** | Density as layout | L2, L3, L12 | A | **Act 1:** 12 columns. **Act 2:** text in 4 columns. The two Act 2 plates are ≤560px insets on **alternating rows**, `ref-artblast-markham-dire-marsh` at columns 1–4, then `ref-artblast-mayle-perimeter-lighting` at columns 9–12, so the void takes about 70% of each row. Nearly all badges are hatched. **Act 3:** 0px gutters, rows 30% tighter, `-RECORD-` tape, `LINKED nn`. **Act 4:** after the last real row, two rows of empty cells carry only `+` marks, then one hatched row, `MARCH 2027 // NEW ZONE ANNOUNCED [OFFICIAL]`, and no closing hairline. The §3.7 chrome states stay as a secondary layer | Static |
| **E8** | The interval at scale | L1, L2 | A | At the end of the Act 2 chapter: a `--void` block **5svh per year**, from the last Act 2 row (2827, the Anomaly) to the first Act 3 row (2872–85, runner and shell history). Both rows come from 06 §2. That is **45 years, 225svh**, computed at build time from `timeline.js` and capped at 400svh. **No 06 §2 row falls inside the span.** One sticky centred line, `INTERVAL // NO RECORDS RECOVERED`. A left-gutter ruler with an 8px tick per year, every tenth labelled (`aria-hidden`). Badged bracket years at top and bottom. `[ SKIP INTERVAL ]` is its first focusable element. It ends with a hard cut into the dense Act 3 | Static |
| **E9** | The dropout | L1, L2 | B | Sound on only. Entering E8: a 300ms tape-stop, then the bus mutes, and the toggle reads `NO SIGNAL`. Leaving into Act 3: one detuned tone. All cues are suppressed inside | Same |
| **E10** | Toggle health | L9 | B → C | Dire Marsh `[NIGHT]` gives the chapter chrome state 2. Perimeter `[SYMBIOSIS]` gives the **zone variant of state 4**: `--line-strong` hairlines only, no X4 on content. `[DAY]` and `[LAUNCH]` are clean. A hard cut, with plates swapping through X2 | Instant. No-JS: both states as static anchored sections |
| **E11** | The lamp | L9 | B | Dire Marsh `[NIGHT]` plates carry the **X7 night veil** (A8): solid hatched `--void`, text-free. The state text `NOT RECOVERED // INSPECT` is in the caption strip. On `pointer: fine`, a 160px square lamp with a 2-cell Bayer fringe follows the cursor in 8px steps and cuts a hole in the veil. A plate is recovered after 1.2s of cumulative inspection, or at once on click, Enter or tap, through one X2 resolve, and stays recovered (E1). `[ RECOVER ALL ]` sits above the grid. Heroes are exempt | RM and no-JS: no veil |
| **E12** | Quarantine tape | L10, L2 | A | `-QUARANTINE-` frames Dire Marsh REGIONS, under the official quarantine line, quoted and badged | Static |
| **E13** | Stepped numeral | L10 | B | **Outpost and Cryo Archive only.** The numeral rises into place in 4 steps on a `view()` timeline. On toggle zones it is static | Placed |
| **E14** | Boot strip | L4 | B | A **28px `--void` strip directly above the shell header**, spanning the header's full width. The shell's official cinematic tagline (05 §1 table) types in mono at 22ms per character, in quotes, with `[OFFICIAL]`, **starting at page reveal, so it runs while the render prints in**. Example: `"Initiating consciousness transfer to DESTROYER SHELL. ///// ARCHETYPE: COMBAT SPECIALIST"`. It types on the first visit (`shellsSeen`) and is instant after. The header's height becomes `min(100svh − 88px, 56.25vw)` | Full text |
| **E15** | The lineup | L5 | A | Faction index: six agent strips (`factions/ref-wiki-agent-*.png`, measured 317 × 1012) butted with 0px gutters. Their height is `min(80svh, contentWidth / 6 × 1012 / 317)`, so the row never overflows (LU1). Under each strip a `--void` caption cell, e.g. `TRAXUS // AGENT: VULCAN [COMMUNITY]` (05 §3.1), is the link. Then a hairline `OPPOSING FORCE` and the UESC 16:9 plate (`uesc-speaker-towers.jpg`), which breaks the format. Hover or focus inverts the caption. 1024–1279px: 3 × 2. Below 1024px: rows with head crops | Static |
| **E16** | Frozen feed | L7 | A | The Ship and the Cryo Archive zone (which is aboard the ship) carry no X1 grain, and the rangefinder reads `FEED FROZEN`. With sound off, no ambient element runs. These are the only pages whose heroes do not crawl | — |
| **E17** | Blast-door shutter | L7 | B | Ship CH 1 and CH 3 heroes, once: `inset(49.9% 0)` → `inset(0)` in `steps(4)` over `--d-slab`. Closed from first paint via `html.js` (set by the inline head script); opens at ≥30% in view. The copy block is never clipped | RM and no-JS: open |
| **E18** | The narrowing | L7 | B | Ship CH 3, in this order: hero → vaults 01–06 → **E18** → vault 07 → Exfil. A 300svh section with a sticky stage and seven steps. **Steps 1–6** are official captures, one visible at a time, each a hard cut, at native aspect (only the §7.1 frame-bar crop on `ref-artblast-*`), at widths of 92, 72, 56, 42, 30 and 20vw, centred in a growing void. They run from empty to watching: `ref-artblast-mayle-cryo-cargo-lighting`, `ref-artblast-casey-cryo-revival`, `cryo-archive-05`, `ref-artblast-saleemi-cryo`, `cryo-archive-06`, `ref-artblast-astra-cryo-control` (all in `environments/`). **Step 7** is the vault 07 panel itself at 12vw, hatched: `ACCESS WITHHELD`. Each capture's caption and `DECK 01 // CAPTURE 0n/06` sit in the left gutter. `[ SKIP TO VAULT 07 ]` is the section's first focusable element | RM and no-JS: the six captures as a static descending column, then the vault panel |
| **E19** | The withheld vault | L7, L8 | B | `[ OPEN VAULT 07 ]` stays hatched and disabled (`ACCESS WITHHELD`) until vaults 01–06 are open and the Durandal gate is decrypted. It never says why | RM: 01–06 start open; 07 needs the decrypt. **No-JS:** vault 07 and the Durandal gate render as native `<details>` that the reader can open. Nothing is hidden |
| **E20** | Ticker of what you know | F0 | C-hum | Opened entries scroll as titles; unopened entries as `ITEM: ░░░░` | Static list |
| **E21** | Scatter and fragments | L11 | C, then B | 404: the 240px `--error` block breaks into about 400 12px squares, falling with rotation locked at 0° and settling on the floor. A click or drag knocks them. Canvas 2D, seeded RNG (404). The loop idles once settled | RM: a static draw. No-JS: a static PNG |

---

## 8. Amendments to DESIGN-SPEC v1.5

| # | Target | Amendment |
|---|---|---|
| A1 | New §3.9 | The three-layer law (§1) |
| A2 | C9 | "Ambient" means C-hum. Scroll and input motion are not ambient. C-intrusions are listed per page (§5) |
| A3 | §8, §11 | Reduced motion removes motion, never features |
| A4 | D10, D17, L2, T4, §4.1, §5.1 footer, §6.1, §10 | **The Briefing has no hero.** E3 replaces it; the orbit capture is a small 2:1 plate. **T4 for this one headline:** the ceiling rises to `--t-super`, with 2 lines, inside columns 1–8. **§10 Briefing copy** is replaced by E3's strings. The official quote moves to the row below the first viewport, with its SRC. **Footer:** the epigraph is omitted on the Briefing. **Mosaic:** Act 1 `factions/ref-site-uesc-landscape.png`; Act 2 `environments/ref-artblast-markham-dire-marsh.jpg`; Act 3 `runners/ref-site-death-dealers.jpg`; Act 4 `keyart/s2-nightfall-keyart-16x9.jpg`. The pale alternate is dropped. D17(i) no longer applies on the Briefing |
| A5 | §5.1, C1(d), D18, D19, §5.4, §10, §15, §16 | Delete the intro (the acid square along the bar, and the bar wipe) and the blink. C1(d) becomes "the 20px square of the page change". **BEGIN DEBRIEF → OPEN DOSSIER** in D18, D19, §5.4, §10, §15 and §16 |
| A6 | §3.7, X4 | State 4 becomes "Unfinished". X4 means a record still printing. The zone variant of state 4 is `--line-strong` hairlines only. X4 scope is unchanged |
| A7 | §4.2, §6.1 | Story gains E5, E6, E7 and E8. **Act 2 plates** are exactly as in E7: two ≤560px insets on alternating rows, columns 1–4 then 9–12, captioned `CAPTURE: AS FOUND, PRESENT DAY` (G1). The Mielgo stills `misc/reveal-cinematic-02/03/05.jpg` leave the site in v1. Act 1 hero caption: `CAPTURE: PRESENT ORBIT` (G2) |
| A8 | §3.6, D17 | Add **X7 Night veil**: a solid hatched `--void` layer over a Dire Marsh `[NIGHT]` plate until inspected, with the E11 lamp cutting a hole in it. **Only on** Dire Marsh night plates, never heroes. Text-free; it leaves through X2. Add D17(iv): the X7 veil and lamp pass over night plates and carry no text. §3.6 stays closed, at X1–X7 |
| A9 | X2, §14 | X2 is CSS Bayer masks: 9 states, `bayer-0` (transparent, hidden) through `bayer-8` (fully shown), applied to elements and to View Transition snapshots. The scope adds the E11 lamp fringe (present only while the lamp is over a plate, so never permanent) and the E11 resolve. `js/dither.js` is retired (§14 "Keep" loses it) |
| A10 | X1 | Scope: hero images, except on the Ship and the Cryo Archive zone (E16) |
| A11 | X5 | The ring originates at the Recon hero's focal point |
| A12 | X6, §6.3 | X6 is static at rest. Its one input state: the cell under a cursor entering the grid inverts to `--spot-ink` for 150ms, once per entry |
| A13 | §8, X2 cover cap | **Page change:** out 160ms → handshake 120ms → in 200ms, bottom to top. **480ms in total.** "Covered" runs from the start of out to the end of in, so the X2 cap of ≤ 500ms is met. X3 runs on both snapshots where pseudo-element filters work (P0-2), otherwise on the old one. Where cross-document View Transitions are not supported, a `--void` veil dithers off in 200ms. **Section mode:** zone↔zone and faction↔faction keep the spine, with a hard-cut flood. It needs `pageswap` activation data; without it, the full transfer runs. **Added:** E3, E13, E14, E17 and E18. **Removed:** the intro (A5) |
| A14 | §5.4 | The media cursor becomes the rangefinder: 8px snap; labels `PLATE nn`, `FEED LIVE`, `FEED FROZEN`, `LAMP`; no coordinates |
| A15 | L1 | The meta strip's record counter is E2 |
| A16 | §5.1 | The footer epigraph is `"Accuracy is not guaranteed." SRC: BUNGIE / MARATHONTHEGAME.COM [OFFICIAL]`, on every page except the Briefing (A4) |
| A17 | §5.2, D6 | Durandal's words appear only in Codex-entry terminal blocks and, after the decrypt, as E3's quoted first line (E4). Both are the mono terminal voice. No X3. No new Durandal lines are ever written |
| A18 | §4.4, §6.3, §4.6 | Shells: the E14 boot strip goes above the header, and the header height becomes `min(100svh − 88px, 56.25vw)`. Rook is set apart in the roster and the index after a hairline, labelled `FRAME` (G3) |
| A19 | §4.6, L3 | The faction index is E15. L3 covers the zone and shell indexes only |
| A20 | §4.7, §6.1 | Ship: E16–E19. CH 3 order: hero → vaults 01–06 → E18 → vault 07 → Exfil. CH 1 caption: `KEY ART // LOCATION UNCONFIRMED` (G8). The vault order is the dossier's (G9). Ship insets: `ref-artblast-astra-cryo-control` moves into E18 |
| A21 | §4.8 | The ticker has opened and unopened states (E20) |
| A22 | §4.9 | About adds `[ PURGE LOCAL RECORD ]` and the line "Classification badges show real-world canon status" (G4) |
| A23 | §4.10 | The 404 is E21 |
| A24 | §10, §5.2 | Pending records show `---` as their serial. The card header example becomes `2893.--.--` (G10) |
| A25 | §4.3, C7 | Zones: E10, E11, E12 and E13. **The strange element** on Dire Marsh and Perimeter is the toggle; on Outpost and Cryo Archive it is the stepped numeral. Zone swatches are renamed `LIGHT SAMPLE` (G5) |
| A26 | §9 | Add E9 |
| A27 | §13 | **A relaxation:** core JS ≤ 60KB gz (target 30KB) is unchanged. New allowances: per-page modules ≤ 40KB gz after LCP, and effect assets ≤ 600KB after LCP, outside the 1.2MB initial weight. E18's captures count as effect assets |
| A28 | D9 | Bishop and Symbiosis content shows `[DATA PENDING 2026-12-08]` before that date. After it, until the content is filed: `[DUE 2026-12-08 // NOT YET FILED]` |

**Lore corrections carried into Phase 0** (no rule change):
- Leela and Tycho are trilogy heritage, `[COMMUNITY]` (G11).
- Every Act 2 row is hatched `[COMMUNITY]`, with the trilogy conflict noted (G13).
- MIDA "absorbed by Traxus" is not used (G17).

---

## 9. Amendment audit: clause → test → result

The scope is D1–D19, C1–C10, T1–T4, L1–L4, M1–M3, X1–X7, §3.7, §5, §6.1, §7.1, §8, §10, §11, §13, and research/00's guardrails.

**Results:**
- **OK:** the clause still holds as written.
- **Amended:** the clause changes in this row's amendment.
- **Open:** unresolved, and must close in P0.

| # | Clause tested | Test applied | Result |
|---|---|---|---|
| A1 | — | Additive; overrides nothing | OK |
| A2 | C9 "at most one ambient element per viewport" | Every §5 row has ≤ 1 C-hum | OK (Cryo and Ship rows: zero) |
| A3 | M3; §11 Keyboard | Every E-row's RM cell names a working state | OK |
| A4 | T4 ceiling `--t-super-sm` | Raised for one headline, with the fit check kept (2 lines, columns 1–8, CO3) | Amended. **Open:** CO3 needs real font metrics (P0-1) |
| A4 | §10 Briefing copy block | Its strings are replaced; the official quote is kept below the fold, with its SRC | Amended |
| A4 | D17(i); L2 hero | No hero on the Briefing, so neither applies there | Amended |
| A4 | D18 one acid control | OPEN DOSSIER is the only acid control | OK |
| A4 | T1 giant plus micro | `30,000` giant and `ONE SILENCE.` micro | OK |
| A5 | C1(d) | The intro square is deleted; the page-change square remains | Amended |
| A5 | M2 ≤ 3 flashes per second | The blink is deleted | OK |
| A5 | D18, D19, §5.4, §10, §15, §16 | The rename is applied to all six | Amended (§16 rows rebuilt in P0-1) |
| A6 | X4 "only on" | The zone variant adds no X4 | OK |
| A7 | §6.1 Act 2 row; E7 | Both now say: two ≤560px insets on alternating rows | Amended; consistent |
| A7 | §7.1 "no upscaling; sources < 1920 as insets ≤ 960px" | The Act 2 sources are 1920px, shown at ≤ 560px | OK |
| A7 | C1 "adjacent chapters never both non-black" | E8 sits inside the Act 2 chapter | OK |
| A7 | Guardrail 1: "dense dot-matrix glyph maps… circle, ring, cross, **square** and target glyphs, including Bungie's Code Fragments field" (E5) | E5 is one glyph type, uniform, in a fixed count, with no figure or pattern, and captioned as a count. The guardrail targets mixed-glyph fields. The resemblance to a square-cell field is real | **Open risk.** P0-1 compares it visually with the Code Fragments field. If it reads alike, use a 1px-hairline unit grid (cells as outlines) |
| A8 | §3.6 closed list; X2 "never permanently on an image" | The veil is a **named treatment, X7**, with its own scope. X2's fringe is transient | Amended |
| A8 | D17 | Text-free veil; text in the caption strip | Amended (iv) |
| A8 | C8 hatch meaning | "Not yet recovered" = unavailable | OK |
| A9 | X2 "never on static text" | Masks act on plates and snapshots; snapshot cover is governed by A13 | OK |
| A9 | §14 Keep list | `dither.js` checked: procedural only, no dissolve | Amended |
| A10 | C9 | Ship and Cryo Archive run zero hum | OK |
| A11 | C10 (ii) | The ring exception still applies | OK |
| A12 | X6 "static" | Gains one input state | Amended |
| A12 | M2 | One 150ms state per entry | OK |
| A13 | §8 "about 1.1s"; X2 cover ≤ 500ms | 480ms total; cover is defined as the total | Amended; OK on the cap |
| A13 | X3 ≤ 200ms | Within out (160ms) plus part of in | OK |
| A13 | L1 spine presence | Only zones and factions have spines on both ends | OK |
| A13 | Safari `pageswap` activation is partial (research/12) | Fallback: the full transfer | **Open:** P0-2 test |
| A14 | D17(iii); C10 | The cursor box is unchanged; labels only | OK |
| A15 | L1 "no date numerals" in the meta strip | `RECOVERED nn/NN` is a count | OK |
| A16 | §10 `SRC:` format | `SRC: BUNGIE / MARATHONTHEGAME.COM` | OK |
| A17 | D6; §5.2; X3 scope | Mono voice, no X3 | Amended §5.2 |
| A18 | §4.4 header height and percentages | The header percentages apply inside the new height. The 28px strip sits outside the measured grid | Amended |
| A18 | D15, L4, C8 | A hairline is not a bracket | OK |
| A19 | L3 | Narrowed | Amended |
| A19 | D16; §7.1 "never upscaled" | Strips are shown ≤ native height (LU1) | OK |
| A20 | §7.1 `ref-artblast` crop | E18 applies it | OK |
| A20 | §6.1 Ship insets | The Astra image moves into E18 | Amended |
| A20 | D18 | The vault buttons remain nav buttons | OK |
| A20 | §11 no-JS | `<details>` fallback (E19) | OK |
| A21 | C9 | The ticker remains the only hum | OK |
| A22, A24, A26 | §10, §9 | Copy additions and the §9 never-list | OK |
| A23 | C10, C1, M2 | Squares, the official error accent, no flashing | OK |
| A25 | §4.3 strange element | Redefined per zone type | Amended |
| A25 | C7 | Swatch count and rings are unchanged; only the label changes | OK |
| A27 | §13 | **Relaxation**: new post-LCP allowances | Amended (a deliberate loosening) |
| A28 | D9 | Adds the after-date state | Amended |

**Still open, closing in P0:**
1. CO3 font-metric fit (A4).
2. Guardrail 1 resemblance (A7/E5).
3. Safari `pageswap` activation (A13).
4. The engine behaviour of the CSS recipes (plan P0-2 to P0-5).
5. The spec's §16 table rebuild (P0-1).

---

## 10. Checklist for any future addition

1. Which layer is it? If none, cut it.
2. What lore fact does it serve? If none, cut it.
3. Does it touch an official image beyond X1, X2, X5, X6 or X7? If yes, cut it.
4. Does it fade opacity, ease a non-movement, or flash more than 3 times a second? If yes, fix it.
5. Is it a second C-hum in a viewport, or a second acid control on a page? If yes, cut it.
6. Does it invent a fact, presence or date about Tau Ceti? Does it claim absence where research/06 shows a record? If yes, cut it.
7. Does it have RM, no-JS and keyboard paths with no feature lost? If not, it isn't finished.
8. Is it on the §5 map, with the page's signature still unique? If not, it doesn't ship.
9. Would a first-time visitor notice it without being told? If not, is it worth its cost?
