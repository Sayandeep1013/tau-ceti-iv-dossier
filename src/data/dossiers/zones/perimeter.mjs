// Dossier: PERIMETER (zone 01). Contract: src/data/dossiers/SCHEMA.md.
// Note: environments/ref-bnet-symbiosis-perimeter-fungal.jpg is byte-identical (md5) to the page's
// Symbiosis opener environments/perimeter-expedition-symbiosis.jpg (09 §1 duplicate table), so it is
// only used here as a pinned style study (left half). Review: the compare plate that reused its right half
// was swapped for environments/symbiosis-sunken-reservoir.jpg (rule 6: reuse only in style or details).
// Palette hexes: tools/measure/dominant.py field medians and hue bins on the sub-crops named in each note.

export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'A relay country at the colony edge, built to listen and left idle. This survey logs its masts, cargo and stencils as found at launch, then holds them up against the fungal state now scheduled to replace them.',
    src: 'BUNGIE / IN-GAME CODEX; BUNGIE / THE FUTURE OF MARATHON',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'THE DORMANT EDGE',
      kicker: 'SURVEY 01-A',
      lede: 'Colony outskirts. Built to listen. Stalled.',
      paras: [
        {
          text: 'The in-game Runners\' Guide files Perimeter under a terminal header that scrolls CYBERACME 802.11 (NEURO.FILTER). Location: colony outskirts. Function: expansion of a colony edge-site. Environ: wilderness. The status line calls the site dormant: work stopped well before expansion could begin. It reads the data wall and the paired relays as signs of heavy geological surveillance and bulk data storage, and it records that crews were reshaping the western slope for development that never came. The voxel map beside the text is a single green block with one mast standing out of it.',
          src: 'BUNGIE / IN-GAME CODEX (CAPTURE: FONTS IN USE)',
          badge: 'OFFICIAL'
        },
        {
          text: 'The fan record takes the history one step further. It says that anomalous energy readings turned the site from terraplatforming into geological and environmental study, with the wall and relays built to collect that data and send it on. It splits the ground into sub-regions the page does not list: Columns, Ravine, Tunnels and East Wall. Its points of interest are a SAR Station, a tick nest, a tunnel root, planning and X-ray displays, and two strains of graffiti, one cryptic and one geometric. None of these has its own write-up yet.',
          src: 'MARATHONWIKI / LORE:PERIMETER (OPENED 2026-11-29)',
          badge: 'COMMUNITY'
        },
        {
          text: 'Bungie\'s own verdict is blunt. Perimeter has been the entry point since launch, but it "lacked the distinct identity and depth of our other zones." The fix is a fungal ecosystem that spreads over the ground and opens new routes, plus summits to climb and a pinnacle fight against the Tick Queen. The November deep dive names two new areas, Reservoir and the Burrows, and says the fungal map replaces the old one while every earlier contract still runs on it.',
          src: 'BUNGIE / THE FUTURE OF MARATHON (2026-09-24); BUNGIE / DEV DEEP DIVE: EXPEDITION PHASE 1 (2026-11-12)',
          badge: 'OFFICIAL'
        },
        {
          text: 'Everything about the rewritten zone stays unverified until Symbiosis ships on 2026-12-08. That covers its layout, its creatures and the reason for the growth. This file treats the fungal frames as a second observation of the same ground, made before anyone could stand on it.',
          src: 'BUNGIE / DEV DEEP DIVE: EXPEDITION PHASE 1',
          badge: 'DATA PENDING'
        }
      ]
    },
    {
      type: 'style',
      title: 'SIGNAL ARCHITECTURE',
      kicker: 'NORTH RELAY // ART BLAST',
      image: {
        file: 'environments/ref-artblast-brennan-perimeter-north-relay.jpg',
        crop: [0, 0, 100, 94],
        alt: 'Low view of the North Relay in rain: a cross-armed mast, a long green beam hung with lime cables, square glyph slabs, stencilled crates and a black basalt column.',
        caption: 'NORTH RELAY // ART BLAST (ED BRENNAN) // CONCEPT, NOT CAPTURE'
      },
      pins: [
        { x: 30, y: 9, label: 'CROSS-ARMED MAST', note: 'The relay head is a stack of flat cross-arms on a teal-green column, with guy wires to each arm. It is a radio mast, not a building, and the whole zone is planned around masts like it.' },
        { x: 58, y: 58, label: 'LIME CABLE RUN', note: 'Lime-and-black cable hangs in loose loops from clamps under the beam. This is the zone\'s brightest colour, and it marks every place the signal travels.' },
        { x: 40, y: 57, label: 'MAA PLATE, BEAM 371', note: 'The beam carries an ID plate reading MAA in black block type and a "371" stencil, next to a strip of cobalt blocks. Even the infrastructure is serial-numbered.' },
        { x: 33.5, y: 73, label: 'TARGET SLAB', note: 'An upright slab with a square concentric glyph and cobalt corner tabs. The same glyph turns up in the in-game capture (TWO FLOODS, below), so it is a built asset, not a painted flourish.' },
        { x: 8, y: 75, label: '758 / 424 / 343 STACK', note: 'White crates carry huge three-digit stencils (758, 424, 343, 975) on a lime-and-black chevron plinth. The numbers are the only large type in the scene.' },
        { x: 89, y: 59, label: 'BASALT COLUMN', note: 'A black columnar rock stands in for the planet itself: no colour of its own, wet, faceted and taller than the beam it props up.' }
      ],
      notes: [
        { k: 'LIGHT', v: 'Overcast with rain streaks and no cast shadows. The fog is lit from the sky, so the masts fade to silhouette with distance.' },
        { k: 'MARKS', v: 'Three-digit crate stencils, the MAA beam plate, target-glyph slabs, lime and black hazard chevrons.' },
        { k: 'MATERIAL', v: 'Painted steel, rubber cable, white composite crates, wet basalt.' },
        { k: 'SYSTEMS', v: 'Three hard graphic systems laid over a low-contrast fog: signal (beams, cables, masts), cargo (sealed white pods) and stencil (numerals, chevrons, glyphs).' }
      ]
    },
    {
      type: 'details',
      title: 'SEALED CARGO',
      kicker: 'ZOOMS // ART BLAST (JOSH MARKHAM)',
      file: 'environments/ref-artblast-markham-perimeter.jpg',
      items: [
        { crop: [61.5, 55, 90.5, 94], ratio: '4/3', caption: 'SEALED POD // SEAL-SEAL TAPE', note: 'A white cargo pod with red end-caps, black "+" registration marks and a strip of running "SEAL-SEAL" tape. The tape, the crosses and the lime latch read as one prefab kit, packed and never opened.' },
        { crop: [23, 1.5, 49, 36.2], ratio: '4/3', caption: 'POD CLUSTER // SKY', note: 'A cluster of white pods hangs in the fog beside a pale sun disk. The same cluster hangs from a mast in the page’s Symbiosis opener, the strongest sign that the fungal frame shows this ground.' },
        { crop: [72.9, 18.5, 100, 54.6], ratio: '4/3', caption: 'RELAY BASE // "RIC" WORDMARK', note: 'A white prefab block with a "+" panel, a cropped "ric" wordmark and lime chips along the deck. This is the only brand mark in the plate, and it sits at the relay\'s foot. Reading it as NuCaloric is our inference.' },
        { crop: [32, 25.5, 58, 60.2], ratio: '4/3', caption: 'BASALT AND DEAD TRUNKS', note: 'A flat-topped basalt column with bare black trunks and a parked hauler cart in front. The organic side of the launch zone has no colour of its own: it is dead wood and wet stone.' }
      ]
    },
    {
      type: 'compare',
      title: 'TWO FLOODS',
      kicker: 'LAUNCH FOG VS SYMBIOSIS ROOM',
      a: {
        file: 'ui/fiu-hud-in-raid-outpost.png',
        crop: [0, 9, 69, 80],
        label: 'LAUNCH // IN-GAME',
        caption: 'IN-GAME CAPTURE // NORTH RELAY, PERIMETER (FILE NAMED "OUTPOST") // FONTS IN USE',
        alt: 'First-person in-game view under the relay beam in blue fog: lime cables, a square glyph slab, dead trunks, the compass reading NORTH RELAY.'
      },
      b: {
        file: 'environments/symbiosis-sunken-reservoir.jpg',
        label: 'SYMBIOSIS // PRE-RELEASE',
        caption: 'PRESS STILL // "SUNKEN RESERVOIR" PER FILENAME // DATA PENDING',
        alt: 'A hooded runner in red armour with checker and cross marks moves through a room of streaked orange walls; a ringed H stencil with CARGO lettering and an X2214 plate sit on the wall.'
      },
      note: 'The file name says Outpost, but the compass reads NORTH RELAY, so the capture is Perimeter (09 §2b). It repeats the concept plate almost piece for piece: the green beam, lime cables in clamps, the square-glyph target slab, a lime chevron base, and "081" crates in the fog. At launch one cold blue holds the whole frame and lime is the only accent. The Symbiosis room inverts that: safety orange takes the walls, streaked with dark runoff, and the only marks are a ringed H stencil lettered CARGO and an X2214 plate. Bungie names Reservoir as a new Perimeter area (OFFICIAL); that this frame is inside it rests on the file name alone.'
    },
    {
      type: 'style',
      title: 'WHAT GREW ON IT',
      kicker: 'SYMBIOSIS // PRESS STILL // DATA PENDING',
      image: {
        file: 'environments/ref-bnet-symbiosis-perimeter-fungal.jpg',
        crop: [0, 0, 62, 100],
        alt: 'A red-veined fungal trunk drops a white lace root lattice over a grey cliff coated in magenta moss, with coral spikes below and prefab crates at the bottom edge.',
        caption: 'PRESS STILL // SYMBIOSIS PERIMETER, LEFT HALF // PRE-RELEASE'
      },
      pins: [
        { x: 47, y: 41, label: 'LACE ROOT LATTICE', note: 'Bone-white roots break into an open mesh as they drape over the cliff. This is the "lattice structures seen with 3D printing" that art director Brian Vinton cites, used here as an organism.' },
        { x: 59, y: 8, label: 'RED-VEINED TRUNK', note: 'A fleshy trunk streaked red over pale bark. It is the only large warm mass in the frame, set against a cool lilac sky.' },
        { x: 7, y: 31, label: 'MAGENTA MOSS', note: 'Hot magenta ground cover sits on every ledge and slope top, in the places rain would collect.' },
        { x: 64, y: 61, label: 'CORAL SPIKES', note: 'Coral-orange spikes rise on white stalks from the cliff foot, as a second growth form under the trunk.' },
        { x: 21, y: 61, label: 'GREY STRATA', note: 'The cliff itself stays grey and layered. As at launch, the rock adds no colour. Everything saturated in this frame is growing on it.' },
        { x: 58, y: 96, label: 'PREFAB STRIP', note: 'Black and white prefab crates, one marked R9K, run along the bottom edge with "+" marks. The site\'s 09 §3b measure finds this strip far more grid-aligned than the growth above it (33% vs 23%).' }
      ],
      notes: [
        { k: 'LIGHT', v: 'High-key lavender haze with drifting spore snow. Symbiosis frames are the brightest exteriors in the image library (site measure, 09 §3a).' },
        { k: 'MATERIAL', v: 'Wet, translucent organic matter against hard flat prefab. The order of the colony ends at the crate line.' },
        { k: 'STATUS', v: 'Pre-release marketing image. Its place on the new map is unconfirmed until 2026-12-08.' }
      ]
    },
    {
      type: 'gallery',
      title: 'THINGS THAT BITE',
      kicker: 'FAUNA // UNPLACED',
      layout: 'pair',
      plates: [
        { file: 'environments/server-slam-04.jpg', caption: 'TICK // SERVER SLAM PRESS // LOCATION UNCONFIRMED', alt: 'A glossy red tick leaps at runners in front of flat lime wall panels; the lead runner wears a yellow cross on the chest.' },
        { file: 'environments/ref-bnet-symbiosis-cg-still.jpg', caption: 'SYMBIOSIS CG // CREATURE UNNAMED IN SOURCE', alt: 'Runners with a flamethrower and rifles face a huge armoured creature in magenta haze and rain.' }
      ],
      note: 'Tick nests are a listed Perimeter point of interest (COMMUNITY, MARATHONWIKI). The press still shows a tick as a glossy red shell on thin black legs, lit against flat lime panels. The lead runner\'s yellow chest cross, "92EE/S" belly mark and "S8" thigh match Triage. Bungie has announced the Tick Queen as its largest combatant yet and a summit fight on fungal Perimeter (OFFICIAL), but has shown nothing of her (DATA PENDING). The CG creature is unnamed in its source, and reading it as the Queen is SPECULATION.'
    },
    {
      type: 'notes',
      title: 'ON THE GROUND',
      kicker: 'FIELD CARDS',
      items: [
        { kicker: 'HUD // LAUNCH', title: 'A bioprinter before the fungus', body: 'The launch capture\'s contract card carries a NuCaloric "nu" glyph and two steps: scan a Fungal Bioprinter in Overflow, then download an agriculture report at the North or South Relay. The second step is still locked. The word "fungal" was already in Perimeter\'s objectives at launch.', src: 'BUNGIE / IN-GAME UI (CAPTURE: FONTS IN USE)', badge: 'OFFICIAL' },
        { kicker: 'READING', title: 'Printed growth?', body: 'A fungal bioprinter on a farming-company contract, in the zone later swallowed by fungus, invites the reading that the outbreak was manufactured. No Bungie source says so. Treat it as a lead, not a finding.', badge: 'SPECULATION' },
        { kicker: 'ARG // MARCH 2026', title: 'Terminals with the ship mark', body: 'Players found a terminal bearing the Marathon ship insignia in the back halls of the South Relay building, clicking like a fax machine. It pointed to a second one in a dark hallway inside Data Wall near Hauler, reached through Tunnels, which looped a security feed of what looked like the Cryo Archive.', src: 'PC GAMER / 2026-03-06', badge: 'REPORTED' },
        { kicker: 'QUEUE', title: 'The beginner zone', body: 'The exfil banner reads PERIMETER BEGINNER | RUN. Bungie calls it the entry point for new runners since launch, which is why the zone\'s thin identity mattered.', src: 'BUNGIE / IN-GAME UI (FIU-EXFILTRATED-BANNER); BUNGIE / THE FUTURE OF MARATHON', badge: 'OFFICIAL' },
        { kicker: 'GAPS', title: 'Reservoir, and what is missing', body: 'The Reservoir is shown only in pre-release stills. No official image exists yet of the Burrows, the Data Wall or the Hauler, there is no Tick Queen design, and there is no lore reason for the fungus. A Dev Insights Part 2 is due 2026-12-01.', src: 'BUNGIE / DEV DEEP DIVE: EXPEDITION PHASE 1', badge: 'DATA PENDING' }
      ]
    },
    {
      type: 'palette',
      title: 'FOG, SPORE, RUST',
      kicker: 'MEASURED // THREE LIGHT STATES',
      groups: [
        { label: 'LAUNCH FOG // IN-GAME', file: 'ui/fiu-hud-in-raid-outpost.png', hexes: ['#75A0B6', '#4682A2', '#3C6E8C', '#275573', '#213148', '#779D30'], note: 'Diffuse overcast fog. One blue band fills the frame, from bright fog (#75A0B6) down to wet ground (#275573). The lime cable (#779D30) is the only other hue that registers. Field median of the frame left of the contract card, then fog, ground, beam and cable sub-crops.' },
        { label: 'FUNGAL TRUNK // SYMBIOSIS', file: 'environments/ref-bnet-symbiosis-perimeter-fungal.jpg', hexes: ['#C2B6CA', '#AE87CC', '#A789BD', '#9473A2', '#854169', '#6D3146'], note: 'High-key lavender haze. The lattice reads as pale lilac-grey (#C2B6CA), not true white, and the trunk\'s red veins sample as deep plum (#6D3146). Field median of the tree and cliff, then lattice, sky, moss and trunk sub-crops.' },
        { label: 'RESERVOIR // SYMBIOSIS', file: 'environments/symbiosis-sunken-reservoir.jpg', hexes: ['#DC5629', '#DC4519', '#D35937', '#871C16', '#723928', '#5B302A'], note: 'Monochrome room flood. The orange wall takes 96–100% of saturated pixels in every sub-crop, sampled right of and above the hooded runner, who is kept out of all samples. Dark red ceiling and rust floor close the range.' }
      ]
    },
    {
      type: 'timeline',
      title: 'A ZONE REWRITTEN',
      kicker: 'RECORD 2026',
      rows: [
        { when: '2026-03-05', text: 'Launch. Perimeter is the entry zone for new runners.', src: 'BUNGIE / INTRODUCING SEASONS', badge: 'OFFICIAL' },
        { when: '2026-03-06', text: 'Ship-insignia terminals found behind South Relay and inside Data Wall. The Cryo ARG runs through 03-20.', src: 'PC GAMER / 2026-03-06', badge: 'REPORTED' },
        { when: '2026-09-24', text: 'Bungie says the zone lacked identity. It announces a fungal ecosystem, summits and the Tick Queen.', src: 'BUNGIE / THE FUTURE OF MARATHON', badge: 'OFFICIAL' },
        { when: '2026-10-06', text: 'The roadmap promises a larger Perimeter with new paths opened by the growth. Sponsored Perimeter opens the Nightfall Refresh weekends.', src: 'BUNGIE / NIGHTFALL REFRESH AND SYMBIOSIS ROADMAP', badge: 'OFFICIAL' },
        { when: '2026-11-12', text: 'Expedition deep dive: Perimeter "swallowed by fungi", with Reservoir and the Burrows added. Old contracts carry over.', src: 'BUNGIE / DEV DEEP DIVE: EXPEDITION PHASE 1', badge: 'OFFICIAL' },
        { when: '2026-12-08', text: 'Symbiosis ships. The fungal map replaces the launch map.', src: 'BUNGIE / DEV DEEP DIVE: EXPEDITION PHASE 1', badge: 'DATA PENDING' }
      ]
    },
    {
      type: 'related',
      title: 'LINKED FILES',
      items: [
        { href: '/codex/#terraplatforming', label: 'TERRAPLATFORMING', kicker: 'CODEX', note: 'The job the site was built for' },
        { href: '/codex/#fungal-ecosystem', label: 'FUNGAL ECOSYSTEM', kicker: 'CODEX', note: 'What rewrites it' },
        { href: '/codex/#ticks', label: 'TICKS', kicker: 'CODEX', note: 'The nest on the POI list' },
        { href: '/codex/#tick-queen', label: 'TICK QUEEN', kicker: 'CODEX', note: 'The summit encounter, unseen' },
        { href: '/zones/dire-marsh.html', label: 'DIRE MARSH', kicker: 'ZONE 02', note: 'The other zone with two states, day and night' },
        { href: '/shells/bishop.html', label: 'BISHOP', kicker: 'SHELL', note: 'Arrives with Symbiosis' }
      ]
    }
  ]
};
