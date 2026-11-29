// Dire Marsh dossier: NuCaloric's farm read as a crime scene.
// Brand system first (plan, then buildings), then interiors as evidence, then the night.
export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'A corporate farm built from one company\'s product line, abandoned under quarantine. Its modules, crates and locker rooms still carry the NuCaloric brand; the Anomaly and the dark now hold them.',
    src: 'BUNGIE / TAUCETI.WORLD EXPLORER // ARTSTATION ART BLAST',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'FARM SECTOR, QUARANTINED',
      kicker: 'SURVEY 02 // ESTATE OF RECORD',
      lede: 'A company farm. Then a quarantine.',
      paras: [
        {
          text: 'NuCaloric is the agri-pharma corporation in the Tau Ceti expedition, and a legal stakeholder in it. The Dire Marsh is its estate. Every built thing surveyed here, from the pods on stilts to the wheeled cargo rovers, wears the company glyph or its full lockup. No other zone on file is so plainly one firm\'s property. Bungie\'s pitch adds the damage: colony ruins scarred by the anomaly, more dangerous than the outskirts and better paid. Read the architecture as a ledger of what NuCaloric owned, then the damage as what happened to it.',
          src: 'PLAYSTATION / RUNNERS GUIDE // PLAYSTATION BLOG',
          badge: 'OFFICIAL'
        },
        {
          text: 'Fan transcriptions of the codex give the chronology. Dr. Clarissa Song was among the first colonists to set foot in the marsh, in 2779, and the codex entry "Selection Pressure [4/4]" carries her fieldwork request. Complex served as the agricultural operations hub, exporting food-science products to the colony. Bio-Research studied native plants for pharmaceutical use. The Greenhouse held aquaculture structures and a tick-harvesting operation.',
          src: 'MARATHONWIKI / LORE:DIRE_MARSH, LORE:COMPLEX, LORE:BIO-RESEARCH, LORE:TAU_CETI_IV',
          badge: 'COMMUNITY'
        },
        {
          text: 'In 2812 a novel contagion appeared in the colony\'s bio-research and food facilities, the algae ponds grown for protein above all, and spread from there into colonists. The Anomaly may have first appeared in 2827; its ground fissures in the marsh widened by the day, and 2893 readings show two emergence sites, both expanding. The fan record does not tie NuCaloric to the outbreak directly. This file does not either.',
          src: 'MARATHONWIKI / LORE:TAU_CETI_IV, LORE:ANOMALY',
          badge: 'COMMUNITY'
        },
        {
          text: 'Beyond the regions already logged on this page, the fan record maps a few fixed landmarks a surveyor can walk to: a yellow retaining wall west of the Greenhouse, boundary markers north of Bio-Research, a security walkway east of Complex, and spray-painted graffiti on the Maintenance roof. It also lists an Intersection sub-region, so far with no description and no capture in this library.',
          src: 'MARATHONWIKI / LORE:DIRE_MARSH',
          badge: 'COMMUNITY'
        }
      ]
    },

    {
      type: 'details',
      title: 'THE SURVEY POSTER',
      kicker: 'TOP-DOWN CONCEPT // PATRICK BLOOM',
      file: 'environments/ref-artblast-bloom-marsh-concept.jpg',
      items: [
        { crop: [22, 24, 48, 59], ratio: '4/3', caption: 'BLOCK A', note: 'A serif-free "A" in a white registration frame, beside lime slabs and a patchwork of cyan, red and yellow squares, two of them lettered R.' },
        { crop: [72, 40, 98, 75], ratio: '4/3', caption: 'BLOCK B AND APRON', note: '"B" sits in the same frame, with a flat acid-yellow apron below and two black square units parked on it. Red-white hazard hatching runs up the left edge.' },
        { crop: [61, 0, 87, 35], ratio: '4/3', caption: 'PRESSURE TANKS', note: 'Twin red-orange rounded tanks, each with a pink tab, on a grey gantry. Below them, a grid of black modules framed in red.' },
        { crop: [50, 57, 78, 94], ratio: '4/3', caption: 'POD FIELD', note: 'White pods float loose on deep-blue water, each stamped with glyphs, around a third red-orange tank and a lime-edged catwalk.' }
      ]
    },

    {
      type: 'style',
      title: 'COMPANY ARCHITECTURE',
      kicker: 'BLOCK CPLX-3 // ART BLAST // EVE ASTRA',
      image: {
        file: 'environments/ref-artblast-astra-marsh-complex.jpg',
        crop: [0, 0, 100, 94],
        alt: 'A black rounded pod with a white nu panel and an acid-yellow module raised on a concrete pier, white modules with a giant black nu behind, white crates stencilled 354, 809 and 465, and a small wheeled rover, all in olive haze.',
        caption: 'NUCAL COMPLEX // ART BLAST // CONCEPT, NOT A CAPTURE'
      },
      pins: [
        { x: 18, y: 38.9, label: 'POD PANEL', note: 'Black rounded-cube pod. A white panel carries a heavy "C" bracket, the lime "nu" glyph and the words NuCaloric Agriculture, with a small serial below. Corner "+" marks frame the face like registration ticks.' },
        { x: 44, y: 46.5, label: 'UNDERLIGHTS', note: 'The acid-yellow module rides on a concrete pier like a bus on a plinth. A row of small orange lights runs along its underside, the only warm practical lights in the frame.' },
        { x: 71.4, y: 60, label: 'CPLX-3', note: 'A yellow banner deep in the shade reads CPLX-3. It is the only block designation in the frame, and the shortest form of the Complex name.' },
        { x: 10.7, y: 82.2, label: '354', note: 'White crate with a three-digit stencil, red corner caps, dashed edge tape and a double chevron. 809 and 465 repeat the same kit to the right, and a second 809 sits below.' },
        { x: 44.3, y: 72.4, label: 'X PLACARD', note: 'A yellow square placard on the pier carries a black X-shaped glyph made of four arrowheads. Its colour links it to the module above.' },
        { x: 80, y: 86, label: 'ROVER 03', note: 'A small white wheeled rover stencilled 03, with the nu glyph and NuCaloric Agriculture repeated on its flank, and yellow-black chevron tape on the bumper.' }
      ],
      notes: [
        { k: 'BRAND', v: 'The nu glyph and the NuCaloric Agriculture lockup on the pod and the rover; a giant black nu on the white module behind.' },
        { k: 'MARKS', v: 'Three-digit crate stencils, corner "+" ticks, chevron arrows, a cobalt-tabbed wireframe sign rig on the roof, CPLX-3.' },
        { k: 'COLOUR', v: 'Flat product colour (black, acid yellow, white, cobalt) cut into a low-saturation olive field. A lime tarp on the right ledge repeats the yellow.' },
        { k: 'LIGHT', v: 'Hard sun through haze from the upper left: soft shadows, a milky veil on the trees, edges lost in the distance.' }
      ]
    },

    {
      type: 'gallery',
      title: 'INTERIORS BY HUD LABEL',
      kicker: 'IN-GAME CAPTURES // LOCATION FROM HUD',
      layout: 'pair',
      plates: [
        { file: 'color-refs/steam_ss03.jpg', caption: 'BIO-RESEARCH // IN-GAME // STEAM STORE MEDIA', alt: 'A green-flooded corridor of pipes and stacked crates with a firefight; the compass reads BIO-RESEARCH.' },
        { file: 'color-refs/steam_ss02.jpg', caption: 'MAINTENANCE // IN-GAME // STEAM STORE MEDIA', alt: 'A red-flooded hall with crates stencilled 424 and 535, a floor arrow, and a firefight; the compass reads MAINTENANCE.' }
      ],
      note: 'Both names are in the fan region list; the compass labels under the heading tape confirm them as in-game sectors. Each room follows the monochrome-flood rule, one hue holding most of the saturated pixels: green in Bio-Research, red in Maintenance. The crate stencils survive the flood. In Maintenance, 424 and 535 repeat the three-digit system of the crates outside, and ATTACH tape runs along the Bio-Research ceiling.'
    },

    {
      type: 'compare',
      title: 'SUITS ON THE RACK',
      kicker: 'LOCKER ROOM // STUDY TO SHIPPED FRAME',
      a: {
        file: 'environments/ref-artblast-mayle-perimeter-lighting.jpg',
        crop: [0, 0, 100, 94],
        label: 'LIGHTING STUDY // ART BLAST',
        caption: 'The filename says perimeter, but the suit rack matches the press still',
        alt: 'A violet locker room: white wall cabinets on the left, a pink tube light, and yellow NU hazmat suits on red hooks on the right.'
      },
      b: {
        file: 'environments/dec2025-press-12.jpg',
        label: 'PRESS STILL // DEC 2025',
        caption: 'Magenta flood, five misspelled lines behind the suits',
        alt: 'A magenta room with yellow hazmat suits on red hooks, a runner crouched by a bench, and pink script repeating a misspelled THANK GOD IT\'S YOU.'
      },
      note: 'The same kit in both frames: yellow NU hazmat suits stencilled 800 and 9/1a, hung on red hooks under ATTACH tape. The violet study becomes magenta in the shipped room, and neon-pink script on the wall misspells THANK GOD IT\'S YOU five ways (THANKODDITSYOU among them), partly hidden by the runner. PC Gamer places the graffiti in Bio-Research and reads it as the BOBs\' greeting from the 1994 game. Badge: REPORTED.'
    },

    {
      type: 'notes',
      title: 'NIGHT RULES',
      kicker: 'SEASON 2 // 2026-06-02',
      items: [
        { kicker: 'SENSES', title: 'PLAYED BLIND', body: 'Season 2 adds the marsh at night. Bungie frames it as losing a sense: long sightlines go, the Anomaly closes routes outright, and the zone plays as survival horror rather than an open firefight.', src: 'BUNGIE / WELCOME TO SEASON 2', badge: 'OFFICIAL' },
        { kicker: 'POWER', title: 'LIGHTS DIMMED', body: 'Facility lighting is turned down. Underground tunnels go fully black and the surface has darker stretches. The UESC guard is heavier, and it now holds a top floor of Complex that runners could not reach by day.', src: 'XBOX WIRE / 2026-06-02', badge: 'OFFICIAL' },
        { kicker: 'KIT', title: 'LIGHT AS EQUIPMENT', body: 'Flashlights, signal flares, Vector Grenades, rounds that light an area and reveal nearby enemies, and Darksight scopes. A flashlight also draws attention, so the advice is to use it sparingly and light chokepoints instead.', src: 'XBOX WIRE / 2026-06-02', badge: 'OFFICIAL' },
        { kicker: 'EVIDENCE', title: 'THE FELINI HOLE', body: 'The Anomaly record logs a Felini, a biosynthetic pet prototype, digging into the mud outside Bio-Research. It burned out about 13 m down, drawing more power than its system should have been able to supply.', src: 'MARATHONWIKI / LORE:ANOMALY', badge: 'COMMUNITY' },
        { kicker: 'GAPS', title: 'NOT IN THE FILE', body: 'Fan records say Upper Complex opens with UESC Certs. No source on file says what Upper Complex holds or what the night stalkers are, and the library holds no image of the Algae Ponds or Quarantine.', src: 'FAN WIKI RECORD / VIA SITE RESEARCH 06 §4', badge: 'COMMUNITY' }
      ]
    },

    {
      type: 'compare',
      title: 'AI UPLINK, DAY AND NIGHT',
      kicker: 'BUILT PLACE // TWO LIGHT STATES',
      a: {
        file: 'environments/dec2025-press-10.jpg',
        crop: [31, 15, 100, 85],
        label: 'DAY // PRESS STILL',
        caption: 'Lime-capped slabs and a ring arch behind wading runners',
        alt: 'Three grey slab monoliths with lime caps and a thin ring arch in green haze, runners wading through a marsh pool under tall trees.'
      },
      b: {
        file: 'color-refs/steam_ss01.jpg',
        label: 'NIGHT // IN-GAME',
        caption: 'Compass reads AI UPLINK; a flashlight cone on ferns',
        alt: 'A near-black forest at night; a flashlight cone turns ferns yellow beside a teammate; the compass reads AI UPLINK.'
      },
      note: 'The uplink concept is already a plate on this page; these two frames show the built place. By day the slabs stand grey and lime-capped in contre-jour haze, with a ring arch between them. At night, under the AI UPLINK compass label, nothing of the slabs shows: the only colour is a yellow flashlight cone on ferns, and the rest falls to near-black blue. The two frames do not claim the same spot, and the store listing does not date the night capture.'
    },

    {
      type: 'gallery',
      title: 'AFTER DARK',
      kicker: 'SEASON 2 // NIGHT MARSH',
      layout: 'pair',
      plates: [
        { file: 'environments/s2-nightfall-02.jpg', caption: 'ANOMALY STORM // SEASON 2 PRESS', alt: 'An iridescent green-violet curtain rising from rubble at the left, a red storm overhead, and a white lightning stem landing on a railed structure.' },
        { file: 'environments/ref-bnet-s2-nightmarsh-003.jpg', caption: 'UESC CUBE // NIGHT MARSH', alt: 'A runner silhouetted beside a navy container lettered UE / SC in huge red block type, cyan lightning and rain.' }
      ],
      note: 'The storm frame splits in two: an iridescent curtain in green, yellow and violet on the left, with rubble lifting off it, and a red cloud with a white lightning stem dropping onto a railed structure. The UESC frame is the wordmark at its largest in the library: red UE / SC block letters filling the face of a navy container, orange machinery on its roof, cyan lightning behind a lone silhouetted runner. Bungie calls the Anomaly mysterious and changing; this file does not name what it is.'
    },

    {
      type: 'palette',
      title: 'PRODUCT, FLOOD, STORM',
      kicker: 'DOMINANT.PY // DAY TO NIGHT',
      groups: [
        { label: 'NUCAL COMPLEX // DAY', file: 'environments/ref-artblast-astra-marsh-complex.jpg', hexes: ['#98A39B', '#6E7776', '#6F7838', '#C1BA51', '#DCD963', '#5B63AD', '#463C1D'], note: 'Haze sky, field median, the yellow module in shade and in sun, the cobalt roof tabs, the grass. Product colour sits inside a grey-olive field.' },
        { label: 'BIO-RESEARCH FLOOD', file: 'color-refs/steam_ss03.jpg', hexes: ['#052305', '#01380C', '#02701D', '#038020', '#3D8C2A', '#4F7C01', '#749719'], note: 'Sampled between the HUD bars. One green hue takes the room: shadow, field and lit wall are steps of the same colour.' },
        { label: 'ANOMALY STORM // NIGHT', file: 'environments/s2-nightfall-02.jpg', hexes: ['#070E0F', '#16202D', '#1F3D64', '#6D3859', '#A2415C', '#C64E70', '#8B834A'], note: 'Black canopy, navy sky, the red storm in three steps, and the yellow-olive of the curtain\'s iridescence.' }
      ]
    },

    {
      type: 'related',
      title: 'CROSS-REFERENCE',
      items: [
        { href: '/factions/nucaloric.html', label: 'NUCALORIC', kicker: 'FACTION', note: 'The company that owns the estate.' },
        { href: '/codex/#anomaly', label: 'THE ANOMALY', kicker: 'CODEX' },
        { href: '/codex/#contagion', label: 'CONTAGION', kicker: 'CODEX', note: '2812, the algae ponds.' },
        { href: '/codex/#bobs', label: 'BOBS', kicker: 'CODEX', note: 'The greeting on the locker wall.' },
        { href: '/codex/#upper-complex', label: 'UPPER COMPLEX', kicker: 'CODEX' },
        { href: '/shells/sentinel.html', label: 'SENTINEL', kicker: 'SHELL', note: 'Arrived with Season 2 and the night marsh.' }
      ]
    }
  ]
};
