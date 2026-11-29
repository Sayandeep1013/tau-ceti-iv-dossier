# Marathon (2026): a style study

> **Superseded (2026-11-29).** The research-backed study is `research/00-MARATHON-ART-STYLE.md`, and the site spec is `DESIGN-SPEC.md`. Several values below are wrong per measured official assets: `#CFFF04`, the paper base, steel, cobalt `#2440FF`, the "high fashion" influence, and the fonts. This file is kept only as a record of the first build.

These notes are the basis for the site's design. They cover what the look is made of, why Bungie made it that way, and how this site turns each idea into its own design work. It does not copy Bungie's assets.

## 1. What the art team says the look is

**"Graphic realism."** This is Joseph Cross's production term (art director, 2023 thread). He describes two halves that pull against each other:

| Graphic side | Realism side |
|---|---|
| a simplified, deconstructed universal design language | realistic proportions and scale |
| strong graphic design and *color statements* | implied function and detail |
| *limited materials* | a grounded world |

The stated goal is *"a visual 'brand' of science fiction"* that stands the test of time.

**"Graphic retro futurism."** This is Senior Art Director Vinton's term (2026). He describes it as retro roots, oddball cool and modern tech. He named two concrete sources: **the digital dithering you see while rendering** and **lattice structures from 3D printing**. The team's aim is to *"make the weird and unexpected look cool."* He says cyberpunk and techwear "grew out of a search for freshness and surprise."

**Influences the team lists:** The Designers Republic (Wipeout's graphic identity), Wipeout, Mirror's Edge, MGS2, Ghost in the Shell, Aeon Flux, Otomo, Koji Morimoto, Chris Cunningham, Alberto Mielgo (who directed the narrative trailer), Into the Spider-Verse, F1/MotoGP livery, high-end fashion, and the original 1994 Marathon.

**Type (from Fonts In Use):** KH Interference for display, a custom *Shapiro Wide 65* for headings, *IvyPresto* (a high-contrast serif) for in-game headings, and *Fraktion Mono* for body text. The UI designer happily owns the label "fontslop." Mixing many typefaces is a deliberate choice.

## 2. The intent underneath

1. **Science fiction treated as a brand system.** Every faction is a corporation, and corporations have identity manuals. So the world is drawn the way a corporation would draw itself: logos, part numbers, regulatory labels and safety color. The look is in-world propaganda.
2. **Flat color has to carry meaning.** "Limited materials" means a surface is defined by a field of color, not by texture. Color becomes a signal: hazard, faction, ownership. If you take away the color, the hierarchy goes with it.
3. **Clinical calm against something alien.** A lot of the key art sits on pale, sun-bleached grey and white, not black. The colony is a clean product, and the horror comes from what has grown into it.
4. **Rendering artifacts as ornament.** Dithering and lattices are the marks a machine leaves. Runners are machines: their consciousness is printed into bodies. The texture of the world is the texture of how it gets made.
5. **Typography as architecture.** Type is cropped, set huge and run off the edge, then layered with tiny technical text. Scale contrast replaces illustration.
6. **The interface is a character.** The UI is "slightly abstract" and dense on purpose, because you are reading corporate machinery. Durandal is an AI that took over a ship, so in this world any interface could be his.

## 3. How this site turns that into its own design

| Idea | Implementation here |
|---|---|
| The interface is a character | The whole site is a **run**. A HUD shows run time, a progress rail shows the timeline, intel is collected as you scroll, and you extract at the end. |
| Rendering artifacts | Every image is rendered live in **ordered Bayer dithering** on canvas. No photos and no Bungie art. |
| Lattice | Runner shells are drawn as **procedural lattice figures**, not character art. |
| Limited materials | Six colors only. Every section is one flat color field. |
| Type as architecture | A wide grotesk (Archivo at width 125) is cropped across the viewport, with micro mono text around it. |
| The serif means something | **Only Durandal speaks in serif** (Instrument Serif italic). When the AI takes over the HUD, the serif shows you it's him. |
| Brand-manual world | Each faction gets an original geometric mark and a "field assessment" sheet. |
| Memory loss on death | The boot screen reports imprint integrity below 100%. Missing data shows as `[FRAGMENT NOT RECOVERED]`, which is in-world and also honest about what isn't known. |

### Tokens
- Paper `#E4E6DF` / Ink `#000000` / Acid `#CFFF04` / Signal `#FF2E4C` / Cobalt `#2440FF` / Steel `#9A9E97`
- Display: Archivo, variable `wdth 62–125`, weights 200–900
- Data/body: Martian Mono, variable width
- Durandal: Instrument Serif italic

## Sources
- 80.lv: art director shares influences (Cross's "graphic realism" thread)
- Space.com: Bungie on "graphic retro futurism" (Vinton, Nardin)
- Fonts In Use: Marathon (2026) typefaces
- FRVR: on Marathon's UI and "fontslop"
- Wikipedia: Marathon (2026 video game); HardcoreGamer lore primer; EndgameXpress faction essay

## 4. Shell dossiers (runners/)

Each shell has its own page and its own graphic world. All of them follow one rule: **vibrant, then destroyed**. Start from a loud, confident design system, then damage it in a way that suits the character.

| Shell | Theme | How it is damaged |
|---|---|---|
| Destroyer | Hazard livery: safety orange, stencil type | Scorching, bullet holes, breaches that show the lattice |
| Vandal | Street race: magenta and cyan halftone, italic speed type | Spray drips, misregistered print plates |
| Thief | Counterfeit receipt: thermal paper, violet stamps | Fading, tears, VOID stamps |
| Triage | Pharma packaging: sterile white, clinical mint | Contaminant fluid, cracked casing (no red cross emblem) |
| Recon | Thermal surveillance: a heat-ramp palette | Signal dropout, slipped rows |
| Assassin | Razor couture: bone, black, one line of blade red | A single clean razor slice |
| Rook | Scavenger zine: rust, moss, xerox, duct tape | All of the above, patched |
| Sentinel | Corrupted file: system cobalt, error magenta | Data corruption, and honest about what isn't known |

Every image is rendered live by `js/figure.js`. It draws flat geometric parts, fakes volume from a blurred silhouette, applies ordered dither, then runs the damage passes. Click a hero figure to reprint it with fresh damage.

**Drop-in art:** put an image in `assets/runners/` and name it in `assets/runners/manifest.json`. The dossier dithers it into that shell's palette and adds it to the field captures.

**Regenerate pages** after editing `js/runners-data.js`: `node tools/gen-pages.mjs .`
