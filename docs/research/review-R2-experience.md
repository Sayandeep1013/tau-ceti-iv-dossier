# Review R2: compliance review of EXPERIENCE-DIRECTION v2.0 and MOTION-IMPLEMENTATION-PLAN v2.0

**Reviewer:** a fresh blind critical-reviewer agent, 2026-11-29. It was given only the user's request, the claimed result and the artifact paths.

**Verdict:** ACCEPT WITH FIXES. **Overall:** 6/10, no cap.

**About this record.** The reviewer is read-only, so it returned its review as a message. R1 was criticised for being only a summary, so this time:
- §1–§3 keep the reviewer's findings close to its own wording, with its locations;
- §4 is the design lead's disposition in v2.1.

The creative re-score (7.5/10 ambition, 7/10 lore through visuals) is in `review-R2-creative.md`.

## 1. Scorecard

| Agent | Score | Worst gap (reviewer) |
|---|---|---|
| Design lead, as orchestrator | 6 | "Presented a rubber-stamp audit (27/27 OK) as a rule-by-rule check, and overstated 'circumstances for all 10'" |
| Design lead, as author | 6 | "The page-1 signature (E3) is very likely infeasible as specified once its T4 exemption is granted, and A7 contradicts E7 on the Story's key composition" |
| Research agents | 7 | "research/11 #27 still says 'shell→shell', and 13 G1's 'anomaly curtain' is not in the manifest's description of that image" |

Round-1 dispositions: M1–M6 and most Minors **hold**. The "covered" definition and the Safari support for section mode **partly hold**.

## 2. Major

1. **E3 does not fit.** `30,000 COLONISTS.` at `--t-super` (141px) in wide 700 on columns 1–8, with T4 exempted.
   - Reviewer estimate: "COLONISTS." alone is about 990px.
   - Columns 1–8 are about 680px at 1440 and about 900px at 1920.
   - So the unbreakable word overflows into the plate.
   - Required: a fit constraint, or the fold-crop, plus a layout test at 1024, 1440 and 1920.
2. **The §9 audit rubber-stamps.** It reports 27/27 OK and misses:
   - A7 vs E7 (the Act 2 mosaic);
   - the §10 Briefing copy block (BEGIN DEBRIEF and the official quote, silently dropped);
   - §7.1, the `ref-artblast` bottom-6% crop, vs E18 "uncropped";
   - §3.6 and the X2 rule "never permanently on an image", vs the E11 veil;
   - D9 (the Bishop due-state);
   - guardrail 1's explicit "square glyphs… Code Fragments field" vs E5;
   - A13's cover arithmetic.

## 3. Minor and nits

- **A13 "covered".** The stated sequence covers new-page text for all 600ms, which also exceeds the 500ms cap. V1 has no tolerance.
- **`mask-image: none` used as "hidden".** `none` means unmasked, so the old snapshot would pop back.
- **No-JS Ship.** Vault 07 disabled and the Durandal gate `[ENCRYPTED]` contradict the "none hiding content" rule.
- **The orbit image.** It is 2:1 (3840×1920), not 16:9; "about 26vw" is wider than 4 columns.
- **E15 overflow.** The lineup overflows at 1440×900 (1353px vs about 1314px) and at 1280×800.
- **E8 years.** "2827→2893 = 66 years" ignores the 06 §2 rows at 2872–85, 2879, 2881 and 2888, including the 2888 message E4 quotes.
- **E3 borrows official copy.** Its first lines reproduce the official "TAU CETI IV // SURFACE DATA" block unattributed, and the "Accuracy" line repeats in the footer on the same page.
- **Dire Marsh device count.** It still carries E10–E13; §4.3 still names the numeral as the strange element.
- **E18 skip.** E18 has no skip, despite the §4 promise.
- **"Circumstances for all 10".** Six rows show "—".
- **The contract table.** The creative W4 static contract table was dropped while the header says the creative ideas were adopted.
- **Test mapping.**
  - E20 is mapped to ST1.
  - E5t cannot fail.
  - E13, E15 and the E3 layout have no tests.
- **Section mode.** It relies on `pageswap.activation` (partial in Safari), which is not in P0-2.
- **E1 key list.** `knowledge.shellsSeen` is missing from it.
- **Nits:**
  - the A5 rename also touches D19, §5.4, §10, §15 and §16;
  - A27 relaxes §13 but is audited "OK";
  - research/11 #27 is stale;
  - `.playwright-mcp/` is still present;
  - the Briefing placement row omits the spine settle.

## 4. Dispositions in v2.1

| Finding | v2.1 |
|---|---|
| E3 fit | `fitText` with its ceiling raised to `--t-super`, on 2 lines (`30,000` / `COLONISTS.`), inside columns 1–8. A new test, CO3, checks for no overlap with the plate at 1024, 1440 and 1920. A4 rewritten |
| Audit | §9 rewritten as clause → test → result, with an **Open** column. Each conflict above is resolved or recorded as open |
| A7 vs E7 | One description: Act 2 holds two ≤560px insets on alternating rows (columns 1–4, then 9–12). A7 and E7 are now identical |
| §10 Briefing copy | A4 amends §10. The official quote moves to a copy row under the cold-open viewport, with its SRC. The first typed line is our own file ID. The footer epigraph is omitted on the Briefing |
| §7.1 crop | E18 says "native aspect; only the §7.1 frame-bar crop on `ref-artblast-*`" |
| §3.6 / X2 vs the veil | The veil becomes **X7**, a named treatment with its own scope. §3.6 stays closed at X1–X7 |
| D9 | New amendment A28 |
| Guardrail 1 | Recorded as an **open risk** with a P0 visual check against the Code Fragments field. It is not waved through |
| Cover arithmetic | The transfer becomes out 160ms + handshake 120ms + in 200ms = **480ms total**. "Covered" means from the start of "out" to the end of "in"; the cap is ≤ 500ms. V1 tolerance: ±1 frame |
| `mask-image: none` | `bayer-0.png` (fully transparent) is the hidden state; `none` is used only for fully shown |
| No-JS Ship | Gated content renders inside native `<details>`, which opens without JS. JS upgrades it to the gate |
| Orbit aspect | 2:1, spanning columns 9–12 |
| E15 width | Strip height is `min(80svh, contentWidth / 6 × 1012/317)`. New test LU1 at 1280×800, 1440×900 and 1920×1080 |
| E8 years | Bracketed by the last Act 2 row (2827) and the first Act 3 row (2872–85): 45 years, about 225svh. No 06 §2 row falls inside |
| Borrowed copy | The typed line is our own `FILE TC4-BR-00-001 // RECOVERED DOSSIER`. The official line stays attributed |
| Dire Marsh devices | The toggle is the zone signature, and the lamp is part of its night state. The numeral is static on toggle zones, and E13 runs only on Outpost and Cryo. §4.3's "strange element" is amended (A25) |
| E18 skip | `[ SKIP TO VAULT 07 ]` |
| "All 10" | Every rejected row now gives the circumstance under which it *would* fit, or "none, because…" |
| Contract table | The header states it was not adopted, and why |
| Tests | New TK1 (ticker), E5t (pixel-counts the rendered cells), E13t, LU1 and CO3 |
| Section mode | `pageswap.activation` is added to P0-2. Without it, the full transfer is used |
| `shellsSeen` | Added to E1 |
| Nits | A5 lists every section it touches; A27's audit row states the relaxation; research/11 and 13 corrected at source; Briefing row gains the spine settle. `.playwright-mcp/` is left for the user to delete: its reel evidence is copied to `research/sources/reel/` |
