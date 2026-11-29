// Zones. Shape: src/data/SCHEMA.md. Sources: research/06 §4, DESIGN-SPEC §3.2, §3.8, §6.1, EXPERIENCE-DIRECTION E10–E13.
// Floods from DESIGN-SPEC §3.2; swatches from §3.8 (shown as LIGHT SAMPLE per A25). Regions carry their own badges.

export default [
  {
    id: "perimeter", name: "PERIMETER", num: "01", fileId: "TC4-ZN-01-000",
    blurb: {
      quote: "Perimeter appears to be part of colony expansion and terraplatforming efforts… Most systems read as dormant.",
      src: "BUNGIE / TAUCETI.WORLD EXPLORER: PERIMETER",
      badge: "OFFICIAL"
    },
    states: [
      {
        key: "launch", label: "LAUNCH", spot: "#2A475D", ink: "#FFFFFF",
        hero: {
          file: "environments/ref-artblast-markham-perimeter.jpg", focal: [70, 20], crop: [0, 0, 100, 94],
          alt: "Launch-era Perimeter in rain and cold fog: black columnar rock, white sealed cargo pods and a towering relay."
        },
        opener: null,
        plates: [
          { file: "environments/ref-artblast-brennan-perimeter-north-relay.jpg", alt: "A rain-soaked relay gantry marked 758 in grey-blue fog.", caption: "NORTH RELAY // ART BLAST" },
          { file: "environments/ref-artblast-saleemi-perimeter.jpg", alt: "A clean orange room with a green organic column and red and white diagonal hazard stripes.", caption: "PERIMETER (PER FILENAME) // PALETTE STUDY // LOCATION UNCONFIRMED" }
        ],
        livery: ["#2D374F", "#3E5F78", "#312138", "#242438", "#492C46", "#05070A", "#D1DADF"],
        liverySrc: "environments/ref-artblast-markham-perimeter.jpg",
        pending: false
      },
      {
        key: "symbiosis", label: "SYMBIOSIS", spot: "#9D7FAD", ink: "#000000",
        hero: null,
        opener: [
          { file: "environments/perimeter-expedition-symbiosis.jpg", focal: [25, 30], alt: "Perimeter during Symbiosis: lilac-pink and white alien growth towers over pale rock, with a first-person weapon.", caption: "PERIMETER // SYMBIOSIS // PRE-RELEASE" },
          { file: "environments/ref-bnet-symbiosis-perimeter-reservoir.jpg", focal: [50, 50], alt: "Reservoir: safety-orange machinery, teal stairs and a red error screen, with a white runner at a console.", caption: "RESERVOIR // SYMBIOSIS // PRE-RELEASE" }
        ],
        plates: [
          { file: "environments/symbiosis-extraction.jpg", alt: "An extraction point in a crimson and lilac overgrown landscape with alien flora and dead trees.", caption: "SYMBIOSIS // LOCATION UNCONFIRMED" }
        ],
        livery: ["#7F6DB2", "#A8628F", "#4D385C", "#AA587A", "#4B442B", "#3D2E3B", "#CDC0E2"],
        liverySrc: "environments/perimeter-expedition-symbiosis.jpg",
        pending: true
      }
    ],
    regions: [
      { name: "HAULER", note: "Named in the official explorer text", badge: "OFFICIAL" },
      { name: "DATA WALL", note: "Named in the official explorer text; ARG terminal nearby", badge: "OFFICIAL" },
      { name: "NORTH RELAY", note: "One of the twin relays", badge: "COMMUNITY" },
      { name: "SOUTH RELAY", note: "One of the twin relays; ARG terminal at its back", badge: "COMMUNITY" },
      { name: "OVERFLOW", note: "Named area", badge: "COMMUNITY" },
      { name: "STATION", note: "Named area", badge: "COMMUNITY" },
      { name: "RESERVOIR", note: "New Symbiosis area; due 2026-12-08", badge: "OFFICIAL" },
      { name: "THE BURROWS", note: "New Symbiosis area; due 2026-12-08", badge: "OFFICIAL" }
    ],
    atmosphere: [
      { k: "LIGHTING", v: "Launch: flat overcast, pale sun disk. Symbiosis: lilac haze." },
      { k: "WEATHER", v: "Launch: cold rain and fog. Symbiosis: drifting spores." },
      { k: "THREAT", v: "UESC security and tick nests. Symbiosis: the Tick Queen." }
    ],
    quarantine: null,
    records: ["perimeter", "terraplatforming", "ticks", "fungal-ecosystem", "tick-queen", "symbiosis"]
  },

  {
    id: "dire-marsh", name: "DIRE MARSH", num: "02", fileId: "TC4-ZN-02-000",
    blurb: {
      quote: "Located in the colony's former farming sector. The zone contains research, cultivation, and processing facilities tied to food sustainability efforts.",
      src: "BUNGIE / TAUCETI.WORLD EXPLORER: DIRE MARSH",
      badge: "OFFICIAL"
    },
    states: [
      {
        key: "day", label: "DAY", spot: "#5B602D", ink: "#FFFFFF",
        hero: {
          file: "runners/ref-site-death-dealers.jpg", focal: [66, 62],
          alt: "Runners moving through the hazy olive marsh in daylight."
        },
        opener: null,
        plates: [
          { file: "environments/ref-artblast-markham-dire-marsh.jpg", alt: "Aerial view of NuCal complexes with lime and cobalt numbered blocks and red pressure spheres among trees.", caption: "NUCAL COMPLEXES // AERIAL // ART BLAST" },
          { file: "environments/ref-artblast-brennan-marsh-uplink.jpg", alt: "Black slab monoliths edged in lime under a giant violet ringed planet.", caption: "AI UPLINK // ART BLAST" },
          { file: "environments/forest-zone-ps-4k.jpg", alt: "A sunlit fern forest with god-rays and a first-person weapon.", caption: "FERN FOREST // STORE SCREENSHOT // ZONE NOT STATED IN SOURCE" }
        ],
        livery: ["#565B2E", "#5D5928", "#384C2A", "#582821", "#24403B", "#0C0C06", "#D1D4B9"],
        liverySrc: "runners/ref-site-death-dealers.jpg",
        pending: false
      },
      {
        key: "night", label: "NIGHT", spot: "#1A3064", ink: "#FFFFFF",
        hero: {
          file: "environments/night-marsh-moon-s2.jpg", focal: [48, 25],
          alt: "A huge violet moon over a deep-navy marsh with a lit red UESC structure."
        },
        opener: null,
        plates: [
          { file: "environments/ref-bnet-s2-nightmarsh-013.jpg", alt: "Teal-black sky with lightning over a halo-ring structure, umbrella-tree silhouettes and cyan bioluminescent particles.", caption: "NIGHT MARSH // RING STRUCTURE" },
          { file: "environments/ref-bnet-s2-nightmarsh-002.jpg", alt: "Darkness cut by orange contour scan-lines revealing UESC bots glowing amber.", caption: "NIGHT MARSH // SCAN REVEAL" }
        ],
        livery: ["#142953", "#726AC0", "#182E3E", "#5E203A", "#431E38", "#020202", "#37529D"],
        liverySrc: "environments/night-marsh-moon-s2.jpg",
        pending: false
      }
    ],
    regions: [
      { name: "COMPLEX", note: "Anomalous energy flows from it after dark", badge: "OFFICIAL" },
      { name: "UPPER COMPLEX", note: "Night only; locked down by the UESC", badge: "OFFICIAL" },
      { name: "AI UPLINK", note: "Slab monoliths in the canopy", badge: "COMMUNITY" },
      { name: "ALGAE PONDS", note: "Aquaculture; where the contagion is said to begin", badge: "COMMUNITY" },
      { name: "BIO-RESEARCH", note: "Studied native plants for pharmaceutical use", badge: "COMMUNITY" },
      { name: "GREENHOUSE", note: "Named area", badge: "COMMUNITY" },
      { name: "MAINTENANCE", note: "Named area", badge: "COMMUNITY" },
      { name: "QUARANTINE", note: "Named area", badge: "COMMUNITY" },
      { name: "CANAL", note: "Named area", badge: "COMMUNITY" },
      { name: "EAST / WEST GATE", note: "Named areas", badge: "COMMUNITY" },
      { name: "NETWORK TOWERS", note: "Night only", badge: "COMMUNITY" }
    ],
    atmosphere: [
      { k: "LIGHTING", v: "Day: hazy light, long sightlines. Night: near-total dark, cut by lightning." },
      { k: "WEATHER", v: "Heavy humid fog by day; rain and lightning at night." },
      { k: "THREAT", v: "UESC security and the Anomaly. At night, new enemies hunt runners unseen." }
    ],
    quarantine: {
      quote: "A quarantine operation was initiated here prior to abandonment.",
      src: "BUNGIE / TAUCETI.WORLD EXPLORER: DIRE MARSH",
      badge: "OFFICIAL"
    },
    records: ["dire-marsh", "anomaly", "bio-research", "contagion", "upper-complex", "night-marsh", "bobs"]
  },

  {
    id: "outpost", name: "OUTPOST", num: "03", fileId: "TC4-ZN-03-000",
    blurb: {
      quote: "Outposts were the tip-of-the-spear for Tau Ceti colonization efforts… Everything that followed started here.",
      src: "BUNGIE / TAUCETI.WORLD EXPLORER: OUTPOST",
      badge: "OFFICIAL"
    },
    states: [
      {
        key: "default", label: "AS FOUND", spot: "#263E4B", ink: "#FFFFFF",
        hero: {
          file: "environments/ref-artblast-markham-outpost.jpg", focal: [50, 45], crop: [0, 0, 100, 94],
          alt: "A vast cobalt UESC structure with chartreuse cables, a cyan-lit compound and coral and cyan checker tiles."
        },
        opener: null,
        plates: [
          { file: "environments/ref-artblast-falk-outpost-pinwheel.jpg", alt: "The Pinwheel lander: a cobalt UESC structure with stencilled markings on a white ground.", caption: "PINWHEEL // ART BLAST // MARKINGS NOT CONFIRMED AS LORE NAMES" }
        ],
        livery: ["#1F343C", "#1C2938", "#213C37", "#294D36", "#3F5634", "#101517", "#4A5655"],
        liverySrc: "environments/ref-artblast-markham-outpost.jpg",
        pending: false
      }
    ],
    regions: [
      { name: "PINWHEEL", note: "The base: Command, Destroyed and Drone Wings", badge: "COMMUNITY" },
      { name: "DESTROYED WING", note: "A colony-era mural shows it already damaged", badge: "COMMUNITY" },
      { name: "AIRFIELD", note: "Named area", badge: "COMMUNITY" },
      { name: "FLIGHT CONTROL", note: "Named area", badge: "COMMUNITY" },
      { name: "ORIENTATION", note: "Named area", badge: "COMMUNITY" },
      { name: "DORMITORIES", note: "Housing, per the explorer's staging layout", badge: "COMMUNITY" },
      { name: "PROCESSING", note: "Intake and processing", badge: "COMMUNITY" }
    ],
    atmosphere: [
      { k: "LIGHTING", v: "Dusk or night under artificial light." },
      { k: "WEATHER", v: "No weather record recovered." },
      { k: "THREAT", v: "UESC patrols and locked rooms; a falling-spark heat cascade hazard." }
    ],
    quarantine: null,
    records: ["outpost", "pinwheel", "uesc", "tau-ceti-iv"]
  },

  {
    id: "cryo-archive", name: "CRYO ARCHIVE", num: "04", fileId: "TC4-ZN-04-000",
    blurb: {
      quote: "the first deck of the UESC Marathon… a labyrinth of cryopods, medical bays, and storage wings",
      src: "BUNGIE / CRYO ARCHIVE OVERVIEW",
      badge: "OFFICIAL"
    },
    states: [
      {
        key: "default", label: "AS FOUND", spot: "#121C7C", ink: "#FFFFFF",
        hero: {
          file: "environments/cryo-archive-05.jpg", focal: [50, 47],
          alt: "Symmetrical cryo-pod racks in deep blue and violet light, with a red laser across the walkway."
        },
        opener: null,
        plates: [
          { file: "environments/cryo-archive-01.jpg", alt: "A red-lit multi-level hall with runners on catwalks under cold white light.", caption: "CRYO ARCHIVE // HALL" },
          { file: "environments/cryo-archive-02.jpg", alt: "A cobalt-blue chamber with pink conduit tentacles and a black studded machine.", caption: "CRYO ARCHIVE // CONDUIT CHAMBER" },
          { file: "environments/cryo-archive-04.jpg", alt: "A crimson room of red conduit coils and blue floor mats.", caption: "CRYO ARCHIVE // COIL ROOM" },
          { file: "environments/ref-artblast-saleemi-cryo.jpg", alt: "A frosted cobalt interior with icicles and crashed pods marked 02.", caption: "CRYO ARCHIVE // FROST // ART BLAST" }
        ],
        livery: ["#121C7B", "#312490", "#6F209F", "#92095A", "#0C4F89", "#040430", "#8285DA"],
        liverySrc: "environments/cryo-archive-05.jpg",
        pending: false
      }
    ],
    regions: [
      { name: "CONTROL", note: "The central hub of six interconnected wings", badge: "COMMUNITY" },
      { name: "CARGO", note: "Wing", badge: "COMMUNITY" },
      { name: "BIOSTOCK", note: "Wing", badge: "COMMUNITY" },
      { name: "INDEX", note: "Wing", badge: "COMMUNITY" },
      { name: "PRESERVATION", note: "Wing", badge: "COMMUNITY" },
      { name: "REVIVAL", note: "Wing", badge: "COMMUNITY" },
      { name: "STEERAGE", note: "Wing", badge: "COMMUNITY" },
      { name: "PANOPTICON", note: "A presence watches from deep inside it", badge: "OFFICIAL" },
      { name: "TRANQUILITY", note: "Derelict, dormant sub-area", badge: "COMMUNITY" },
      { name: "COLD STORAGE", note: "Sub-area", badge: "COMMUNITY" },
      { name: "VAULTS 1–7", note: "Frozen vaults of loot and secrets", badge: "OFFICIAL" }
    ],
    atmosphere: [
      { k: "LIGHTING", v: "Cold interior light in ultramarine and indigo." },
      { k: "WEATHER", v: "Frost and drifting snow particles inside the deck." },
      { k: "THREAT", v: "UESC security, a toxic room, and a ship that resists entry." }
    ],
    quarantine: null,
    records: ["cryo-archive", "uesc-marathon", "vaults", "panopticon", "compiler", "subject01"]
  }
];
