// NuCaloric dossier: a brand audit of the one faction whose logo is stamped on the colony.
// Order: the claim, the supergraphic on the farm, the agent as mascot, the glyph indoors,
// the glyph on the HUD, the packaging grammar, the ledger, the directive, the colour.
export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'A grocer with a legal stake in a dead colony. Its squared nu glyph is printed on farm prefabs, lab counters, hazmat suits, pipes and the runner\'s own HUD; its agent is a wall of candy-pink gloss.',
    src: 'BUNGIE / ARTSTATION ART BLAST // IN-GAME HUD // YOUTUBE',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'THE GROCER\'S CLAIM',
      kicker: 'TC4-FX-02 // STAKEHOLDER OF RECORD',
      lede: 'It fed Sol. It wants its colony back.',
      paras: [
        {
          text: 'Bungie\'s own pitch is mild. NuCaloric appears as a humanitarian body, a group of legal stakeholders in the Marathon expedition who want to learn what went wrong and whether anything on Tau Ceti IV can still be saved. The same guide points it at players who favour healing and survivability. No other employer on file is introduced in the language of a relief charity.',
          src: 'BUNGIE / PLAYSTATION.COM RUNNER\'S GUIDE',
          badge: 'OFFICIAL'
        },
        {
          text: 'The fan record gives the stakeholder a second role. NuCal representatives sat on the New Cascadia council beside Traxus and CyberAcme, so the company now surveying the ruin once helped govern it. The in-game text credits its rise to public good paired with relentless efficiency, and its catalogue ran from housing units down to cosmetics. This file reads that formula in the packaging below: a cheerful mark, inventory numbers, and instructions for sharing.',
          src: 'FANDOM WIKI / NUCALORIC (IN-GAME TEXT) // MARATHONWIKI / LORE: NEW CASCADIA',
          badge: 'COMMUNITY'
        },
        {
          text: 'The founder, Gus Moraine, is on file only as a signature. Bungie titled the 187 ad as a message from him, and he does not appear in it. What appears is a squeeze pouch. Any portrait of Moraine, and any account of how a famine charity of the 2360s became a colonial stakeholder five centuries later, is outside this archive.',
          src: 'BUNGIE / YOUTUBE (A MESSAGE FROM GUS MORAINE, NUCALORIC)',
          badge: 'OFFICIAL'
        },
        {
          text: 'Press coverage is cooler. PCGamesN describes Gaius as a bare pink head without expression and with a smooth, practised voice, played by Darin De Paul, and says its contracts dig into why the expedition failed more than a century ago. Gamereactor lists the company\'s trade as food, clothing and basic goods, the ordinary stock of a colony rather than its weapons.',
          src: 'PCGAMESN / 2026-02-04 // GAMEREACTOR / 2026-03-16',
          badge: 'REPORTED'
        },
        {
          text: 'The fan record places the first cases of the 2812 contagion in the colony\'s bio-research and food facilities, the protein algae ponds above all. Those are the buildings this file finds stamped with the nu glyph. The record does not name NuCaloric as the cause. This file notes the address and draws no conclusion from it.',
          src: 'MARATHONWIKI / LORE: TIMELINE, LORE: TAU_CETI_IV (VIA SITE RESEARCH 06)',
          badge: 'COMMUNITY'
        }
      ]
    },

    {
      type: 'details',
      title: 'THE NU ON EVERYTHING',
      kicker: 'COMPLEX // ART BLAST // EVE ASTRA',
      file: 'environments/ref-artblast-astra-marsh-complex.jpg',
      items: [
        { crop: [8, 22, 36, 55], ratio: '3/2', caption: 'FULL LOCKUP // POD', note: 'The formal signature. A black C bracket and a lime nu sit side by side on a white panel, with NuCaloric Agriculture set small below and a serial ending 006. A hatched bar and "+" ticks frame it like a product label stuck on a rounded black pod.' },
        { crop: [54, 22, 82, 55], ratio: '3/2', caption: 'SUPERGRAPHIC // MODULE', note: 'The glyph alone, black on white and taller than the window band beside it. At this size the 45-degree stepped joints read clearly, and pixel-step notches mark the panel edge. The module wears it the way a carton wears its brand.' },
        { crop: [0, 49, 38, 94], ratio: '3/2', caption: 'STOCK NUMBERS // CRATES', note: 'The crates carry no logo, only inventory: 354 and 809 (with a slashed zero) in a tall grey stencil, double chevrons, red corner caps and dashed seal tape. A second 809 sits stacked below. The farm is labelled like a warehouse shelf.' },
        { crop: [62, 63, 88, 94], ratio: '3/2', caption: 'FLEET MARK // CART 03', note: 'The smallest application. A white wheeled cart stencilled 03, with the nu glyph and the Agriculture line repeated small on its flank and yellow-black chevrons on the bumper. Even the yard equipment is branded.' }
      ]
    },

    {
      type: 'style',
      title: 'GAIUS, CANDY TILE',
      kicker: 'AGENT STRIP // FACTION SCREEN ART',
      image: {
        file: 'factions/ref-wiki-agent-nucaloric.png',
        alt: 'A tall strip of glossy pink and red tiles in four columns, pale and streaked white on the left, deep crimson on the right, with three small yellow square boxes and a black vertical NUCALORIC tab.',
        caption: 'GAIUS // FACTION SCREEN STRIP // REHOSTED BY THE FANDOM WIKI'
      },
      pins: [
        { x: 8, y: 22, label: 'WET GLOSS', note: 'The left column is almost white: soft blown-out specular streaks run down each tile, the look of wet plastic or boiled sugar under a hard light from the left.' },
        { x: 84, y: 28.7, label: '229 0', note: 'A thin yellow square box with the label "229 0" set above it in a small white sans. It sits on the darkest column, like a tracking reticle.' },
        { x: 68, y: 38, label: '19973', note: 'A second box, tagged "19973", one tile lower and one column left. The two boxes step diagonally down the strip.' },
        { x: 74.5, y: 46.5, label: 'THIRD BOX', note: 'A third box with no number, at the point where the black tab begins. Its lower edge meets the tab\'s top corner.' },
        { x: 30, y: 48.3, label: 'TILE SEAM', note: 'Each tile is a tall rounded rectangle; dark seams cut the strip into a grid of four columns. The colour steps from pale pink to crimson across the columns.' }
      ],
      notes: [
        { k: 'FACE', v: 'None. PCGamesN describes the full avatar as a bare pink head that shows no expression; this strip shows only tiles. Whether they are that head\'s surface seen close or a backdrop is not on file. SPECULATION.' },
        { k: 'MARKS', v: 'Yellow square boxes with numeric tags, the only line work in the frame. They read like machine-vision tracking boxes placed over the mascot. SPECULATION.' },
        { k: 'MATERIAL', v: 'Gloss throughout: no matte surface, no texture, no grain. Candy, lacquer or packaging film.' },
        { k: 'LIGHT', v: 'Lit from the left; highlights burn out on the left two columns and fall off to near-maroon on the right.' }
      ]
    },

    {
      type: 'gallery',
      title: 'STAMPED IN THE FIELD',
      kicker: 'THREE INTERIORS // THREE APPLICATIONS',
      layout: 'triptych',
      plates: [
        { file: 'runners/vandal-runner-blog-03.jpg', crop: [8, 48, 42, 92], caption: 'LAB COUNTER // BLUE ROOM // PRESS KIT', alt: 'A white lab counter with READ NOTICE BEFORE USE printed on its lip, two glowing underlights, and two white discs carrying a blocky nu glyph on a cobalt front panel.' },
        { file: 'environments/ref-artblast-mayle-perimeter-lighting.jpg', crop: [62, 25, 100, 76], caption: 'HAZMAT RACK // VIOLET ROOM // ART BLAST', alt: 'Yellow hazmat suits on red hooks in violet light, the nearest marked NU on the chest and 008 down the sleeves, a larger suit in the foreground marked 008 9/1a.' },
        { file: 'environments/ref-artblast-saleemi-perimeter.jpg', crop: [60, 54, 86, 88], caption: 'PIPE END // ORANGE ROOM // ART BLAST', alt: 'A green pipe running into dark water beside an orange ledge with repeating tape; its black end cap is stencilled NU CAL in two lines.' }
      ],
      note: 'Three rooms, three colour floods, one mark. On the cobalt lab counter the glyph is built from stacked rectangles, a stencil version of the monoline, printed white inside white discs, with ATTACH and SEAL tape on the cabinet behind. On the violet rack it becomes NU in bold capitals on the suits\' chests, beside 008 sleeve numerals, so the workers wear the label the products wear. In the orange room it shrinks to NU CAL on the cap of a green pipe, half under water, where nobody is meant to read it. The Vandal still is a press-kit frame; the other two are concept and lighting studies, not captures.'
    },

    {
      type: 'style',
      title: 'THE CONTRACT CHIP',
      kicker: 'IN-RUN HUD // PERIMETER, NORTH RELAY',
      image: {
        file: 'ui/fiu-hud-in-raid-outpost.png',
        crop: [67, 7, 97, 21],
        alt: 'A translucent grey contract panel over fog: a cyan A1 tag and a white nu glyph at left, a 0/1 counter and the line Scan Fungal Bioprinter in Overflow, then a padlock and a dimmed line Download agriculture report in North or South Relay.',
        caption: 'CONTRACT TRACKER // IN-GAME // CAPTURE VIA FONTS IN USE'
      },
      pins: [
        { x: 4.3, y: 54, label: 'A1', note: 'A small cyan A1 tag outside the panel. The same tag sits beside the runner\'s name in the lower left of the full frame.' },
        { x: 12, y: 54, label: 'OWNER MARK', note: 'The nu glyph in white, about the size of a letter. It is the only identification the contract carries: no company name, no colour, just the mark.' },
        { x: 24.6, y: 35, label: '0/1', note: 'A step counter in the same monospace as the task text: nothing scanned yet.' },
        { x: 24.6, y: 72, label: 'PADLOCK', note: 'The second step is locked until the first is done. Steps are sequential.' },
        { x: 63, y: 32, label: 'STEP ONE', note: 'Scan Fungal Bioprinter in Overflow, set in white monospace. A survey task, not a kill.' },
        { x: 60, y: 71, label: 'STEP TWO', note: 'Download agriculture report in North or South Relay, dimmed to grey while locked. The payload is a document about crops.' }
      ],
      notes: [
        { k: 'PLACE', v: 'The compass in the full frame reads NORTH RELAY, a Perimeter sector, though the filename says Outpost. The grocer\'s survey work reaches past its own farm.' },
        { k: 'PANEL', v: 'A translucent grey slab tilted about one to two degrees, with a hairline rule between the steps. Fog shows through it.' },
        { k: 'TYPE', v: 'All task text is monospace. The glyph is the one non-typographic element.' }
      ]
    },

    {
      type: 'details',
      title: 'PACKAGING GRAMMAR',
      kicker: 'THE 187 AD // READ BY ZONE',
      file: 'factions/nucaloric-187-ad-yt.jpg',
      items: [
        { crop: [0, 0, 43, 57], ratio: '4/3', caption: 'MARK, NAME, NUMBER', note: 'Three registers stacked. The white nu tops the magenta side band, NuCaloric sits in a plain black sans, and 187 fills the field in magenta numerals whose bowls are cut open by square notches, a stencil drawn as display type.' },
        { crop: [0, 46.5, 40, 100], ratio: '4/3', caption: 'SPONSORED MESSAGE', note: 'The foot of the side band: two pixel arrows and the words Sponsored message, set sideways in white. Out in the field sits a mono code, YZ01-23AB-45CD, with C33 beside it, like a batch number on a lid.' },
        { crop: [44, 2, 96, 71], ratio: '4/3', caption: 'MOUTH, FRIEND MOUTH', note: 'The pouch has two spouts with pink caps and ring pulls. One is labelled MOUTH, the other FRIEND MOUTH, each with a dotted arrow, and FRIEND and SHARE are printed round the shoulder. A ration designed to be shared, with instructions.' },
        { crop: [46, 30, 100, 100], ratio: '4/3', caption: 'BURGER 2X', note: 'A yellow BURGER chevron tab over a magenta band, a large white 2X, a three-bar burger icon with a zigzag, and the line "Tastes like meat. Isn\'t." On the right edge, a barcode stack ends in a pixel X and a small burger-dome glyph.' }
      ]
    },

    {
      type: 'notes',
      title: 'WHAT GAIUS ASKS',
      kicker: 'TERMS OF EMPLOYMENT',
      items: [
        { kicker: 'WORK', title: 'EXPLORE AND GATHER', body: 'NuCal contracts are surveys: go somewhere, collect something, bring it back. Press coverage frames them as an inquiry into why the expedition failed, rather than a fight.', src: 'GAMEREACTOR / 2026-03-16 // PCGAMESN / 2026-02-04', badge: 'REPORTED' },
        { kicker: 'EXAMPLE', title: 'A SCAN, THEN A DOWNLOAD', body: 'One live contract on file: scan a fungal bioprinter in Overflow, then download an agriculture report from North or South Relay. The second step stays locked until the first is done.', src: 'BUNGIE / IN-GAME HUD (FONTS IN USE CAPTURE)', badge: 'OFFICIAL' },
        { kicker: 'PAYMENT', title: 'PAID IN SURVIVAL', body: 'Rewards listed by the press: free daily shield charges, patch kits, regeneration head implants and shield upgrades. The food company pays its runners in the means to stay alive for the next job.', src: 'GAMEREACTOR / 2026-03-16', badge: 'REPORTED' },
        { kicker: 'SEASON', title: 'THE NUCAL PASS', body: 'The Nightfall Refresh added a Reward Pass of skins inspired by NuCal. This archive holds no image of those skins, so their livery is not decoded here.', src: 'BUNGIE / STEAM NEWS NIGHTFALL REFRESH', badge: 'OFFICIAL' }
      ]
    },

    {
      type: 'quotes',
      title: 'GAIUS DIRECTIVE',
      kicker: 'ON THE RECORD',
      items: [
        { quote: 'Our mission, my principal directive, is to ensure humanity\'s survival by meeting its most basic needs.', src: 'MARATHONWIKI / LORE: GAIUS', badge: 'COMMUNITY' },
        { quote: 'seek to understand where it all went wrong', src: 'BUNGIE / PLAYSTATION.COM RUNNER\'S GUIDE', badge: 'OFFICIAL' },
        { quote: 'Tastes like meat. Isn\'t.', src: 'BUNGIE / YOUTUBE (NUCALORIC 187 AD)', badge: 'OFFICIAL' }
      ]
    },

    {
      type: 'palette',
      title: 'CANDY VS FARM',
      kicker: 'MEASURED // DOMINANT.PY AND MANIFEST',
      groups: [
        { label: 'GAIUS STRIP', file: 'factions/ref-wiki-agent-nucaloric.png', hexes: ['#F26996', '#EC5385', '#D82359', '#C8134B', '#B61143', '#7F0E22', '#CEB453'], note: 'Left column to right column, then the darkest tile under the tracking boxes, then the boxes\' yellow. One hue, stepped by light alone.' },
        { label: 'THE 187 AD', file: 'factions/nucaloric-187-ad-yt.jpg', hexes: ['#FFFFFF', '#E21E5F', '#CC0B56', '#B45575', '#B9B1AB', '#D6D0D0', '#B2AC3E'], note: 'Studio white, then two magentas: #E21E5F is also this page\'s spot colour. Grey render shadow, and the yellow of the BURGER tab.' },
        { label: 'THE FARM IT BRANDED', file: 'environments/ref-artblast-astra-marsh-complex.jpg', hexes: ['#79878B', '#6C7165', '#8C897C', '#707838', '#C1B94F', '#585DAA', '#453C23'], note: 'Haze sky, fogged field, the black pod washed to grey, the lime module in shade and sun, cobalt roof tabs, grass. The candy pink does not reach the farm; the fog takes its place.' }
      ]
    },

    {
      type: 'related',
      title: 'CROSS-REFERENCE',
      items: [
        { href: '/zones/dire-marsh.html', label: 'DIRE MARSH', kicker: 'ZONE', note: 'The farm sector the glyph is stamped across.' },
        { href: '/codex/#gaius', label: 'GAIUS', kicker: 'CODEX', note: 'The agent.' },
        { href: '/codex/#bio-research', label: 'BIO-RESEARCH', kicker: 'CODEX', note: 'Where the contagion record begins.' },
        { href: '/zones/perimeter.html', label: 'PERIMETER', kicker: 'ZONE', note: 'North Relay, Overflow and the hazmat rack.' },
        { href: '/shells/vandal.html', label: 'VANDAL', kicker: 'SHELL', note: 'Fights in front of the nu counters.' }
      ]
    }
  ]
};
