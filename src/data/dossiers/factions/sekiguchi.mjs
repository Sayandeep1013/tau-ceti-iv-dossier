// Sekiguchi Genetics dossier. Every image opened; pins and detail crops checked with tools/pin-preview.py.
// Palette hexes: tools/measure/dominant.py sub-boxes (Nona strip, WEAVEworm photo) and the manifest palette (Cradle environment).
export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'The company that makes the body. Sekiguchi Genetics sells runners their flesh as a product line: porcelain casing, a worm boxed like a perfume sample, live stock serialised on a rack, and a stencil that turns up on another shell.',
    src: 'BUNGIE / RUNNER\'S GUIDE; COLLECTOR\'S EDITION; SEASON 2 PRESS KIT',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'style',
      title: 'NONA, PORCELAIN',
      kicker: 'FACTION ART // READ AS A SURFACE',
      image: {
        file: 'factions/ref-wiki-agent-sekiguchi.png',
        alt: 'The Sekiguchi agent strip: an extreme close-up of a pearl-white glazed body with faint seams, grey pixel squares, a tiny printed serial, a red glass eye at the left edge, green translucent claw tips and a violet blur at the bottom, beside a black SEKIGUCHI tab.',
        caption: 'SEKIGUCHI AGENT STRIP // NONA, IN-GAME FACTION ART'
      },
      pins: [
        { x: 45, y: 18, label: 'GLAZED DOME', note: 'The top half of the strip is one curved shell surface, so close that it fills the frame. It is matte-glazed white with a faint warm blush and a few pinprick flecks, like fired porcelain. No face is offered. The mascot is shown as a surface.' },
        { x: 72, y: 43, label: 'PIXEL FAULT', note: 'A cluster of flat grey squares sits on the curve and does not follow it. They read as render or compression blocks laid over the body. The same stepped squares make up the Sekiguchi logo, so the glitch and the brand mark share one unit.' },
        { x: 55, y: 62.5, label: 'SERIAL ON THE SEAM', note: 'Small dark type printed along a panel seam reads SOPOFAAC 0307. It is the only text on the body. The agent of a genetics company is labelled like a manufactured part. See SHARED STENCIL below.' },
        { x: 4, y: 68, label: 'RED EYE', note: 'A glassy red dome at the left edge, half out of frame, with a pale highlight. It is the strip\'s only warm accent, and it measures low: the red barely survives against the grey.' },
        { x: 39, y: 83.5, label: 'GREEN CLAW TIPS', note: 'Two tapering limbs end in translucent green tips, lit from inside like resin. The same bottle green returns as the resin worm case in the Collector\'s Edition, shown in the compare below.' },
        { x: 15, y: 95, label: 'VIOLET GROUND', note: 'The background is a soft violet blur of streaks, the only cool colour field in the strip. It sits behind the body like a laboratory backdrop.' }
      ],
      notes: [
        { k: 'LIGHT', v: 'Soft overcast light from above. There are no hard shadows, only a grey falloff along the seams.' },
        { k: 'MATERIAL', v: 'Matte glaze on the shell, glass for the eye, lit resin for the claws: three materials, all clinical.' },
        { k: 'TAB', v: 'The house tab is a black slab with SEKIGUCHI in white heavy capitals, set vertically at the right edge. A small step at its top corner echoes the stepped squares of the logo.' }
      ]
    },
    {
      type: 'brief',
      title: 'SECOND BODIES',
      kicker: 'COMPANY PROFILE',
      lede: 'The vendor of the runner itself.',
      paras: [
        {
          text: 'Bungie\'s runner\'s guide files Sekiguchi as a biotech corporation devoted to "imagination and creation of the future", which partners with runners on bioengineering research. Its upgrades unlock cores specific to each runner and shorten the recharge of prime and tactical abilities. The guide recommends it to players who like buildcrafting and Cradle XP progression. Put plainly, Sekiguchi pays in body performance, and the body is also its product.',
          src: 'BUNGIE / PLAYSTATION.COM: A RUNNER\'S GUIDE TO TAU CETI IV',
          badge: 'OFFICIAL'
        },
        {
          text: 'Every other faction rents the runner. Sekiguchi manufactures it. Bungie\'s copy describes a shell-weaving process in which WEAVEworms grow the bodies, and the Season 2 Cradle screen tells the player to direct energy to their WEAVEworm colonies to tune shell stats. Energy comes from completing contracts or from feeding vault items to the Matter Converter. Work and possessions are converted into worm feed, and worm feed into a better body.',
          src: 'BUNGIE / COLLECTOR\'S EDITION; SEASON 2 PRESS KIT (CRADLE TOOLTIP SCREEN)',
          badge: 'OFFICIAL'
        },
        {
          text: 'The fan timeline gives the product line a history. Between 2805 and 2809 Sekiguchi\'s SILKworm technology became WEAVEworm. The company began with silk and ended with flesh. The same wiki describes the agent Nona as a WEAVEworm queen who tells an allegory called Death and the Strange Woman. The archive has not recovered that text.',
          src: 'MARATHONWIKI / LORE: TIMELINE; LORE: NONA',
          badge: 'COMMUNITY'
        },
        {
          text: 'The press is less neutral than the guide. Gamereactor calls Sekiguchi the most malevolent faction: it tests the limits of human biology and sends runners on retrieval and endurance jobs in hazardous areas that pay well and punish beginners. PCGamesN notes that the company is new to the Marathon universe, that its motives are unknown, and that it was absent from the closed alpha.',
          src: 'GAMEREACTOR / 2026-03-16; PCGAMESN / MARATHON FACTIONS',
          badge: 'REPORTED'
        }
      ]
    },
    {
      type: 'compare',
      title: 'THE WORM, TWO WAYS',
      kicker: 'STOCK AND PRODUCT',
      a: {
        file: 'ui/press-s2-cradle-stat-tracks-tooltip.jpg',
        crop: [68.3, 15.9, 94.5, 35],
        label: 'LIVE STOCK',
        caption: 'CRADLE SCREEN // WEAVEWORMS PHOTO PANEL',
        alt: 'An orange-red duotone photo of fat segmented worms lying in rows on a metal rack, each stamped with a serial, with a pixel wordmark and readouts at the lower right.'
      },
      b: {
        file: 'misc/collectors-edition-hero.jpg',
        crop: [62, 70, 88, 88],
        label: 'BOXED GOOD',
        caption: 'COLLECTOR\'S EDITION // RESIN WORM CASE',
        alt: 'A pale green translucent case holding a cast green worm, printed Bombyx Mori with katakana below and a small Sekiguchi Genetics mark at the top left.'
      },
      note: 'The same animal is shown two ways. In the Cradle panel the worms are livestock: about a dozen fat, ridged bodies laid side by side on rails, tinted ember orange, each stamped along its flank with a code such as 133A01 or 133B04 and a small K glyph. A corner label that appears to read SEKGEN, the house short name, sits at top left, and the lower right carries a pixel wordmark with MAG 10X, LOAD AVG and SEQ readouts. In the Collector\'s Edition the worm is a luxury object: one cast green body in a frosted case, set in an elegant serif as Bombyx Mori, the domestic silkworm, with Nexus and katakana beneath and the Sekiguchi Genetics lockup in the corner. Large outline letters, which appear to spell NEXUS, are embossed into the case floor. One image shows the farm, the other the shop. The SEKGEN reading is graded SPECULATION; the letters are a few pixels tall.'
    },
    {
      type: 'details',
      title: 'THE PRINT IN THE BOX',
      kicker: 'COLLECTOR\'S EDITION // PRINT ON THE STUDIO SWEEP',
      file: 'misc/collectors-edition-hero.jpg',
      items: [
        { crop: [64, 14, 90, 31], ratio: '8/3', caption: 'SG MARK AND DATA COLUMN', note: 'The print is headed by the stepped pixel logo in black, wider here than the 128 px icon, with a small boxed tag to its left. A column of tiny tabular text runs down the right margin like an ingredients panel or a lab sheet. It is the only Sekiguchi document in the box laid out like a spec sheet.' },
        { crop: [64, 23, 90, 43], ratio: '7/3', caption: 'SPLIT FACE', note: 'A vertical seam runs down the middle of a woman\'s face. The left half is skin-toned, with a dark lock of hair. The right half is acid green, with a cobalt hollow where the eye should be. A white mesh cap covers the hair, like the bouffant cap worn in a clean room. The body is shown half finished.' },
        { crop: [64, 40, 90, 71], ratio: '3/2', caption: 'DISSOLVED TORSO', note: 'Below the neck the figure breaks into green and cobalt bands, with a ring at the sternum and dark cables at the shoulders. Red-orange coiled shapes sit along the ribs. They may be worms woven into the body (SPECULATION). The colour is printed in offset layers that slip out of register, so the body reads as printed, not born.' }
      ]
    },
    {
      type: 'style',
      title: 'THE CRADLE FLOOR',
      kicker: 'SEASON 2 HUB // ATTRIBUTION SPECULATIVE',
      image: {
        file: 'environments/the-cradle-environment.jpg',
        alt: 'The Cradle: a teal-lit chamber where a white canopy of woven mesh cubes grows from a trunk of braided cables over a glossy pod on black spheres, with stencilled wall panels and a pale floor.',
        caption: 'THE CRADLE // SEASON 2 LAUNCH PRESS KIT'
      },
      pins: [
        { x: 45, y: 18, label: 'WOVEN CANOPY', note: 'The tree\'s crown is not foliage. It is thousands of open cubes built from white fibre grid, stacked like voxels and lit from within. It is a woven object, the shell-weaving process enlarged to the size of a room.' },
        { x: 47, y: 62, label: 'CABLE TRUNK', note: 'The trunk is a braid of fat grey hoses that knot and split into branches. Lime clamps and small stencilled glyphs mark the joints. Each branch ends in many thin feeder lines that rise into the mesh, like roots fed from above.' },
        { x: 32.5, y: 57, label: 'TREE PLAQUE', note: 'A boxed panel on the cable bundle carries a raised tile with a stylised tree or plume emblem, R1 and A, set in a field of repeating curl marks. Below it, lab copy lists fibre offset, flex, load, thermal cycle and breach threshold. The machine is labelled like a loom.' },
        { x: 41, y: 84, label: '++0 SPHERES, B3.R', note: 'The trunk rises from a glossy dark pod on a platform held by black spheres, each marked ++ over +0. B3.R is stencilled on the plinth beside a run of arrowheads. The pod carries a large white pixel glyph.' },
        { x: 89, y: 68, label: 'SG+ MODULE PANEL', note: 'The right wall is tiled in teal squares stencilled with a pixel script, a four-petal mark and a source ID and group code. One line reads MODULE eE-03 and SG+883726-OS. The SG prefix matches Sekiguchi Genetics\' initials. This is the strongest clue in the room, and it is still only a clue.' },
        { x: 88.7, y: 90, label: 'WOVEN POLYMER', note: 'The pale base rail carries a cross-shaped knot emblem and the stencil B3.R 0004.b.R WOVEN POLYMER, with string ID, exchange interval and link ratio. The vocabulary is textile: strings, links, weave.' }
      ],
      notes: [
        { k: 'ATTRIBUTION', v: 'Bungie does not say who owns the Cradle. The weave vocabulary, the WEAVEworm screen text and the SG+ code point to Sekiguchi. Graded SPECULATION.' },
        { k: 'LIGHT', v: 'Mint-white light comes down from the canopy, with a teal glow behind the right wall. The hoses and pod are dark gloss. The light falls from the crown onto the floor below.' },
        { k: 'TYPE', v: 'Two systems are mixed: clean sans-serif lab labels, and a chunky pixel script that the archive cannot read as any known alphabet.' }
      ]
    },
    {
      type: 'palette',
      title: 'GLAZE, EMBER, MINT',
      kicker: 'MEASURED',
      groups: [
        { label: 'NONA GLAZE', file: 'factions/ref-wiki-agent-sekiguchi.png', hexes: ['#C5C3C6', '#A5A4A8', '#827F82', '#7B323A', '#1E6D50', '#2D2A52'], note: 'Measured on sub-boxes: the dome, the upper field, the seam band, the red eye, a claw tip and the violet ground. Three neutral greys do almost all the work. The accents measure under 2% of the strip.' },
        { label: 'WEAVEWORM STOCK', file: 'ui/press-s2-cradle-stat-tracks-tooltip.jpg', hexes: ['#D84324', '#A23E2E', '#913D2F', '#783B31', '#573430', '#312C2F'], note: 'Measured inside the worm photo, from the hottest segment to the rack shadow. One hue, from ember to soot. The living product is shown in the colour of heat, not of skin.' },
        { label: 'CRADLE AIR', file: 'environments/the-cradle-environment.jpg', hexes: ['#C7DCD4', '#8CB8AF', '#5C8D88', '#426A67', '#305251', '#234040'], note: 'Manifest palette. Bone-mint at the canopy, sinking through teal to a deep pond green. Where the agent is pearl grey, the facility is the same white tinted green.' }
      ]
    },
    {
      type: 'spec',
      title: 'WEAVE REGISTER',
      kicker: 'PRODUCT SHEET',
      rows: [
        { k: 'PRODUCT HISTORY', v: '2805 to 2809: SILKworm technology becomes WEAVEworm', badge: 'COMMUNITY' },
        { k: 'CATALOGUE', v: 'Dexterity WEAVEworm and Endurance WEAVEworm items', badge: 'COMMUNITY' },
        { k: 'CRADLE', v: 'Direct energy to WEAVEworm colonies to customise shell stats; energy from contracts or the Matter Converter', badge: 'OFFICIAL' },
        { k: 'CONTRACTS', v: 'Retrieval and endurance tasks in hazardous areas (Gamereactor)', badge: 'REPORTED' },
        { k: 'AGENT', v: 'NONA, a WEAVEworm queen; shown as a white, winged, red-eyed, many-armed insect', badge: 'COMMUNITY' },
        { k: 'VOICE', v: 'Tracy Wiles (PCGamesN voice cast)', badge: 'REPORTED' },
        { k: 'HOUSE JOKE', v: 'A Bungie launch post jokes about something sending you running back to Nona', badge: 'OFFICIAL' },
        { k: 'UNSEEN', v: 'A Weaverunner shell (Thief Weaverunner) is named in Update 1.1.0.x patch notes; no image on file', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'notes',
      title: 'SHARED STENCIL',
      kicker: 'EXAMINER\'S FINDINGS',
      items: [
        { kicker: 'FOUND CLUE', title: 'One serial, two bodies', body: 'The Nona strip prints SOPOFAAC 0307 along a seam. The project\'s transcription of the Rook press still records SDPOFAAC 0307 in the torso stencil block, beside READ NOTICE BEFORE USE. The two strings differ by one letter, which could be a misreading of a few pixels. Both are 0307. That is the observation.', src: 'BUNGIE / FACTION ART; RUNNER BLOG PRESS KIT (PROJECT RESEARCH 09)', badge: 'OFFICIAL' },
        { kicker: 'INFERENCE', title: 'A common maker\'s stencil set', body: 'If the strings are the same, the agent of the body maker and the no-loadout Rook frame carry one manufacturer\'s part code. That fits the wiki\'s claim that Sekiguchi makes every shell. It may also be a stencil sheet reused by Bungie\'s artists. The archive cannot tell the two apart.', src: 'FANDOM WIKI / RUNNERS', badge: 'SPECULATION' },
        { kicker: 'TERMS', title: 'What Nona asks', body: 'Retrieval and endurance work in hazards: go where the body suffers, bring things back, survive long enough. The pay is a better body: cores, shorter cooldowns, less downtime from bleed. The company tests its product in the field, and the runner pays for the test.', src: 'GAMEREACTOR / 2026-03-16; BUNGIE / RUNNER\'S GUIDE', badge: 'REPORTED' },
        { kicker: 'HOUSE MARK', title: 'The logo is the glitch', body: 'The house mark is built from stepped squares. The same unit shows up as grey fault blocks on Nona\'s shell, as the black mark heading the Collector\'s Edition print, and as the pixel glyphs on the Cradle pod and walls. The company signs its work with the same square it uses to render it.', src: 'BUNGIE / FACTION ICON; CE HERO; CRADLE ENVIRONMENT', badge: 'SPECULATION' }
      ]
    },
    {
      type: 'related',
      title: 'LINKED FILES',
      items: [
        { href: '/codex/#nona', label: 'NONA', kicker: 'CODEX', note: 'The agent, and the queen of the worms.' },
        { href: '/codex/#weaveworms', label: 'WEAVEWORMS', kicker: 'CODEX', note: 'The stock on the rack.' },
        { href: '/codex/#cradle', label: 'THE CRADLE', kicker: 'CODEX', note: 'Where the colonies are fed.' },
        { href: '/shells/rook.html', label: 'ROOK', kicker: 'SHELL', note: 'The frame that carries the 0307 stencil.' },
        { href: '/shells/thief.html', label: 'THIEF', kicker: 'SHELL', note: 'The Collector\'s Edition body, sold beside the worm.' }
      ]
    }
  ]
};
