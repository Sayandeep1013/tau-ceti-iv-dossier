// UESC dossier: the hostile-force file. The occupier read through its livery.
// Images opened and read by eye; style pins and details crops checked with tools/pin-preview.py.
// Palette hexes from tools/measure/dominant.py (sub-boxes noted per group).

export default {
  lede: {
    kicker: 'HOSTILE FORCE FILE TC4-FX-07',
    text: 'The UESC is not an employer. It is the authority that holds Tau Ceti IV closed, and it brands its riot units, landers and cargo the way a manufacturer brands a product. This file reads the livery, the roster and the locks.',
    src: 'BUNGIE / WELCOME TO SEASON 2',
    badge: 'OFFICIAL'
  },

  sections: [
    {
      type: 'brief',
      title: 'THE LOCKDOWN',
      kicker: 'WHY THE PLANET IS CLOSED',
      lede: 'The government that lost the colony.',
      paras: [
        {
          text: 'The record begins with a loss the UESC owns. Bungie dates the Marathon\'s departure from Mars to 2472 and its arrival at Tau Ceti to some 300 years later. Then the line went quiet, and 30,000 colonists dropped out of contact. The ship itself was never recovered. It still hangs in orbit, abandoned, which is why Tau Ceti IV now reads less like a colony than like an evidence locker with a guard on the door.',
          src: 'BUNGIE / CRYO ARCHIVE OVERVIEW',
          badge: 'OFFICIAL'
        },
        {
          text: 'Fan transcriptions of in-game logs supply the paperwork. The UESC logged the loss of contact in 2795 and began planning a recovery programme, Project Goliath, filed internally as PROGO. Its salvage ship, the Kingfisher-class UESC Equanimity, left in 2797 and reached the system in 2893, the year the runners arrive. The same records place runner vaults aboard that ship, so the occupier and its intruders may share a hull.',
          src: 'MARATHONWIKI / LORE:UESC EQUANIMITY; LORE:PROJECT GOLIATH',
          badge: 'COMMUNITY'
        },
        {
          text: 'Season 2 changed the posture from guarding to hiding, and Bungie\'s copy says where some of the hidden things are kept. Upper Complex in the night marsh is locked down by the UESC while anomalous energy flows out of Complex below it. Aboard the ship, Vault 7 in the Cryo Archive holds what Bungie calls "an entity even the UESC fears". The authority that closed the planet is, on its own record, afraid of part of what it closed in.',
          src: 'BUNGIE / WELCOME TO SEASON 2; INTRODUCING SEASONS',
          badge: 'OFFICIAL'
        },
        {
          text: 'Fan records name that entity as Subject01, a S\'pht Compiler, and list a failed UESC breach of the vault under the operation name Primetime. Read beside the season copy, the pattern is consistent. The UESC does not trade with runners and does not hire them. It patrols, it seals rooms, and it sends heavier units each season to keep the inventory of the planet exactly as it found it.',
          src: 'MARATHONWIKI / LORE:SUBJECT01',
          badge: 'COMMUNITY'
        }
      ]
    },

    {
      type: 'style',
      title: 'ASSAULT TROOPER',
      kicker: 'LINE UNIT // STUDIO RENDER',
      image: {
        file: 'runners/ref-wiki-enemy-uesc-assault-trooper.png',
        alt: 'A UESC Assault Trooper render: a block-built robot in glossy royal-cobalt panels with a large white stacked UE/SC chest block, a ladder visor, small unit codes, a black backpack of blocks, one lavender forearm and a translucent blue hand.',
        caption: 'ASSAULT TROOPER // IN-GAME RENDER // REHOSTED BY FANDOM WIKI'
      },
      pins: [
        { x: 64, y: 58, label: 'THE UE/SC BLOCK', note: 'The wordmark is stacked two over two in heavy white sans letters on a raised chest cube, set like a logo on a cereal box. Inside the cobalt counters the letters glow a brighter electric blue.' },
        { x: 41, y: 57, label: 'THE SMALL PRINT', note: '"Unified Earth Space Council" runs in three lines of small grotesque type on an adjacent plate, the legal name under the brand mark. It is the only place the full name appears on this side of the body.' },
        { x: 50, y: 22, label: 'LADDER VISOR', note: 'The face is a narrow vertical plate printed like a form: a ladder of cells holding a circle, then C and S, then a circle and a square. "UESC" also runs vertically down the side of the helmet.' },
        { x: 53, y: 39, label: 'STATUS SCREEN', note: 'A small violet-lit screen labelled "ABD" sits among stencils that read like a shipping manifest: "load" across the collar, "N1" on the left pectoral, "AC 0/4" on a vertical tab, "N3" and "N4" lower down.' },
        { x: 9, y: 52.5, label: 'EARTH MARS VENUS', note: 'The black backpack block carries "Earth / Mars / Venus" in small type, a list of jurisdictions, beside a big white pixel glyph and "AA2" on the pack lid. The council prints its territory on its own luggage.' },
        { x: 82.5, y: 93, label: 'GLASS HAND', note: 'The hand is translucent cobalt resin, like a toy part moulded in clear plastic. The forearm above it is a different colourway, pale lavender stencilled "AAU", as if borrowed from a higher-rank unit.' }
      ],
      notes: [
        { k: 'BUILD', v: 'Stacked rectangular blocks with rounded edges. No visible screws, rivets or seams. This matches the reported art-direction rule of minimal metal and no bolts.' },
        { k: 'SURFACE', v: 'High-gloss lacquer on the cobalt, a sparkle-flecked matte on the black blocks. Highlights are broad and soft, like a product shot.' },
        { k: 'READ', v: 'Riot police specified as packaging. Every plate carries a code or a label, and none carries a face.' }
      ]
    },

    {
      type: 'spec',
      title: 'FORCE ROSTER',
      kicker: 'AS TRANSCRIBED BY FANS',
      rows: [
        { k: 'LINE UNITS', v: 'Recruit, Assault Trooper, Grenadier, Scout, and Ghost, which cloaks. Only the Assault Trooper has a render in this archive.', badge: 'COMMUNITY' },
        { k: 'MINIBOSSES', v: 'CMDR variants such as the Assault CMDR, the lavender unit compared below.', badge: 'COMMUNITY' },
        { k: 'WARDENS', v: 'Boss units: Frost, Scorch, Tox, Tranquility, UESC and Wraith. No Warden render is held here.', badge: 'COMMUNITY' },
        { k: 'FIXED AND FLYING', v: 'Turrets; surveillance, cargo and rocket drones; dropships; scan mines and spawn devices.', badge: 'COMMUNITY' },
        { k: 'TIER COLOURS', v: 'The wiki shows recruit grey, elite dark blue, miniboss lilac, boss red, likely the in-game nameplate colours.', badge: 'COMMUNITY' },
        { k: 'COLOUR CHECK', v: 'The renders agree with the tiers: cobalt trooper, lilac commander. The red Cryo Archive heavy wears the commander\'s chest layout (glyph, crosshair, "6", "UESC") in red, which fits a boss-tier recolour.', badge: 'SPECULATION' }
      ]
    },

    {
      type: 'details',
      title: 'CRYO HEAVIES',
      kicker: 'FOUR CUTS FROM ONE STILL',
      file: 'environments/cryo-archive-06.jpg',
      items: [
        { crop: [17, 0, 32, 30], ratio: '8/9', caption: 'RING EYE AND 0158', note: 'The red heavy\'s face is one glowing white ring with a small block diagram inside it, set into a lacquer-red head cut with black chevrons. Its antenna plate is stencilled "0158", the same serial printed on the blue trooper\'s arm in this frame.' },
        { crop: [0, 45, 16, 65], ratio: '7/5', caption: 'UESC ON THE ARM', note: 'The wordmark wraps the heavy\'s forearm in big white letters, scuffed and cut off by the frame edge. The paint is chipped down to grey, the only wear visible on the unit.' },
        { crop: [36, 45, 62, 92], ratio: '1/1', caption: 'SEC, C-2, EN', note: 'The blue trooper\'s chest is a grid of labelled blocks: "SEC" on the shoulder, "C-2" and a large "EN" below, and the UE/SC letters split one per cell. Its helmet prints "bad" and a colour spec, "R 0 G 25 B 75", like a swatch on a carton.' },
        { crop: [70, 45, 96, 75], ratio: '3/2', caption: 'PINK SCAN RIG', note: 'A pale cream block device throws a magenta laser fan, framed by thin red targeting brackets. Behind it the unit\'s face glows hot pink. This is the hard, cold light of the file: emissives cutting blue haze.' }
      ]
    },

    {
      type: 'compare',
      title: 'TROOPER VS COMMANDER',
      kicker: 'RANK IS A COLOURWAY',
      a: {
        file: 'runners/ref-wiki-enemy-uesc-assault-trooper.png',
        crop: [0, 0, 100, 80],
        label: 'ASSAULT TROOPER',
        caption: 'LINE UNIT // COBALT GLOSS',
        alt: 'The cobalt Assault Trooper, chest and head, with the white UE/SC block.'
      },
      b: {
        file: 'runners/ref-wiki-enemy-uesc-assault-cmdr.png',
        label: 'ASSAULT CMDR',
        caption: 'MINIBOSS // LAVENDER WITH HAZARD FINS',
        alt: 'The lavender Assault CMDR miniboss: periwinkle blocks, black arm blocks, a yellow-black chevron fin, a large black pictogram on the chest shield and a blue visor glow.'
      },
      note: 'The two units share one kit. Both wear the ladder visor with its circle, C and S cells, and both carry the same small "Unified Earth Space Council" line. The commander keeps the trooper\'s block construction and swaps the paint. Cobalt gloss becomes a flat lavender-periwinkle. The arms go black and speckled. A yellow-and-grey chevron fin rises behind the left shoulder like a hazard sign, and the face behind the visor glows deep blue. Its chest block drops the stacked wordmark for a big black pictogram, a stack of bars across a vertical stroke, and a printed "5M" tab. The upper chest carries "118", a large "6", "C-3" and a small "UESC". On this evidence the UESC marks rank by colour first and silhouette second: same body, new box art.'
    },

    {
      type: 'notes',
      title: 'WHAT IT HIDES',
      kicker: 'LOCKS, VAULTS, LEAKS',
      items: [
        {
          kicker: 'SEASON 2',
          title: 'UPPER COMPLEX, BY CERT',
          body: 'The UESC keeps the upper level of the night marsh Complex sealed while anomalous energy flows from it. Fan guides say the door opens with UESC Certs, so the occupier\'s own credentials are the key runners loot.',
          src: 'BUNGIE / WELCOME TO SEASON 2; MARATHONWIKI',
          badge: 'COMMUNITY'
        },
        {
          kicker: 'CRYO ARCHIVE',
          title: 'THE SEVENTH VAULT',
          body: 'Bungie places something in Vault 7 that the UESC itself fears. The force that patrols the ship has one room it does not want opened, by runners or by itself.',
          src: 'BUNGIE / INTRODUCING SEASONS',
          badge: 'OFFICIAL'
        },
        {
          kicker: 'THE SHIP',
          title: 'A SIGNAL IT DID NOT SEND',
          body: 'Bungie confirms Durandal is back. Fan records credit him with the 2888 message that reached Earth and place his avatar in the Cryo Archive. The derelict the UESC guards is still, on that record, talking.',
          src: 'SPACE.COM / JULIA NARDIN INTERVIEW; MARATHONWIKI / LORE:DURANDAL',
          badge: 'COMMUNITY'
        },
        {
          kicker: 'SYMBIOSIS',
          title: 'THE EXPEDITION PACT',
          body: 'Bungie has announced Expedition, a non-aggression pact between runners aimed at the UESC. Competing contractors who shoot each other on sight will be asked to stop for one common enemy.',
          src: 'BUNGIE / DEV DEEP DIVE: EXPEDITION',
          badge: 'DATA PENDING'
        },
        {
          kicker: 'SALVAGE',
          title: 'ARMOUR AS LOOT',
          body: 'Rook images show "UESC" printed on the shell\'s own chest plate under a cross visor, and its torso stencils include "0158", the serial on the Cryo Archive heavy. Read with its scavenger archetype, the occupier\'s armour is something runners strip and wear.',
          src: 'FANDOM WIKI / ROOK BIO ART (OBSERVED)',
          badge: 'SPECULATION'
        },
        {
          kicker: 'DESIGN READ',
          title: 'PRODUCT DESIGN, RIOT POLICE',
          body: 'Former art director Joseph Cross is reported to have treated helmets, weapons and loot as product design, with minimal metal and no screws. On the UESC that rule produces consumer packaging worn by a police force.',
          src: 'READERGREV / EXIT INTERVIEW: JOSEPH CROSS; KOTAKU',
          badge: 'REPORTED'
        }
      ]
    },

    {
      type: 'gallery',
      title: 'THE WORDMARK AT SCALE',
      kicker: 'CARGO // HULL // LANDER',
      layout: 'triptych',
      plates: [
        {
          file: 'environments/ref-bnet-s2-nightmarsh-003.jpg',
          crop: [25, 5, 90, 90],
          caption: 'NIGHT MARSH CARGO CUBE // SEASON 2',
          alt: 'A huge navy cargo cube stencilled UE over SC, its letters lit red, tilting in a rainstorm with cyan lightning and a silhouetted runner in the foreground.'
        },
        {
          file: 'factions/ref-site-uesc-landscape.png',
          crop: [18, 50, 55, 100],
          caption: 'COLONY HULL // SITE ART',
          alt: 'A long cobalt hull at night with a white UESC wordmark, a vertical C 3209 PATTERN HOLD tag beside it and smaller UESC marks on a structure below.'
        },
        {
          file: 'environments/ref-artblast-falk-outpost-pinwheel.jpg',
          crop: [5, 8, 60, 94],
          caption: 'OUTPOST LANDER // ART BLAST',
          alt: 'A cobalt lander arm with a pale UESC wordmark, rising twin masts stencilled U73, yellow-green modules and checker tags on a white studio ground.'
        }
      ],
      note: 'At building scale the mark loses every detail the troopers carry and becomes a flat block font. In the storm it is the same stacked UE over SC as the trooper\'s chest, with small red squares set into the letters, and lit red so it reads before anything else in the dark. On the colony hull it runs as one white line beside a stencilled tag reading "C 3209 PATTERN HOLD". On the Outpost lander it shares the cobalt with "U73" masts and yellow-green hardware; the "Nomad Landing Unit Anvil Class" text elsewhere on that hull is visible art, not confirmed lore.'
    },

    {
      type: 'palette',
      title: 'COBALT VS LAVENDER',
      kicker: 'MEASURED // DOMINANT.PY',
      groups: [
        {
          label: 'ASSAULT TROOPER',
          file: 'runners/ref-wiki-enemy-uesc-assault-trooper.png',
          hexes: ['#1A26B3', '#172546', '#1B1EAC', '#5101FC', '#9396BC', '#05080A'],
          note: 'Electric cobalt inside the UE/SC counters [58,51,62,55]; navy gloss of the abdomen [42,61,52,67]; the clear blue hand [78,86,85,93]; the violet "ABD" screen [51,37,56,41]; the borrowed lavender forearm [76,55,84,75]; black backpack [13,14,24,24].'
        },
        {
          label: 'ASSAULT CMDR',
          file: 'runners/ref-wiki-enemy-uesc-assault-cmdr.png',
          hexes: ['#7578AD', '#E7E7FB', '#828852', '#1B2226', '#080668', '#23285C'],
          note: 'Lavender chest plate [63,42,74,53]; the pale studio ground [2,2,10,10]; olive back panel [19,33,27,39]; speckled black arm block [8,50,18,70]; deep visor blue [44,30,58,37]; the navy shadow bin of the full frame.'
        }
      ]
    },

    {
      type: 'timeline',
      title: 'THE OCCUPATION',
      kicker: 'IN-WORLD AND REAL DATES',
      rows: [
        { when: '2472', text: 'The UESC Marathon leaves Mars for Tau Ceti with 30,000 colonists.', src: 'BUNGIE / CRYO ARCHIVE OVERVIEW', badge: 'OFFICIAL' },
        { when: '2795', text: 'The UESC logs the loss of contact internally. Planning for Project Goliath begins.', src: 'MARATHONWIKI / LORE:PROJECT GOLIATH', badge: 'COMMUNITY' },
        { when: '2797', text: 'The salvage ship UESC Equanimity departs.', src: 'MARATHONWIKI / LORE:TAU CETI IV', badge: 'COMMUNITY' },
        { when: '2893', text: 'Equanimity arrives. Runner operations begin, and the UESC runs its own operations on the ship, Primetime among them.', src: 'MARATHONWIKI / LORE:TIMELINE', badge: 'COMMUNITY' },
        { when: '2026-03-05', text: 'Launch, Season 1. UESC security forces are the hostile PvE force.', src: 'BUNGIE / INTRODUCING SEASONS', badge: 'OFFICIAL' },
        { when: '2026-05', text: 'Season 1 finale press kit: Bombardier Drone, speaker towers, Tick Cordon.', src: 'BUNGIE / SEASON 1 FINALE PRESS KIT', badge: 'OFFICIAL' },
        { when: '2026-06-02', text: 'Season 2, Nightfall. Night deployments; the UESC tightens the lockdown and seals Upper Complex.', src: 'BUNGIE / WELCOME TO SEASON 2', badge: 'OFFICIAL' },
        { when: '2026-12-08', text: 'Symbiosis is due, with the Expedition pact against the UESC.', src: 'BUNGIE / DEV DEEP DIVE: EXPEDITION', badge: 'DATA PENDING' }
      ]
    },

    {
      type: 'related',
      title: 'CROSS-FILED',
      items: [
        { href: '/codex/#uesc', label: 'UESC', kicker: 'CODEX', note: 'The short entry.' },
        { href: '/codex/#project-goliath', label: 'PROJECT GOLIATH', kicker: 'CODEX', note: 'The recovery programme and its salvage ship.' },
        { href: '/zones/outpost.html', label: 'OUTPOST', kicker: 'ZONE 03', note: 'The UESC forward base and its cobalt landers.' },
        { href: '/ship/', label: 'THE SHIP', kicker: 'UESC MARATHON', note: 'The derelict it guards, and Vault 7.' },
        { href: '/factions/mida.html', label: 'MIDA', kicker: 'FACTION', note: 'The insurgency that has opposed it since Mars.' }
      ]
    }
  ]
};
