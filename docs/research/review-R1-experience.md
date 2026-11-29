# Review R1: compliance review of EXPERIENCE-DIRECTION v1.0 and MOTION-IMPLEMENTATION-PLAN v1.0

**Reviewer:** blind critical-reviewer agent, 2026-11-29. It was given only the user's request, the orchestrator's claimed result, and the artifact paths.

**Verdict:** ACCEPT WITH FIXES. **Overall:** 5/10, no cap applied.

**How this file was made.** The reviewer is read-only, so it returned its review as a message rather than writing this file. The design lead (orchestrator) wrote this record:
- §1 and §2 condense the reviewer's findings, keeping its locations.
- §3 is the lead's disposition of each finding in v2.0.

The creative review that ran alongside it is in `review-R1-creative.md`.

## 1. Scorecard (as returned)

| Agent | Score | Worst gap |
|---|---|---|
| Orchestrator | 5 | Declared 30 amendments binding without auditing them; never opened `js/dither.js` |
| Design lead (author of the direction and plan) | 5 | Amendments and recipes contradict the spec or each other |
| 10a | 7 | Wrong Chrome 157 date (fixed by the lead); stale "not verified" line |
| 10b | 8 | None found |
| 11 | 6 | Shortlisted "persistent spine… shell→shell", but shells and indexes have no spine |
| 12 | 8 | None; every re-checked date and API name held |
| 13 | 8 | Introduced the false "only page completely still" claim |

## 2. Findings

### Major
1. The plan relied on `js/dither.js` as an X2 dissolve engine, but the file holds no dissolve, only procedural renderers.
2. Under reduced motion, tier 0 loaded no modules, so the E11, E14 and E19 reduced states lost features.
3. The shutter's JS-added `.shut` class ran after first paint, so in-view heroes would paint open, shut, then open.
4. A16 (sticky spine) contradicted L1, under which content runs full width below the opener.
5. E09 placed text on the lamp overlay, against A6's "carries no text".
6. E08 put X4 on zone content, outside X4's scope, while A8 declared the list closed.

### Minor
- The transfer timing (600ms) and X3 on the old snapshot only departed from §8 without an amendment, and "covered" was undefined.
- A15 section mode was applied to templates without a spine, could not re-assemble a name inside a View Transition snapshot, and would blend two floods via `plus-lighter`.
- The lamp mask inversion was impossible with a single layer.
- The descent: scaling 1→8 pushed several frames out per step, and `view()` on a sticky element stalls.
- The handshake square, as a real element, would be visible outside transitions.
- The M1t test would fail the spec's own X5 opacity steps and the cursor blink.
- The direction's §6 called the shutter "no JS", while the plan made it IntersectionObserver-driven.
- E16 conflicted with §5.2 ("Durandal speaks only through this component"), put an intrusion on the Briefing, and used X3 out of scope.
- The Sentinel cell made X6 interactive without amending X6.
- The placement map omitted the Exfil commit, the spine settle and the intro.
- "Only page completely still" was false: Faction and About pages have no hum either.
- E02's 0.5 visibility ratio can never count records taller than twice the viewport.
- A23 left the Mielgo stills' destination open, and "the Markham aerial" was ambiguous.
- The final report was silent on the "review it further" part of the request.

### Nits
- A20 was cited where A7 was meant.
- The `SRC:` format departed from §10.
- A plain `feOffset` cannot do the red/cyan split.
- "8 tiles" were really 9 states.
- 10a:373 was stale.
- `.playwright-mcp/` held about 50MB in the project root.

## 3. Dispositions in v2.0

| Finding | v2.0 |
|---|---|
| M1, dither.js | The plan's §1.2 and §1.3 now say `dither.js` is not reused (it is checked and listed as procedural only). X2 is one CSS Bayer-mask implementation (plan C2), and A9 retires `dither.js` from §14 |
| M2, reduced-motion loader | Reduced motion is decoupled from loading (plan §1.3, direction A3). R1 now asserts that every declared module loads |
| M3, shutter first paint | An inline head script sets `html.js` before first paint (plan §1.4). The shutter is limited to Ship heroes (E17), and test S1 checks first paint |
| M4, A16 vs L1 | A16 is dropped. The sticky spine is listed as rejected in the direction's §6 |
| M5, lamp text | The overlay is text-free, and the state text moves to the caption strip (E11, A8) |
| M6, X4 scope | The zone variant of state 4 is `--line-strong` hairlines only (A6, E10) |
| Transfer timing and X3 | Amended explicitly (A13): 240/120/240ms; "covered" ≤ 360ms, defined; X3 on both snapshots where supported |
| Section mode | Limited to zone↔zone and faction↔faction. The old spine snapshot is hidden and the new one has no animation, so there is no blend. There is no name re-assembly (plan C1) |
| Lamp mask | Two layers with `mask-composite: exclude` (plan C5) |
| Descent | Replaced by E18 the narrowing, using the section's named view timeline with `contain` ranges (plan C7) |
| Handshake | Shown only under `html[data-vt]`, set in `pageswap`/`pagereveal` (plan C1) |
| M1t | Whitelists the X5 removal steps and the cursor blink (plan §5) |
| Direction §6 shutter row | Rewritten (reel #8 row) |
| E16 conflicts | E16 is removed. Durandal now appears only in E4 (the cold-open line, mono, no X3), and A17 amends §5.2 |
| X6 interactive | Amended explicitly (A12) |
| Placement map omissions | The map lists transfer, spine settle and Exfil press on every template. The intro is deleted (A5) |
| "Only page still" | Rephrased: "the only page whose heroes do not crawl" (E16) |
| E02 tall records | E2 also counts a record that covers ≥ 50% of the viewport; test ST1 includes a tall record |
| A23 loose ends | A7: the Mielgo stills leave the site in v1, and the two plates are named by full path |
| Report silent on the review | The final report lists each request part, including both reviews |
| Nits | Rename cited as A5; `SRC: BUNGIE / MARATHONTHEGAME.COM`; X3 is `feColorMatrix` + `feOffset` + `feBlend`; "9 mask states"; 10a:373 updated; reel evidence copied to `research/sources/reel/`, so `.playwright-mcp/` can be deleted |
