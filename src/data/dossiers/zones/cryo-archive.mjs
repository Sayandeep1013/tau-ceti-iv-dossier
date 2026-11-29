// Cryo Archive: zone dossier. Contract: src/data/dossiers/SCHEMA.md.
// Field survey of the only interior zone. Concept art and in-game capture are kept apart in every caption.
export default {
  lede: {
    kicker: 'SURVEY SUMMARY',
    text: 'Deck one of a colony ship built to put people to sleep and keep count of them. It is frozen, flooded in blue light, held by UESC security machines, and locked against the people now boarding it.',
    src: 'BUNGIE / CRYO ARCHIVE OVERVIEW',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'DECK ONE',
      kicker: 'HULL RECORD',
      lede: 'Cold storage for 30,000. Still guarded.',
      paras: [
        {
          text: 'Hull of record: the UESC Marathon. The ship cleared Mars in 2472 bound for Tau Ceti and arrived roughly three centuries later. Then the line went quiet. Contact with the 30,000 colonists aboard was lost, and decades on the vessel still hangs in orbit, abandoned. Every runner boarding now enters a hull its owners stopped answering for.',
          src: 'BUNGIE / CRYO ARCHIVE OVERVIEW',
          badge: 'OFFICIAL'
        },
        {
          text: 'Hull specification, fan record only: the ship was hollowed out of Deimos, the Martian moon, between 2395 and 2408. It runs 25.2 km end to end and carried three ship AIs. These figures come from the 1994 series canon as transcribed by fans. Bungie’s 2026 copy has not restated them, so treat the scale as inherited rather than confirmed.',
          src: 'MARATHONWIKI / LORE:UESC_MARATHON',
          badge: 'COMMUNITY'
        },
        {
          text: 'Job title of the deck: induction, storage, monitoring and transitioning of sleepers in cryostasis. A secondary duty is listed as cataloguing the colonists’ DNA, which makes this deck an archive in the literal sense: an index of bodies as well as a place to keep them. The fan record cites an in-game codex entry, Cryo Archive: Initiation, for this.',
          src: 'MARATHONWIKI / LORE:CRYO_ARCHIVE',
          badge: 'COMMUNITY'
        },
        {
          text: 'Layout, per Bungie: tight corridors that open without warning into very large halls. Beyond the wings and sub-areas this page already lists, the fan record names six further sub-regions: Calibration, Foundation, Optimization, Repository, Staging and Stockpile. The names read as a production line for sleep, from setting up and stocking to holding and moving. No official image is captioned with any of them.',
          src: 'BUNGIE / CRYO ARCHIVE OVERVIEW; MARATHONWIKI / LORE:CRYO_ARCHIVE',
          badge: 'COMMUNITY'
        },
        {
          text: 'Access: the deck opened on 2026-03-20, on weekends only. Two weeks of community decoding came first, from 2026-03-06. It ran through Perimeter terminals, the cryoarchive.systems site, a breach-protocol Discord channel and a collective goal of 500 million UESC kills. Bungie says an unknown AI, signing as NULL//TRANSMIT.ERR, contacted runners before the doors opened.',
          src: 'PC GAMER; AFTERMATH; BUNGIE / CRYO ARCHIVE OVERVIEW',
          badge: 'REPORTED'
        }
      ]
    },
    {
      type: 'compare',
      title: 'CONTROL, DRAWN AND BUILT',
      kicker: 'HUB // CONCEPT VS PRESS',
      a: {
        file: 'environments/ref-artblast-astra-cryo-control.jpg',
        crop: [0, 0, 100, 94],
        label: 'CONCEPT // ART BLAST (EVE ASTRA)',
        caption: 'CONTROL HUB // ART BLAST // LOCATION BY FILENAME',
        alt: 'A spiked black ovoid machine hangs from cables in an ultramarine void. Coral-pink cable bundles pour down a mast stamped with a white snowflake.'
      },
      b: {
        file: 'environments/cryo-archive-07.jpg',
        label: 'PRESS STILL // CRYO ARCHIVE KIT',
        caption: 'CONTROL HUB // PRESS STILL // CRYO ARCHIVE KIT',
        alt: 'The same spiked machine seen across a hall full of magenta smoke. Runners cross a catwalk below it, and a runner crouches on black-and-white blotched blocks in the foreground.'
      },
      note: 'The hub survives from concept to press almost bolt for bolt: the studded black body, the handle-shaped port, the mast with its white snowflake, the coral cable fall, and the hex roundel on the left flank stencilled M03 / FD4. The concept frames it head-on, as an object. The press still drops the camera to floor level and puts the machine behind a working catwalk whose panels repeat UESC. It adds a bank of magenta smoke and a black-and-white blotched floor of blocks. A stair sign at right begins PRESE, and the rest is lost in fog. The concept’s OPTICAL SYSTEM ARRAY lettering is too small to read in the press frame.'
    },
    {
      type: 'style',
      title: 'THE BOARDING HALL',
      kicker: 'IN-GAME CAPTURE // HUD OFF',
      image: {
        file: 'ui/press-cryo-gameplay-04-nohud.jpg',
        alt: 'First-person view down a cold blue hall. Suspended bodies hang from a beam, UESC troopers stand on catwalks with red eye lights and laser lines, and a capsule lies toppled on the floor.',
        caption: 'BOARDING HALL // PRESS KIT // HUD HIDDEN // WING UNCONFIRMED'
      },
      pins: [
        { x: 56, y: 20, label: 'SUSPENDED BODIES', note: 'Four figures hang head-down from a single ceiling beam, racked like stock. Their identity is not stated.' },
        { x: 50.5, y: 42.5, label: 'STAMPED CATWALK', note: 'Painted steel walkway panels carry UESC three times in a row, over a strip of hazard hatching.' },
        { x: 26.8, y: 21.3, label: 'SENTRY', note: 'A UESC unit on the upper-left stair, marked by one red point of light and a horizontal pink laser line.' },
        { x: 49, y: 51, label: 'FROST LINE', note: 'A fringe of short icicles hangs from the lower walkway lip, so the cold has had time to build up.' },
        { x: 5, y: 57, label: 'HATCH WALL', note: 'Rounded hatch modules stacked up the left wall, each with a small square port at its centre.' },
        { x: 40, y: 85, label: 'TOPPLED CAPSULE', note: 'A dark, frost-dusted capsule lies on its side across floor hatching.' }
      ],
      notes: [
        { k: 'LIGHT', v: 'Violet-blue flood, pink laser lines, falling frost motes' },
        { k: 'MARKS', v: 'UESC repeated along rails and stair stringers' },
        { k: 'MATERIAL', v: 'Frosted concrete, painted steel, ice' },
        { k: 'THREAT', v: 'Four laser sightlines cross the hall at three heights' }
      ]
    },
    {
      type: 'details',
      title: 'COLD MARKS',
      kicker: 'CARGO LIGHTING STUDY // ART BLAST',
      file: 'environments/ref-artblast-mayle-cryo-cargo-lighting.jpg',
      items: [
        {
          crop: [62, 8, 88, 38],
          ratio: '5/3',
          caption: 'HUNG BLOCK // 562 / Ø73',
          note: 'Two suspended blocks carry big stencil numerals. The lower one is printed with a slashed zero, so it reads Ø73, not 673. Wayfinding is done in numbers here, not words.'
        },
        {
          crop: [36, 0, 62, 44],
          ratio: '1/1',
          caption: 'ICICLES // LIT HATCH',
          note: 'Icicles a storey long hang off a concrete soffit around a square ceiling light, the brightest point in the frame. The light is a white core inside the blue flood.'
        },
        {
          crop: [48, 44, 76, 70],
          ratio: '2/1',
          caption: 'RAIL // 235 // RED CONE',
          note: 'A stencilled 235 on the far parapet, one red traffic cone, and a dark railing around a hole in the floor. The cone is the only warm colour in the room.'
        }
      ]
    },
    {
      type: 'notes',
      title: 'A SHIP THAT KEEPS YOU OUT',
      kicker: 'DEFENCES // FIELD NOTES',
      items: [
        {
          kicker: 'BUNGIE FRAMING',
          title: 'Locked by design',
          body: 'Bungie’s overview calls it a ship that seems “hellbent on keeping you out”. On the ground that means locked rooms and terminals to be hacked before the next door opens. The deck is designed as obstruction, not as open ground.',
          src: 'BUNGIE / CRYO ARCHIVE OVERVIEW',
          badge: 'OFFICIAL'
        },
        {
          kicker: 'HAZARD',
          title: 'The toxic room',
          body: 'PC Gamer reports a room that kills any runner not carrying the right anti-toxicity consumables. The writer called the map “part raid, part investigation, part puzzle box”. The room’s wing and location are not given.',
          src: 'PC GAMER / 2026-03-23',
          badge: 'REPORTED'
        },
        {
          kicker: 'GARRISON',
          title: 'Security machines',
          body: 'Bungie’s own press kit shows the deck held by UESC security hardware: block-built mechs and troopers firing pink lasers (plates below). Each unit marks its line of fire with a visible beam, so the threat can be read before it lands.',
          src: 'BUNGIE / CRYO ARCHIVE PRESS KIT',
          badge: 'OFFICIAL'
        },
        {
          kicker: 'MODE // 2026-07-21',
          title: 'Vault Breaker',
          body: 'An experimental PvE mode set inside Cryo Archive arrived with the mid-season 2 update. The fight here is with the ship and its garrison rather than with other crews.',
          src: 'BUNGIE / MID-SEASON 2 PREVIEW',
          badge: 'OFFICIAL'
        },
        {
          kicker: 'SCHEDULE',
          title: 'Weekends, then the boss',
          body: 'Access stays weekend-only. Bungie’s roadmap pitches the weekend run as ending on a Compiler kill, so the deck’s last room is also its most advertised.',
          src: 'BUNGIE / NIGHTFALL REFRESH AND SYMBIOSIS ROADMAP',
          badge: 'OFFICIAL'
        }
      ]
    },
    {
      type: 'gallery',
      title: 'WHO HOLDS THE DECK',
      kicker: 'GARRISON // PRESS AND DEV',
      layout: 'pair',
      plates: [
        {
          file: 'environments/cryo-archive-06.jpg',
          caption: 'UESC SECURITY // CRYO ARCHIVE PRESS',
          alt: 'A red block-built mech with a glowing ring eye and UESC panels raises a heavy gun beside a blue armoured trooper and a small drone firing a pink laser.'
        },
        {
          file: 'runners/ref-devinsights-cryo-corridor-downed-runner.png',
          caption: 'CORRIDOR // DEV INSIGHTS // STEAM NEWS',
          alt: 'A violet-blue service corridor with blue lockers on the left and a medical unit marked 028 at the far end. One runner kneels over another lying on the floor.'
        }
      ],
      note: 'Security on this deck is built from stacked, stencilled boxes. The red mech wears ESC across its head block, 0158 on its crown, HVY and 8KB on its gun, and a white ring eye. The blue trooper is lettered SEC, C-2 and EN, and 0158 appears again on its arm. The same four digits appear in the Rook’s torso stencils (research 09 §2b). Reading that as one shared UESC stencil sheet is inference, not proof that the two are related. The corridor is the tight half of Bungie’s tight-to-massive rule: lockers, blue overhead ducts with hazard bands, and a med unit, all under the same violet cast.'
    },
    {
      type: 'gate',
      title: 'VAULT 07',
      kicker: 'RESTRICTED RECORD',
      gateTitle: 'SUBJECT01 // ACCESS WITHHELD',
      body: 'The fan record names the occupant of Vault 7 as Subject01, a S’pht Compiler. It lists four UESC operations aboard the ship: First Mile, Winter Walk, Igloo and Primetime. Primetime was the attempt to breach Vault 7, and it failed. A UESC record transcribed there ends: “We are not alone. First contact made.” Bungie’s own copy names no subject. It only invites runners to close the weekend on a Compiler kill.',
      src: 'MARATHONWIKI / LORE:SUBJECT01',
      badge: 'COMMUNITY'
    },
    {
      type: 'gallery',
      title: 'THE RED ROOM',
      kicker: 'BEHIND THE GATE',
      layout: 'pair',
      plates: [
        {
          file: 'environments/ref-artblast-may-compiler.jpg',
          crop: [0, 0, 100, 94],
          caption: 'COMPILER CHAMBER // ART BLAST (ALEX MAY)',
          alt: 'A crimson-lit hall hung with long chains of dark pods and red star-shaped sparks, with teal light along the left wall and machine housings at right.'
        },
        {
          file: 'runners/ref-wiki-enemy-spht-compiler.png',
          caption: 'S’PHT COMPILER // IN-GAME ART // FANDOM REHOST',
          alt: 'A glossy black-chrome organic torso with white contour lines and white target discs, lit red, with a glowing green pod at its base.'
        }
      ],
      note: 'The concept, filed by its artist as Compiler, swaps the deck’s blue flood for crimson and keeps teal only for one side light and a single lit pod chain. Pods hang in long chains from the ceiling grid, with red four-point sparks among them. The Compiler is drawn in a different language from everything human on the deck: no blocks, no stencils, just a smooth chrome mass ringed with white contour lines and target discs. Its only other colour is a green sac at the base. The page’s red coil room is the press kit’s one crimson frame. Whether it is this chamber is not stated.'
    },
    {
      type: 'palette',
      title: 'COLD READINGS',
      kicker: 'DOMINANT.PY // BLUE TO CRIMSON',
      groups: [
        {
          label: 'CONTROL // ULTRAMARINE',
          file: 'environments/ref-artblast-astra-cryo-control.jpg',
          hexes: ['#1E2B78', '#1B2870', '#1F2D7B', '#5D71C4', '#675DB6', '#9867C0'],
          note: 'One blue bin holds 91% of the frame. Seen through the fog, the coral cables measure as a pale violet, #9867C0, not as pink.'
        },
        {
          label: 'REVIVAL // INSULATION',
          file: 'environments/ref-artblast-casey-cryo-revival.jpg',
          hexes: ['#1A1D57', '#242351', '#212140', '#5D5248', '#8D7E45', '#838F4A'],
          note: 'Sampled across the quilted insulation band. The yellow only reaches a muted olive under the blue key light.'
        },
        {
          label: 'COMPILER // CRIMSON',
          file: 'environments/ref-artblast-may-compiler.jpg',
          hexes: ['#7D1839', '#501431', '#591127', '#491536', '#0C122D', '#093A51'],
          note: 'Crimson #7D1839 takes 51% of an upper-centre sample. The shadows stay navy (#0C122D), and #093A51 is the teal side light.'
        }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-FILED',
      items: [
        { href: '/ship/', label: 'THE UESC MARATHON', kicker: 'SHIP', note: 'The hull this deck belongs to, and the AI file kept off this page.' },
        { href: '/codex/#vaults', label: 'VAULTS', kicker: 'CODEX', note: 'Seven frozen vaults; order of entry undocumented.' },
        { href: '/codex/#compiler', label: 'COMPILER', kicker: 'CODEX', note: 'The S’pht cyborg at the end of the weekend run.' },
        { href: '/codex/#subject01', label: 'SUBJECT01', kicker: 'CODEX', note: 'The Vault 7 record.' },
        { href: '/codex/#uesc-marathon', label: 'UESC MARATHON', kicker: 'CODEX', note: 'Hull specifications, community-sourced.' },
        { href: '/factions/uesc.html', label: 'UESC', kicker: 'FACTION', note: 'The security force holding the deck.' }
      ]
    }
  ]
};
