// Outpost dossier: the beachhead, read through its survey documents.
// Images checked by eye; pins and crops verified with tools/pin-preview.py.
// Palette hexes from tools/measure/dominant.py (sub-boxes noted per group).

export default {
  lede: {
    kicker: 'SURVEY FILE TC4-ZN-03',
    text: 'Outpost is where landings became a colony, and it is now a UESC forward base. The archive holds no confirmed in-game capture of it, so this file reads the zone through its survey documents: map, lander render, prefab kit, aerial.',
    src: 'BUNGIE / TAUCETI.WORLD EXPLORER: OUTPOST',
    badge: 'OFFICIAL'
  },

  sections: [
    {
      type: 'spec',
      title: 'SURVEY SHEET',
      kicker: 'GRID TC4-03 // STATUS: HELD',
      rows: [
        { k: 'FUNCTION', v: 'Staging and logistics for planetary expeditions, in four steps: launch, intake, processing, housing.', badge: 'OFFICIAL' },
        { k: 'PRESENT USE', v: '"The UESC\'s forward base, with patrols, locked rooms, and high-value loot." (PlayStation Blog)', badge: 'OFFICIAL' },
        { k: 'OPENED', v: '2026-03-06, the day after launch, as the third surface zone.', badge: 'OFFICIAL' },
        { k: 'ACCESS', v: 'Runner Level 12, earned through runs, faction contracts, objectives and extractions (Gfinity, 2026-03-06).', badge: 'REPORTED' },
        { k: 'SCALE', v: 'Smaller than the starting zones and quicker to escalate (Gfinity, 2026-03-06).', badge: 'REPORTED' },
        { k: 'HAZARD', v: 'Heat cascade, logged alongside a "Pinwheel heist" (PC Gamer, Cryo Archive feature).', badge: 'REPORTED' },
        { k: 'COLONY', v: 'Part of New Cascadia. One of several facilities that handled expedition intake (MarathonWiki, Lore:Outpost).', badge: 'COMMUNITY' },
        { k: 'POINTS OF INTEREST', v: 'Departure board, vending machines, a Pinwheel whiteboard, a green screen, graffiti stickers. None has a page of its own yet (MarathonWiki).', badge: 'COMMUNITY' },
      ]
    },

    {
      type: 'brief',
      title: 'EVERYTHING STARTED HERE',
      kicker: 'SITE HISTORY',
      lede: 'First ground. Now a UESC base.',
      paras: [
        {
          text: 'The official explorer reads the site as a supply chain rather than a town. Its four functions, launch, intake, processing and housing, follow the order of a colonist\'s first days: come down, be logged, be sorted, be given a bunk. Outpost is the first link. The explorer gives no dates and no headcount, only the job, and the plan on its map is drawn to match that job.',
          src: 'BUNGIE / TAUCETI.WORLD EXPLORER: OUTPOST',
          badge: 'OFFICIAL'
        },
        {
          text: 'The fan record fills in the plan. It places Outpost inside New Cascadia, names the central structure the Pinwheel, and holds isometric views of the Pinwheel, Processing, Orientation and the Dormitories, plus exterior and interior photos of the Drone Wing. Orientation displays a large scale model of an outpost station, an induction exhibit for new arrivals. The gallery also shows a NuCaloric agricultural building on site, with no caption. The wiki adds that Outpost concept art serves as the wallpaper for the Seasoned Veteran achievement.',
          src: 'MARATHONWIKI / LORE:OUTPOST',
          badge: 'COMMUNITY'
        },
        {
          text: 'In 2893 the gate faces the other way. The site built to let colonists in is now held to keep runners out, as the UESC’s forward base. Press coverage at launch describes heavy UESC resistance and firefights that escalate fast in a footprint smaller than the starting zones. The colony’s intake line has become the garrison’s defence in depth, and the room at its centre is the prize (field conditions, below).',
          src: 'GFINITY / 2026-03-06',
          badge: 'REPORTED'
        },
        {
          text: 'One record dates the damage. A colony-era mural of Outpost shows the Destroyed Wing with the same damage it carries in 2893. The wing was already broken while the colony still stood, before the runners and before the UESC returned. The wiki does not say what broke it, and this file assigns no cause.',
          src: 'MARATHONWIKI / LORE:OUTPOST',
          badge: 'COMMUNITY'
        }
      ]
    },

    {
      type: 'style',
      title: 'THE SURVEYOR\'S MAP',
      kicker: 'OFFICIAL EXPLORER // SCREENSHOT',
      image: {
        file: 'environments/ref-tauceti-world-explorer-outpost.jpg',
        alt: 'The official tauceti.world explorer map of Outpost: a violet wireframe footprint on black, with acid-lime label chips, a compass tape and side panels for Perimeter and Dire Marsh.',
        caption: 'TAUCETI.WORLD EXPLORER // OFFICIAL // SCREENSHOT'
      },
      pins: [
        { x: 27, y: 27, label: 'NORTH-WEST ARM', note: 'Long parallel rectangles on a slight diagonal: the largest open grid on the map, consistent with apron and hangar plots. Flight Control lies directly south, so the two read as one flight-operations quarter.' },
        { x: 42, y: 39, label: 'NORTH-EAST CELLS', note: 'A field of small square cells with black voids between them, the most open texture in the footprint. A lime POI triangle sits just below the label.' },
        { x: 34, y: 53, label: 'THE HUB', note: 'The wireframe is densest here, almost solid violet where floor outlines stack on each other. Every arm of the star-shaped footprint meets at this point, which fits the keycard-gated centre in the press reports.' },
        { x: 55, y: 47, label: 'EAST BLOCK', note: 'A separate rectangular block on the east arm, turned at an angle to the hub, with contour rings on its outer side. Housing sits at the edge of the plan, against open terrain.' },
        { x: 19, y: 78, label: 'SOUTH-WEST PIER', note: 'The south-west arm narrows to a diagonal pier that runs past the contour edge. A lime POI triangle marks its tip: the far end of intake and processing.' },
        { x: 55, y: 93, label: 'TERRAIN LINES', note: 'Loose curves with no grid are ground, not buildings. A bundle of them runs south from the hub\'s southern spur like a cut or a channel. The map does not label it.' }
      ],
      notes: [
        { k: 'SOURCE', v: 'tauceti.world explorer, official' },
        { k: 'MEDIUM', v: 'Violet wireframe on black, lime chips, monospaced caps' },
        { k: 'FORM', v: 'Radial footprint around the Pinwheel' },
        { k: 'BEARING', v: 'Compass tape centred on N, so north is up' },
        { k: 'LAYERS', v: 'POI and sub-region toggled on, hotzones off in this capture' },
        { k: 'ADJACENT FILES', v: 'Side panels jump to Perimeter and Dire Marsh' },
        { k: 'BUILT BY', v: 'Kurppa Hosk, as a "world document" of incomplete field surveys (REPORTED, Abduzeedo)' }
      ]
    },

    {
      type: 'details',
      title: 'THE LANDER',
      kicker: 'STEPHEN FALK // ART BLAST // PLATE ZOOM',
      file: 'environments/ref-artblast-falk-outpost-pinwheel.jpg',
      items: [
        { crop: [15, 60, 42, 82], ratio: '3/1', caption: 'UESC WORDMARK // ART BLAST', note: 'A wide white sans wordmark printed straight onto the cobalt panel, with no frame or keyline. Panel seams run through the hull around it. Small black-and-white tick blocks sit at its left, like inspection tags.' },
        { crop: [70, 60, 96, 82], ratio: '3/1', caption: 'NOMAD LANDING UNIT // MICRO-TYPE', note: 'Two lines of micro-type read NOMAD LANDING UNIT and ANVIL CLASS above a large white glyph built from bars, with U73 beneath it. Visible in the concept art only. Not confirmed as lore names (research 06 §9.11).' },
        { crop: [36, 0, 62, 50], ratio: '5/4', caption: 'MAST TOPS // U73', note: 'Three masts. The outer pair carry the same U73 stencil, cross glyphs and checker block at the same heights, mirrored like survey targets. Hair-thin guy wires run from them down to the hull.' },
        { crop: [62, 56, 100, 94], ratio: '12/5', caption: 'CHARTREUSE HOSES // STUDIO GROUND', note: 'Hoses leave the top deck, drape over the hull edge and pool on the white floor in loose loops. They are the only soft form on a hard-edged model, and with the yellow deck plates the only warm colour.' }
      ]
    },

    {
      type: 'compare',
      title: 'COLONY KIT / UESC KIT',
      kicker: 'TWO BUILDING LANGUAGES',
      a: {
        file: 'environments/ref-artblast-maton-colony-architecture.jpg',
        crop: [0, 0, 100, 94],
        label: 'COLONY PREFAB // STUDIO RENDER',
        caption: 'JEROEN MATON // ART BLAST // NOT ZONE-TAGGED',
        alt: 'White, black and chartreuse prefab modules with giant stencil letters A and G, hazard stripes and SEAL tape, on a grey studio floor with crosshair marks.'
      },
      b: {
        file: 'environments/uesc-colony-night-landscape.jpg',
        label: 'UESC HULL // SITE ART // LOCATION UNCONFIRMED',
        caption: 'MARATHONTHEGAME.COM // NIGHT',
        alt: 'A long cobalt hull with a white UESC wordmark under a violet moon and a satellite, beside yellow-lit masts, an 02 block and a red module.'
      },
      note: 'Two kits, one planet. The colony kit is a set of labelled products. White and chartreuse boxes carry giant stencil A and G in registration frames, SEAL-SEAL edge tape, diagonal hazard stripes and a black column printed with a high-pressure-air warning. The grey floor is marked with crosshairs. The UESC kit is one cobalt hull with a white wordmark and yellow-lit masts, built for scale. The hull resembles the Pinwheel lander render. That this site is Outpost is SPECULATION, and the Maton kit is not tagged to any zone.'
    },

    {
      type: 'palette',
      title: 'SURVEY INKS',
      kicker: 'DOMINANT.PY // MAP, KIT, HULL',
      groups: [
        { label: 'EXPLORER UI // OFFICIAL', file: 'environments/ref-tauceti-world-explorer-outpost.jpg', hexes: ['#060209', '#000000', '#3B069C', '#5102D7', '#1D074F', '#C0FD03'], note: 'Field, empty grid, wireframe, dense hub (x 25–45, y 50–65), thumbnail panel, lime label chip. One hue does all the drawing; lime is reserved for text.' },
        { label: 'COLONY PREFAB // STUDIO', file: 'environments/ref-artblast-maton-colony-architecture.jpg', hexes: ['#DCDDDA', '#BDC651', '#3E423B', '#3E4945', '#80857C', '#E1415B'], note: 'White module band, chartreuse A block, black warning column, glazing strip, studio floor, the coral-red seal stripe beside the A. Measured within y 0–94.' },
        { label: 'UESC HULL // NIGHT', file: 'environments/uesc-colony-night-landscape.jpg', hexes: ['#24305E', '#101C34', '#363566', '#6E6735', '#7C241F', '#205F4F'], note: 'Hull cobalt and hull shadow (x 10–80, y 60–100), violet sky, yellow-lit mast, red module, teal window. The page already shows the night-teal aerial sample.' }
      ]
    },

    {
      type: 'details',
      title: 'THE APRON',
      kicker: 'JOSH MARKHAM // ART BLAST // HERO ZOOM',
      file: 'environments/ref-artblast-markham-outpost.jpg',
      items: [
        { crop: [0, 14, 34, 56], ratio: '3/2', caption: 'UESC BEAM // MATTE COBALT', note: 'The wordmark runs diagonally down the beam in pale blue-grey, lower in contrast than on the studio render. The lime hoses that loop off it glow where they hang free, the brightest pixels in the crop.' },
        { crop: [30, 22, 58, 48], ratio: '2/1', caption: 'CYAN MODULES // EMISSIVE', note: 'Low modules with cyan-lit faces and translucent cyan roof panels. A glyph in a rounded frame glows on each end wall. Here the cyan is a light source, not a paint colour.' },
        { crop: [66, 30, 92, 58], ratio: '5/3', caption: 'CHECKER FLOOR // WARM ACCENT', note: 'Coral and cyan tiles, glossy enough to carry smeared reflections. The coral is the only warm area in the aerial. A row of lime pill lamps lines the deck to its left.' },
        { crop: [26, 48, 54, 82], ratio: '3/2', caption: 'APRON // PARKED MACHINES', note: 'A pale concrete deck with soot and wet stains, crossed by painted guide lines. Red machines stand in a row along its left edge among white crates, and a grey truck sits mid-deck. The image does not say what the machines are.' }
      ]
    },

    {
      type: 'notes',
      title: 'UNDER UESC HOLD',
      kicker: 'FIELD CONDITIONS',
      items: [
        { kicker: 'SECURITY', title: 'LOCKED CENTRE', body: 'Valuables are concentrated, not scattered. The central treasure room needs several keycards, so crews either collect a full set or wait to take one from a crew that has. Each run ends up drawn to the same few rooms at the middle of the footprint.', src: 'GFINITY / 2026-03-06', badge: 'REPORTED' },
        { kicker: 'LIGHT', title: 'PRACTICALS ONLY', body: 'Observed in the concept art: no sun disc or sky gradient appears in any Outpost image here. In the aerial, the light comes from cyan emissives and glowing lime hoses under a teal fog. The site art behind compare b is a moon key with red UESC practicals (research 09 §3a).', src: 'BUNGIE / ART BLAST (OBSERVED)', badge: 'OFFICIAL' },
        { kicker: 'ARCHIVE', title: 'FILED UNDER THE WRONG ZONE', body: 'The library holds a HUD frame whose filename says Outpost. Its compass reads North Relay, a Perimeter region, so it is excluded here. Rooftop and corridor frames marked 4BB AA2 have no stated location and are not assigned to this zone either.', src: 'ARCHIVE AUDIT / RESEARCH 09 §2B', badge: 'SPECULATION' },
        { kicker: 'LIMIT', title: 'THE RECORD GAP', body: 'No in-game still and no 4K image of Outpost exist in this archive: only 1920 px concept art and the explorer map. Every visual claim in this file is about intent, what the artists proposed, until a capture confirms it.', src: 'ARCHIVE AUDIT / RESEARCH 09 §7', badge: 'SPECULATION' }
      ]
    },

    {
      type: 'gallery',
      title: 'UESC PATROL',
      kicker: 'GARRISON TYPES',
      layout: 'pair',
      plates: [
        { file: 'runners/ref-wiki-enemy-uesc-assault-trooper.png', caption: 'UESC ASSAULT TROOPER // IN-GAME ART // ZONE NOT STATED', alt: 'A UESC Assault Trooper in cobalt block armour, with a stacked white UE/SC wordmark on its chest and a ladder visor.' },
        { file: 'runners/ref-wiki-enemy-uesc-assault-cmdr.png', caption: 'UESC ASSAULT CMDR // IN-GAME ART // ZONE NOT STATED', alt: 'A UESC Assault CMDR in lavender block armour, with a UESC wordmark, large bar glyphs and yellow-black chevron fins.' }
      ],
      note: 'These are the unit types the UESC fields across Tau Ceti IV. The source does not tie either one to Outpost. Both use the lander\'s graphic system: block letters, bar glyphs and checker cubes on cobalt or lavender plates, with the same yellow-black chevrons found in the colony kit\'s hazard stripes. The trooper\'s back pack carries the codes AA2 and 4BB, the same marks as the unlocated rooftop frames. That is an observation, not a location. Credit: Bungie in-game art, rehosted by the Fandom wiki.'
    },

    {
      type: 'related',
      title: 'LINKED RECORDS',
      items: [
        { href: '/factions/uesc.html', label: 'UESC', kicker: 'FACTION', note: 'The garrison and its history' },
        { href: '/zones/cryo-archive.html', label: 'CRYO ARCHIVE', kicker: 'ZONE', note: 'The other UESC-held site' },
        { href: '/codex/#pinwheel', label: 'PINWHEEL', kicker: 'CODEX', note: 'The central structure' },
        { href: '/codex/#outpost', label: 'OUTPOST', kicker: 'CODEX', note: 'Zone record' },
        { href: '/codex/#new-cascadia', label: 'NEW CASCADIA', kicker: 'CODEX', note: 'The colony Outpost served' }
      ]
    }
  ]
};
