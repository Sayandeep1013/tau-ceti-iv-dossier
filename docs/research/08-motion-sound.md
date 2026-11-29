# 08 — Motion, Cinematic Language, VFX & Sound

Research date: 2026-11-29. Scope: Bungie's *Marathon* (2026): trailers and cinematics, in-game motion and VFX, sound and music, Alberto Mielgo, and what all of this means for an unofficial lore site.

**Tags:** [OFFICIAL] = from Bungie, its YouTube or press channels, or credited vendors speaking about their own work. [REPORTED] = press coverage or interviews. [OBSERVATION/COMMUNITY] = my own frame analysis of official YouTube storyboards and thumbnails, or player and wiki reports.

**Launch status (verified).** Marathon launched on **March 5, 2026**. Bungie posted the "Marathon is Live" video that day: https://www.youtube.com/watch?v=44ctXlQMk9E [OFFICIAL]. Season 2 "Nightfall" started on June 2, 2026: https://www.youtube.com/watch?v=cyIEnxicey8 [OFFICIAL]. The next update, "Symbiosis", is announced for Dec 8, 2026: https://www.youtube.com/watch?v=0PXGV5YuTWo [OFFICIAL].

**Method note.** Bungie.net articles render client-side and the API needs a key, so I could not read them directly. Where I cite Bungie blog posts, the claims come through YouTube descriptions, press releases (gamespress / press.bungie.com) and coverage.

The frame analysis uses YouTube's **official storyboard sprites** from i.ytimg.com. These sample one frame every 1, 2 or 5 seconds depending on the video, so they can show palette, title-card behaviour and transition types. **They cannot measure cut lengths under the sampling interval.** All cut-rate figures below are lower bounds.

Contact sheets and thumbnails are saved in `D:\Projects\experiments\BungieMarathon\assets\official\motion-refs\` (`*-storyboard.jpg` = timestamped contact sheet, `*.jpg` = maxres thumbnail).

---

## 1. Trailer catalogue

| # | Title (official) | Date | Director / studio | URL | Key techniques (see §2–3 for detail) |
|---|---|---|---|---|---|
| 1 | Marathon \| Official Announce Trailer (101 s) | 2023-05-24 | **Antibody**: dirs. Patrick Clair & Raoul Marks; GUIs Michael Rigley; editor Arielle Zakowski ([Stash](https://www.stashmedia.tv/antibody-bungie-marathon-announcement-trailer/)) [REPORTED, vendor credits] | https://www.youtube.com/watch?v=ckI_m8bbXfw | Set to Justice "Heavy Metal (SebastiAn Remix)" [OFFICIAL, YT desc]. Opens with a ~1 cut/s flash teaser (2–6 s), then a slam on an acid-green MARATHON card. A slow bio-green build follows (8–13 s), then a montage at ≈1 cut/s with hue whiplash (cyan/red stripes, magenta, ultramarine). A **3 s hard black drop** (60–62 s) is followed by a slower pale-fog action section. It ends on the wordmark with **glyph-corruption frames** (letters swapped and broken), then the Marathon "O"-mark inverting black↔green [OBSERVATION]. |
| 2 | Save the Date Trailer (85 s) | 2025-04-06 | Bungie (no vendor credited) | https://www.youtube.com/watch?v=PZUv1-qR1Aw | Near-continuous first-person "surveillance cam" take: only 5 of 86 one-second samples show a big change. There is one blocky glitch transition at ~39 s. The description is written as a corrupted UESC camera status log (`TRANSMISSION INTERFER~~~~%^&*…`) [OFFICIAL / OBSERVATION]. |
| 3 | Marathon \| Gameplay Reveal Trailer (110 s) | 2025-04-12 | Bungie (no vendor credited) | https://www.youtube.com/watch?v=uZRGDZCl9pg | Fastest edit in the set: 63 % of 1 s samples change. Features typewriter title cards with a block cursor, a "DEATH LOG #1568" interstitial, halftone/dot-matrix portrait treatments, scanline-sliced faces, pixel-mosaic wipes and a split-screen collage. A violet glitch wordmark resolves to an outline and then to filled acid green, followed by a white flash [OBSERVATION]. |
| 4 | Marathon \| Gameplay Overview Trailer (298 s) | 2025-04-12 | Bungie | https://www.youtube.com/watch?v=ZvJIQoWIQP8 | Explainer format; not frame-analysed. |
| 5 | **Marathon \| Reveal Cinematic Short** (524 s ≈ 8:44) | 2025-04-12 (premiered at the end of the Gameplay Reveal stream) | **Written & directed by Alberto Mielgo**; produced by Sergio Jiménez; co-produced by Bungie; made by **Pinkman.TV, Agora, Illusorium** [OFFICIAL, YT desc] | https://www.youtube.com/watch?v=fvbEnWLRo1s | Seven vignettes, ~2:1 frame, teal/amber filmic grade with grain, flares and shallow depth of field. A recurring green "grounding" chair room works as a refrain. Bach's Adagio in D minor is used; a narrator reads Shelley's "Ozymandias". Credits run as vertical acid-green text columns [REPORTED/OBSERVATION]. See §6. |
| 6 | Vision of Marathon \| Bungie ViDoc (22:56) | 2025-12-15 | Bungie | https://www.youtube.com/watch?v=fjzmhROTv28 | Has "Visual immersion" (5:02) and "Audio and music" (6:52) chapters [OFFICIAL]. Transcript not retrievable here. |
| 7 | Pre-Order Trailer (116 s) | 2026-01-19 | Bungie | https://www.youtube.com/watch?v=UbNhSVj6WZM | Green monospace typewriter text on black, a white flash frame, then giant one-word slams ("DESTROY" with scanline/noise fill, "DISRUPT" on acid green, "STAND BY" on a blue UESC screen). The wordmark is assembled from **vertical stems** over ~8 s, then recoloured red and collapses into a dashed red line [OBSERVATION]. |
| 8 | Launch Gameplay Trailer (145 s) | 2026-02-12 | Bungie | https://www.youtube.com/watch?v=MXhQbF7TlbA | 1-bit **bitmap/dither dissolves**, red silhouette multiplication, a UESC blue corporate screen and a vertical-line wipe. End cards carry the wordmark set vertically down both sides. The description itself is text glitch: "MAYD ~~~~%^&*()_+{}" [OFFICIAL / OBSERVATION]. |
| 9 | Music of Marathon \| Developer Insights (239 s) | 2026-02-19 | Bungie (Chase Combs, Ryan Lott) | https://www.youtube.com/watch?v=uk4K91aeixU | Audio documentary, §5. |
| 10 | Rook Cinematic (84 s), the first of the "shell cinematics" series | 2026-02-24 | Bungie (no vendor credited in description) | https://www.youtube.com/watch?v=Nertr9Lt9Ic | Description opens with a system string, "ROOK ONLINE // ARCHETYPE: SCAVENGER" [OFFICIAL]. |
| 11 | **"In Death We've Just Begun" ft. Poppy & Son Lux (Official Music Video) \| Marathon Launch Cinematic** (479 s) | 2026-03-03 | **Harmony Korine & Sam Goldwater** (DOP Goldwater) via **EDGLRD**; Unreal-based CG pipeline; editor Jason Zeni; motion-graphics AD Alex Cook; sound/mix Dynamite Laser Beam ([Stash](https://www.stashmedia.tv/?p=118693)) [OFFICIAL YT desc + REPORTED] | https://www.youtube.com/watch?v=vtw5BDpKgJM | Cinemascope letterbox inside 16:9, low-key teal/blue/green, then a long amber sunset act. Black-frame pauses (~285–300 s). Ends on an acid-green card, then the end card **disintegrates into horizontal scanline/pixel bars** [OBSERVATION]. |
| 12 | The Loop (30 s) / Cosmic Dread (30 s) | 2026-03-05 / 03-08 | Bungie | https://www.youtube.com/watch?v=1jKKBWj5azo · https://www.youtube.com/watch?v=BlnTcKTpDEI | Short spots; "Infil. Loot. Survive. Exfil." [OFFICIAL]. |
| 13 | A New Future Beyond the Sun (52 s, 4 parts) | 2026-03-15+ | Bungie | https://www.youtube.com/watch?v=y-BU_bs3qeE | In-fiction "audio fragment recovered from the Marathon ship's INDEX archive" (ARG) [OFFICIAL]. |
| 14 | Cryo Archive Launch Trailer (87 s) | 2026-03-19 | Bungie | https://www.youtube.com/watch?v=SW8VRcMy5vU | The Bungie logo glitches: mirrored, slice-displaced and pixel-scattered on an ultramarine field. Saturated red/violet/blue interiors. The wordmark **slides in over-scaled and cropped** before settling [OBSERVATION]. The description uses terminal-log syntax (`//: ALL NODES RESOLVED`, `|| countdown engaged`) [OFFICIAL]. |
| 15 | Thief Shell Cinematic (64 s); also Triage, Recon, Vandal, Sentinel, Bishop shell cinematics | 2026-03-23 (Thief) … 2026-11-24 (Bishop) | Bungie (no vendor credited). Antibody says it returned post-launch for "a striking series of cutscenes and trailer elements", but the exact deliverables are unclear ([Stash](https://www.stashmedia.tv/antibody-confirms-you-are-dead-in-their-marathon-cinematic-edit/)) [REPORTED] | https://www.youtube.com/watch?v=wr6Q9J4Z8dQ · Bishop: https://www.youtube.com/watch?v=HPpil08YIRc | **Single-hue monochrome grading**: a chartreuse wash for the whole piece, with violet-tint inserts. Wireframe/x-ray "thermal" views, a triangle-tile pixel wipe, and a name card assembled from fragmented slabs ("T  EF" → "THIEF") before a dither dissolve. The description opens with "initializing consciousness transfer..." [OFFICIAL / OBSERVATION]. |
| 16 | Season 2 Cinematic Trailer ("Nightfall", 137 s) | 2026-05-26 | Not credited in description or press found | https://www.youtube.com/watch?v=a1i801SDrJA | Slowest edit (20 % of 2 s samples change). Night forest in teal fog, with flashlight cones and red helmets as the only warm accent. The title card switches to an **ultramarine-violet field** (≈ #3F01FC family; approximate, observed on the thumbnail; unrelated to the withdrawn 04 "Deluxe band" value), where the wordmark slides laterally; then "NIGHTFALL" in violet on black [OBSERVATION]. Press called it "full survival horror" ([Kotaku](https://kotaku.com/marathon-goes-full-survival-horror-mode-in-new-nightfall-trailer-and-i-cant-believe-im-about-to-get-sucked-in-all-over-again-2000699604)) [REPORTED]. |
| 17 | Season 2 Gameplay Trailer (121 s) | 2026-06-02 | Bungie | https://www.youtube.com/watch?v=cyIEnxicey8 | "Do you crave endless life?" [OFFICIAL]. |
| 18 | Symbiosis Gameplay Trailer (153 s) | 2026-11-10 | Bungie | https://www.youtube.com/watch?v=0PXGV5YuTWo | 56 % of 2 s samples change [OBSERVATION]. |

**Cut-rate proxy** [OBSERVATION]. Each figure is the share of consecutive storyboard samples whose 32×18 mean pixel difference is above 40/255. Because sampling is at 1, 2 or 5 s intervals, actual cuts are **at least** this frequent.

| Trailer | Proxy |
|---|---|
| Gameplay reveal 2025 | 63 % @1 s |
| Launch gameplay | 60 % @2 s |
| Symbiosis | 56 % @2 s |
| Announce 2023 | 47 % @1 s |
| Pre-order | 39 % @1 s |
| Thief | 39 % @1 s |
| Cryo | 26 % @1 s |
| Korine launch cinematic | 26 % @5 s |
| Nightfall | 20 % @2 s |
| Save the Date | 6 % @1 s (one long take) |

Gameplay marketing averages **≤1 s shots** in its montage sections. The narrative cinematics hold shots for several seconds.

---

## 2. Cinematic language

**Two registers, one brand.**

1. **"Graphic" gameplay marketing.** Fast hard cuts on the beat, flash frames and hue whiplash. Interstitials are flat graphic cards (pure acid green, ultramarine, black) rather than dissolves. Transitions are *digital-material* effects (pixel mosaic, 1-bit dither dissolve, scanline slicing, vertical-bar wipes) rather than optical cross-fades [OBSERVATION: announce, reveal, pre-order and launch-gameplay storyboards].
2. **"Filmic" narrative cinematics** (Mielgo, Korine/Goldwater, Nightfall). Longer takes, low-key light, grain, lens artefacts, letterboxing and operatic pacing. Goldwater says the piece "could have been four or five minutes" and was expanded to eight to go "more operatic" ([GamesBeat](https://gamesbeat.com/inside-sam-goldwater-and-harmony-korines-official-marathon-short-film/)) [REPORTED].

EDGLRD's CG lead says the film "leans into stylized realism and aggressive visual pacing", that environments, FX and animation were treated "as a unified system", and that the goal was "impact, not instruction" ([Stash](https://www.stashmedia.tv/?p=118693)) [REPORTED, vendor].

**Camera.**
- Mielgo animates from live **camera reference, not motion capture** ("we do basically reference with different cameras"), which gives a handheld, photographic feel ([Cartoon Brew](https://www.cartoonbrew.com/shorts/alberto-mielgos-search-for-visual-poetry-in-marathon-cinematic-short-247345.html)) [REPORTED].
- Mielgo-short frames show shallow focus, extreme close-ups of masks and hands, and wide desert/orbit establishing shots [OBSERVATION].
- Gameplay trailers mix FPS POV with low-angle hero framing [OBSERVATION].
- Save the Date is framed as a diegetic **UESC surveillance camera**; its description is a fake camera status block [OFFICIAL].

**Framing devices.**
- Vertical wordmark slabs on the right edge of thumbnails and end cards.
- Corner registration brackets and "+" crosshair ticks.
- Micro-text "status" captions: e.g. "SYS SCAN [YES] / EXFIL SUCCESSFUL / CONSCIOUSNESS STABLE" on the launch-cinematic and Thief thumbnails; "GEOLOGICAL SURVEY: INCOMPLETE / FILES MISSING / STATUS: UNKNOWABLE" on Nightfall [OFFICIAL thumbnails, viewed].

**Colour shifts.**
- **Acid green ≈ #C0FE03** is the constant title/brand colour, sampled from the maxres thumbnails of the launch cinematic, Thief and Nightfall [OBSERVATION].
- Seasonal and secondary accents: ultramarine-violet ≈ #3F01FC (approximate, observed on the Save-the-Date and Nightfall thumbnails; unrelated to the withdrawn 04 "Deluxe band" value; the measured CSS neighbour is #3F01FB, 07 §1.3), deep cobalt ≈ #132891 (launch-gameplay side panel) and signal red (pre-order wordmark variant) [OBSERVATION].
- Shell cinematics flood the whole frame with one hue (Thief = chartreuse) [OBSERVATION].
- Blue Runner "blood" is a hard colour signature in gameplay; see the launch-gameplay thumbnail [OFFICIAL image, viewed].

**Recurring motifs.**
- Shell printing by **WEAVEworms**, silk moths and pupae, and the "grounding" memory test (objects shown to a re-sleeved Runner).
- Antibody's Clair names "biomechanical silkworms that weave androids", "impish AIs lurking in the source code" and "combat androids branded like sneakers" ([Stash 2023](https://www.stashmedia.tv/antibody-bungie-marathon-announcement-trailer/)) [REPORTED].
- PC Gamer notes the grounding scene's debt to Brandon Cronenberg's *Possessor*, which Bungie acknowledged as "one of many inspirations" ([PC Gamer](https://www.pcgamer.com/games/fps/bungie-hired-an-oscar-winner-to-make-marathons-stunning-8-minute-short-but-only-real-sci-fi-nerds-will-spot-the-cult-movie-that-inspired-it)) [REPORTED].

**Gamer realism.** Goldwater built in a squad wipe followed by bickering after respawn, drawn from playing the alpha ([GamesBeat](https://gamesbeat.com/inside-sam-goldwater-and-harmony-korines-official-marathon-short-film/)) [REPORTED].

**Antibody's post-launch statement on style.** "Graphic minimalism … balanced by an utterly maximalist approach to color", with "raw vector graphics render[ing] lethal violence on a loop", and the work cut back "until just the pixelated spine of design concepts remained" ([Stash 2026](https://www.stashmedia.tv/antibody-confirms-you-are-dead-in-their-marathon-cinematic-edit/)) [REPORTED, vendor].

---

## 3. Title-card / typography motion

All [OBSERVATION] from the official storyboards unless noted. Timings are approximate to the sampling interval.

| Behaviour | Where seen | Notes for reproduction |
|---|---|---|
| **Typewriter with block or underscore cursor** | Reveal 5–6 s ("WATCH THE FULL TRAILER NOW" + block cursor); reveal 86–91 s (three-word build, then the last word typed under an acid-green highlight bar ending in "_"); pre-order 3–6 s (green monospace lines) | Word-by-word over ~1 s per word on those cards; a highlight bar sweeps behind the final word. |
| **Slab / bar reveal** | Reveal 10–11 s ("FROM THE CREATORS OF HALO AND DESTINY" stacked, with a green progress bar under it); Cryo end card (green bar under "CRYO ARCHIVE") | Solid colour bar grows left→right as a "loading" underline. |
| **Glyph corruption** | 2023 announce 87–93 s (letters replaced by broken or substituted glyphs for ~2 s, then clean); reveal 4 s / 97 s (overlapping violet letters) | Swap 1–3 glyphs for 1–3 frames at a time; resolve to clean. |
| **Outline → fill** | Reveal 98–100 s: violet glitch → hollow outline → solid acid green | Three discrete states rather than a tween. |
| **Stem-built wordmark** | Pre-order 84–92 s: letters assembled from vertical strokes over ~8 s | Matches the condensed, stencil-like wordmark geometry. |
| **Fragmented slab assembly** | Thief 48–50 s ("T  EF" → "THIEF") | Pieces snap into place, no easing visible at 1 s sampling. |
| **Over-scale slide and settle** | Cryo 80–81 s (cropped giant wordmark → normal); Nightfall 130–132 s (lateral slide on violet) | Big translate with a hard stop. |
| **Dither / scanline disintegration out** | Korine cinematic 465–480 s (card breaks into horizontal pixel bars); Thief 51 s; launch gameplay 128–132 s | 1-bit ordered/threshold dither and horizontal bar tearing. |
| **Logo glitch** | Announce 26–28 s and Cryo 14–16 s (Bungie logo mirrored, slice-offset, pixel-scattered) | RGB/slice displacement on a flat colour field. |
| **Vertical side wordmarks + info stack** | Every end card since 2025 ("MARCH 5 2026", "AVAILABLE NOW", Cryo date card) | Static layout; only the centre copy changes. |
| **Text glitch in copy** | YouTube descriptions: `TRANSMISSION INTERFER~~~~%^&*+{}:"?~~`, `MAYD ~~~~%^&*()_+{}`, alternating-case noise blocks (Pre-Order) [OFFICIAL] | Glitch is a *copywriting* voice too, not just a visual one. |
| **Credits as vertical columns** | Mielgo short end (≈500–515 s): acid-green rotated credit columns | Rotated 90°. |

**UI-side typography.** UI designer Elliott Gray embraced the "fontslop" label and said Bungie won't "remove the SAUCE from the UI", while promising work on navigation and density ([PC Gamer](https://www.pcgamer.com/games/fps/marathon-ui-designer-declares-himself-the-fontslop-merchant-and-promises-bungie-will-never-remove-the-sauce-from-the-ui)) [REPORTED].

---

## 4. In-game UI motion & VFX

Hard data here is thin. Bungie has not published motion specs, and I found no developer talk on UI animation timings. The table below separates what is stated from what is observed.

| Topic | Finding | Tag / source |
|---|---|---|
| **Art pillar includes dither** | Senior art director Brian Vinton calls the aesthetic "graphic retro futurism", including "digital dithering that you see when rendering, and lattice structures seen with 3D printing". | [REPORTED interview] [Space.com](https://www.space.com/entertainment/space-games/bungie-explains-marathons-graphic-retro-futurism-aesthetic-and-the-live-narrative-lessons-it-learned-from-destiny-interview) |
| **Graphic Realism** | Joe Cross: a "simplified/deconstructed universal design language, strong graphic design and color statements, and limited materials", balanced by "realistic proportions & scale". Cites Wipeout, MGS2, Designers Republic, Chris Cunningham, Mielgo and Spider-Verse. | [REPORTED] [Creative Bloq](https://www.creativebloq.com/3d/video-game-design/bungies-art-director-explains-marathons-controversial-art-style) |
| **Glitchy UI** | Press described the pre-reveal UI images as "vibrant graphic design approach to UI with glitchy details". | [REPORTED] [Creative Bloq](https://www.creativebloq.com/3d/video-game-design/fans-are-torn-over-the-vibrant-colours-and-glitchy-ui-art-style-of-bungies-new-marathon-game) |
| **Film grain / static in menus** | A player bug report describes "a film grain and or static affect" visible in menus and darker UI areas. Unclear whether this is intended or a bug. | [COMMUNITY] [Help forum](https://help.marathonthegame.com/hc/de/community/posts/46701269285012-Film-grain-static-background-in-menus-and-in-specific-cases-while-in-matches) |
| **First-boot cinematic: "reprint" visualisation** | Per the community wiki: visuals "flicker" to a digital interface for the *Etherstep* defragmentation software. They then show "digital renders of WEAVEworms printing a Runner shell" and "pixelated flashes of silk moths". Digital renders "resolve into a single green circle", which becomes a biomata eye. | [COMMUNITY wiki] [Marathon Wiki](https://www.marathonwiki.com/Initial_Deployment) |
| **Loading screens = "sense-mem"** | The moth loading screen is described as a fabricated dream that primes the mind during transfer into a cloned shell (creative director Julia Nardin, per a summary of Polygon). | [REPORTED, second-hand] [Pulse summary of Polygon](https://www.pulse.bot/gaming/news/what-marathons-creepy-moth-loading-screen-means-according-to-bungie-308fdc91-bf92-47c0-8e0e-9ecc48c852fe/) |
| **Exfil** | An exfil point is marked on the map, then must be held while it "calibrates". The UESC AI broadcasts "All UESC forces converge". Post-exfil flows to spectate or a stats screen. No cinematic exfil animation is documented. | [COMMUNITY] [Marathon Wiki](https://www.marathonwiki.com/Initial_Deployment); [REPORTED] reviews via search |
| **Death** | Shell death returns the psyche to a liminal state "while their next shell is being woven". The elimination screen itemises lost gear. | [COMMUNITY] wiki above; [REPORTED] reviews |
| **Corpse decay as information** | The ViDoc says "the body slowly decays over time as you loot it", so corpse state tells you how fresh the kill is. | [OFFICIAL via REPORTED] [GamesRadar](https://www.gamesradar.com/games/fps/marathon-fans-love-that-the-extraction-shooter-has-decaying-bodies-but-people-are-split-over-the-invisibility-bungie-please-reconsider-this) |
| **Blood colour** | Runner "blood" is saturated cobalt blue liquid (launch-gameplay thumbnail and 2023 announce frames 73–74 s). | [OBSERVATION] official images |
| **In-trailer VFX palette** | Muzzle flashes and impacts read white-hot with yellow/orange cores. Shields and energy read cyan-white (reveal ~87 s). Data/"corruption" effects are rendered as voxel/pixel scatter in magenta, cyan and acid green (reveal 32–33 s, 41–44 s). Stylised but physically lit, not cel-shaded. | [OBSERVATION] storyboards |
| **Visual retune after alpha** | Bungie's Dec 2025 alpha-vs-current comparison: warmer, more conventional lighting, which drew "generic reshade" complaints. | [REPORTED] [Kotaku](https://kotaku.com/marathon-visuals-art-bungie-updated-director-2000655713) |

**Not found.** I found no confirmed millisecond timings, easing curves or transition specs for menus, and nothing on shield-break visuals beyond gameplay descriptions. Treat any token below as **derived**, not documented.

---

## 5. Sound & music

**People** [OFFICIAL unless noted]
- **Composer: Ryan Lott** (Son Lux).
- **Audio director / music supervision: Chase Combs**: https://www.youtube.com/watch?v=uk4K91aeixU, https://www.youtube.com/watch?v=Gw982zIEc6U
- **Spider Farm** handled music implementation ([Aftermath](https://aftermath.site/marathon-bungie-soundtrack-ryan-lott)) [REPORTED].
- Combs built the framework that made the music interactive ([Explosion](https://www.explosion.com/176345/marathons-composers-on-subverting-expectations-with-the-soundtrack/)) [REPORTED].
- Launch song "In Death We've Just Begun": Lott & Son Lux, vocals and lyrics by Poppy; mixed by Chris Tabron; additional programming by Jordan Munson and Keir Schmidt [OFFICIAL].

**Releases**
- 4-track EP on 2026-02-19: "Rhythm of Writhing Constellations", "Focused Erasures and Sub-Routine Resets", "We Stole a Moon", "Code Race [Extended]" ([Analog Stick](https://www.analogstickgaming.com/news/marathon-music-deepdive)) [REPORTED].
- Full OST on 2026-03-06 ([Final Weapon](https://finalweapon.net/2026/03/06/marathon-soundtracks-now-streaming/)) [REPORTED]:
  - **Vol. I: *Somewhere in the Heavens*** (29 tracks; linear and reworked; includes a Brendan Angelides remix of "Code Race").
  - **Vol. II: *They Are Waiting*** (13 tracks, the "90+ minutes of in-game score").
- The Bungie post describing Vol. I/II is cited via search snippet: https://www.bungie.net/7/en/News/Article/marathon_ost_streaming_now [OFFICIAL, not directly readable].
- Award nominations reported: World Soundtrack Awards, Golden Joysticks audio design, and a Grammy FYC campaign ([The Game Post](https://thegamepost.com/marathon-composer-ryan-lott-halo-destiny-music/)) [REPORTED, single source, unverified].

**Style and process** [REPORTED, Aftermath unless noted]
- Combs wanted to "blur the line between score and sound"; Marathon "does not have a conventional score". He cites Jóhann Jóhannsson's *Sicario* and *Arrival* for tension and mood.
- **Human voice fragments** are used as instruments: Lott looked for "the emotion trapped inside the sound" that survives heavy manipulation.
- **Prepared upright piano** (metal, paper, plastic and putty on the strings), improvised, then cut into **tempo-synced loops and granular** material. Lott says there is "no piano on the score, per se".
- **Expressive E Osmose** (MPE synth) with custom patches ([Aftermath](https://aftermath.site/marathon-bungie-soundtrack-ryan-lott); [Synthtopia](https://www.synthtopia.com/content/2026/03/06/behind-the-scenes-with-the-music-of-marathon/)).
- Bungie frames it as "contemporary electronic influences and human performances" [OFFICIAL, YT desc].
- Aimed against synthwave and orchestral-action norms: "dissonant and atmospheric", mixed so it never masks footsteps, reloads or zone timers ([Explosion](https://www.explosion.com/176345/marathons-composers-on-subverting-expectations-with-the-soundtrack/)).
- Lott deliberately avoided Halo and Destiny music ([The Game Post](https://thegamepost.com/marathon-composer-ryan-lott-halo-destiny-music/)).
- Aftermath's own characterisation: "crunchy", "haunting space bangers".

**Trailer music**
- 2023 announce: Justice "Heavy Metal" (SebastiAn remix), a distorted French-touch electro banger. The 3 s black drop at 60–62 s reads as a musical drop [OFFICIAL + OBSERVATION].
- Mielgo short: Bach's Adagio in D minor, used to tie the characters to an older humanity ([Cartoon Brew](https://www.cartoonbrew.com/shorts/alberto-mielgos-search-for-visual-poetry-in-marathon-cinematic-short-247345.html)) [REPORTED].
- Launch cinematic: an original Son Lux/Poppy song; sound and mix by Dynamite Laser Beam [OFFICIAL/REPORTED].

**Game sound design**
- Reviews consistently praise positional audio. Game Informer says the audio design "can't be praised enough" for conveying information ([Game Informer](https://gameinformer.com/review/marathon/actions-have-consequences)). Others single out metallic and muffled footsteps and doors as tension sources [REPORTED, via review search].
- Bungie's audio team (Combs, Jennie LaBonte, Jeramy Koepping, Keith Sjoquist) appeared on the *Audio Logs* podcast covering foley and prop recording; not reviewed in detail ([rss.com](https://rss.com/podcasts/audio-logs)) [REPORTED].
- **No public detail found on UI SFX.** Descriptions of menu sounds would be [OBSERVATION] only and need a capture session.

**Voice and in-fiction audio**
- The first-boot cinematic layers multiple news broadcasts that "cut in and out", and the ONI AI narrates the defragmentation ([Marathon Wiki](https://www.marathonwiki.com/Initial_Deployment)) [COMMUNITY].
- ARG audio fragments are framed as recovered archive files ([YouTube](https://www.youtube.com/watch?v=y-BU_bs3qeE)) [OFFICIAL].

---

## 6. Alberto Mielgo

**Credits** [OFFICIAL, YT desc]
- **Title:** "Marathon | Reveal Cinematic Short".
- **Released:** 2025-04-12.
- **Production:** written and directed by Mielgo; produced by Sergio Jiménez; made by Pinkman.TV (his studio), Agora (Canada, animation) and Illusorium (Madrid). Vendor roles per [Cartoon Brew](https://www.cartoonbrew.com/shorts/alberto-mielgos-search-for-visual-poetry-in-marathon-cinematic-short-247345.html) [REPORTED].
- **Voice cast:** Erica Lindbeck, Elias Toufexis, Nika Futterman, Donnla Hughes; narration by Ben Starr.

**Process** [REPORTED]
- Pitched in early 2024 as a treatment built on Shelley's "Ozymandias". Bungie art director Joe Cross was involved, and Bungie "didn't want a typical cinematic".
- Seven vignettes on entropy and recursion; each upload loses memories.
- Animation done from camera reference, not mocap ([Cartoon Brew](https://www.cartoonbrew.com/shorts/alberto-mielgos-search-for-visual-poetry-in-marathon-cinematic-short-247345.html)).
- Mielgo denied AI use and listed "paintings, animations, 2D and 3D work, compositing, and renders" by "155 incredible people" ([PC Gamer](https://www.pcgamer.com/software/ai/marathon-cinematic-director-alberto-mielgo-says-the-8-minute-reveal-video-was-not-made-with-ai-and-frankly-he-cant-believe-he-even-has-to-say-that)).

**Signature**
- A "blend of photorealism and abstraction, vibrant colors, clean light and the rich detail" ([Creative Bloq](https://www.creativebloq.com/entertainment/gaming/the-marathon-cinematic-looks-absolutely-breathtaking-its-one-of-the-best-short-sci-fi-movies-ive-seen-in-years)) [REPORTED].
- "Painterly sci-fi aesthetics" ([Motionographer](https://motionographer.com/quickie/alberto-mielgo-bungie-marathon/)) [REPORTED].
- From earlier work: an impressionist line "between realism and … graphic novel–like look", rendering that "looks photographic, it looks painted". He claims *The Windshield Wiper* pioneered the animating-on-twos look later seen in Spider-Verse ([search summary of Indielife / Evan Dileo blog / Hollywood Reporter](https://www.hollywoodreporter.com/movies/movie-features/oscars-the-windshield-wiper-alberto-mielgo-1235106097/)) [REPORTED, partly second-hand].
- He self-describes his work as a "visual poem" ([Cartoon Brew](https://www.cartoonbrew.com/shorts/alberto-mielgos-search-for-visual-poetry-in-marathon-cinematic-short-247345.html)).

**Influence on the Marathon look** [REPORTED]
- Cross explicitly credits "the work of Alberto Mielgo and the affect Into The Spiderverse had on Blockbuster animation" with giving the team confidence "to take more visual & creative risks" (2023, before Mielgo was hired) ([Creative Bloq](https://www.creativebloq.com/3d/video-game-design/bungies-art-director-explains-marathons-controversial-art-style)).
- Mielgo says he wanted to stay faithful to the existing Marathon designs ([Cartoon Brew](https://www.cartoonbrew.com/shorts/alberto-mielgos-search-for-visual-poetry-in-marathon-cinematic-short-247345.html)).

**Frame observations** [OBSERVATION]
- About 2:1 aspect (the storyboard sprite is 359×180).
- Teal-green and amber grade with grain and halation.
- Graphic-designed costumes (face decals, crosses, checkers) shot like photography.
- The green chair room recurs at ~165–195 s, ~245–260 s and ~485–490 s as a visual refrain.

---

## 7. Implications for the site

These are **derived** motion and sound tokens, built from the observations above. Nothing in this section is official spec; tune it in prototype.

### Motion principles
1. **Cut, don't tween.** The dominant transition is a hard cut or a stepped digital effect. Use `steps()` or discrete states over smooth fades. Reserve long eases for one "filmic" layer (hero imagery).
2. **Digital-material transitions:** dither dissolve, pixel mosaic, scanline slice, vertical-bar wipe. Dither is an official pillar (Vinton).
3. **Type is the event.** Titles are typed, assembled, corrupted, then resolved. They should never simply fade in.
4. **Status micro-copy everywhere** (SYS SCAN / EXFIL / CONSCIOUSNESS STABLE style), animated as terminal output.
5. **One brand hue plus a per-section flood hue**, mirroring the shell cinematics.

### Tokens (proposal)

| Token | Value | Basis |
|---|---|---|
| `--dur-flash` | 50–83 ms (3–5 frames @60) | Flash frames between montage shots [OBS] |
| `--dur-cut-beat` | 400–1000 ms per item in a staggered "montage" list | ≈1 cut/s montage sections [OBS] |
| `--dur-type-char` | 18–30 ms/char (monospace), or ~250 ms/word for word-mode | Typewriter cards resolve a 3–4-word line in ~1–2 s [OBS] |
| `--cursor-blink` | 530 ms on/off, `steps(1)` | Block and underscore cursors [OBS] |
| `--dur-glyph-glitch` | 2–3 iterations × 40–70 ms of random glyph swaps, then lock | Wordmark corruption ~2 s window [OBS] |
| `--dur-slab-reveal` | 280–360 ms, `cubic-bezier(.7,0,.2,1)` (hard in, hard stop) | Bar/underline "loading" reveals [OBS] |
| `--dur-overscale-settle` | 500–700 ms from scale 1.6–2.0 → 1, `cubic-bezier(.16,1,.3,1)` | Cryo and Nightfall wordmark slides [OBS] |
| `--dur-dither-dissolve` | 300–600 ms, 6–10 discrete steps (Bayer 4×4/8×8 threshold) | Launch-gameplay, Thief and Korine end-card dissolves [OBS] + Vinton "digital dithering" [REPORTED] |
| `--dur-scanline-tear` | 150–250 ms, 4–8 horizontal bands offset ±2–8 % | Korine end-card bar disintegration [OBS] |
| `--dur-filmic` | 900–1400 ms, `cubic-bezier(.4,0,.2,1)`; slow 1.00→1.04 Ken Burns on hero stills | Mielgo / Korine long takes [OBS] |
| `--blackout` | 600–3000 ms full black before a major reveal | 3 s drop in 2023 trailer; black pauses in Korine film [OBS] |
| `--grain` | 3–6 % animated noise overlay at 12–24 fps, `mix-blend-mode: overlay` | Film grain in cinematics; grain/static in menus [OBS/COMMUNITY] |
| `--c-brand` | #C0FE03 (acid green), on #000/#0A0A0C | Sampled from official thumbnails [OBS] |
| `--c-flood-*` | violet ≈#3F01FC (observed, approximate) · cobalt #132891 · signal red · chartreuse wash | Seasonal and shell cards [OBS] |
| `--c-blood` | saturated cobalt (#1E2BFF-ish) for "damage/death" states | Blue Runner blood [OBS] |

### Reduced motion
- Replace dither, glitch and typing with instant state swaps.
- Keep grain static or off.
- Never strobe: cap flashes at 3 per second, per WCAG 2.3.1.

### Lore-specific set pieces
- **"Reprint" page transition:** black → green circle → a lattice/dither build-up of the next page (WEAVEworm printing) → resolve. Use for chapter changes.
- **"Grounding" interstitial:** a centred object image with a terminal prompt ("RECOGNITION RESPONSE: …"), referencing the memory test.
- **Death/lost-data state:** content fragments into blue pixel scatter. Use for 404 or redacted lore.
- **Exfil CTA:** a hold-to-confirm button with a calibrating progress slab, framed by "UESC FORCES CONVERGE" status copy.

### Sound palette for the site
Opt-in, off by default, −18 to −24 LUFS short-term. Derived from Lott/Combs descriptors.
- **UI tick:** 15–30 ms band-passed noise click or FM blip (2–4 kHz, fast decay). Typewriter chars can share one sample with ±50-cent pitch jitter.
- **Confirm / slab reveal:** short descending FM "chirp" (80–120 ms) plus a soft sub thump (50–60 Hz, 120 ms).
- **Glitch:** 40–80 ms bitcrushed and granular-stuttered vocal fragment. This echoes the official "voice as instrument" approach.
- **Reprint / page build:** 600–1200 ms granular swell of prepared-piano-like metallic plucks, time-stretched. Resolve on a single detuned tone.
- **Ambient bed:** sparse, dissonant drone with occasional prepared-piano loop fragments. Leave silence; "blur score and sound".
- **Death / 404:** downward pitch-bend plus tape-stop (300 ms) into hiss.
- **Avoid:** synthwave arps, orchestral hits, and Halo/Destiny pastiche, all of which the composers explicitly rejected.
- Do not ship official OST audio. Link to the official streams instead.

---

## 8. Open questions

1. **Exact UI motion timings and easings.** Not public. They need a capture session: 60 fps screen recording of the menus, lobby, inventory, death screen and exfil, with frame counting.
2. **UI sound design** (menu blips, hover and confirm sounds). There is no published description. The *Audio Logs* podcast episode and the ViDoc "Audio and music" chapter (6:52) are the best leads; transcripts were not retrievable here.
3. **Shell cinematics and the Nightfall trailer**: director and studio not credited. Antibody's 2026 "You Are Dead" edit may cover some of them; confirm.
4. **Bungie blog posts** ("Music of Marathon" blog, OST post, Gameplay Reveal Showcase) are unread directly because bungie.net is client-rendered. Content is cited via secondary coverage.
5. **Cut lengths below 1 s.** Storyboards sample at 1–5 s. Frame-accurate shot lengths need the actual video files.
6. **Is the menu film grain/static intended?** Players report it as a possible bug.
7. **The Mielgo short's delivered aspect ratio** (about 2:1 by sprite size) should be confirmed against the video stream.
8. **Award claims** (WSA, Golden Joystick, Grammy FYC) rest on a single source.
