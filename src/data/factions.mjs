// Faction records. Schema: src/data/SCHEMA.md.
// Sources: docs/research/05-runners-factions.md (§3, §4), 06 §1, DESIGN-SPEC §3.2, §4.5, §6.1.
// Faction overview text is the fandom wiki's transcription of the in-game Faction screen [COMMUNITY].
// Handler names are [COMMUNITY] except _Gantry, whom Bungie names as MIDA's agent [OFFICIAL].

const WIKI = 'FANDOM WIKI';

export default [
  {
    id: 'cyberacme', name: 'CYBERACME', short: 'CYAC', fullName: 'CyberAcme Systems, Inc.', fileId: 'TC4-FX-01-000',
    opposing: false,
    spot: '#163EBB', ink: '#FFFFFF',
    agent: { name: 'ONI', badge: 'COMMUNITY', file: 'factions/ref-wiki-agent-cyberacme.png', alt: 'CyberAcme agent ONI: a woman made of glowing green-to-cyan data strands with a pixel-mosaic mask over the eyes, beside a vertical CYBERACME tab.' },
    icon: { file: 'factions/ref-wiki-logo-cyberacme.png', alt: 'CyberAcme logo: a solid disc with its lower-right quadrant cut out and a small lobe in the notch, white on black.' },
    plate: null,
    plates: [],
    dossier: [
      { title: 'WHAT IT IS', body: "An AI-architecture, data and cybersecurity megacorp whose systems powered the Marathon's AI suite. Its agent, ONI, is installed in every runner shell and carries data across shell deaths.", badge: 'COMMUNITY', src: `${WIKI} / CYBERACME (IN-GAME TEXT)` },
      { title: 'WHAT IT WANTS', body: 'To learn what happened to the New Cascadia colony.', badge: 'COMMUNITY', src: `${WIKI} / CYBERACME (IN-GAME TEXT)` },
      { title: 'WHAT IT TRADES', body: 'Runner Essentials: vault space, inventory and cooldown upgrades. Its liaison contracts unlock the other five factions.', badge: 'COMMUNITY', src: `${WIKI} / CYBERACME (IN-GAME TEXT)` }
    ],
    quote: { quote: 'fiscal season is over and your credits and equipment have been used as payment for your outstanding balance… you have been reset', src: 'BUNGIE / NIGHTFALL REFRESH (ONI)', badge: 'OFFICIAL' }
  },
  {
    id: 'nucaloric', name: 'NUCALORIC', short: 'NUCAL', fullName: 'NuCaloric Agricultural', fileId: 'TC4-FX-02-000',
    opposing: false,
    spot: '#E21E5F', ink: '#FFFFFF',
    agent: { name: 'GAIUS', badge: 'COMMUNITY', file: 'factions/ref-wiki-agent-nucaloric.png', alt: 'NuCaloric agent GAIUS: glossy hot-pink and red candy-coloured vertical tiles, beside a vertical NUCALORIC tab.' },
    icon: { file: 'factions/ref-wiki-logo-nucaloric.png', alt: 'NuCaloric logo: a squared lowercase nu in a monoline stroke, white on black.' },
    plate: { file: 'factions/nucaloric-187-ad-yt.jpg', alt: 'NuCaloric in-world ad: a magenta NuCaloric 187 wordmark and a white and magenta food-pouch render labelled BURGER 2X on a white field.', caption: 'NUCALORIC IN-WORLD AD' },
    plates: [],
    dossier: [
      { title: 'WHAT IT IS', body: "A consumer and food megacorp founded by Gus Moraine that rose through famine philanthropy in the 2360s and came to dominate consumer goods across Sol. As an original Marathon sponsor that supplied the ship's civilian goods, it holds a legal stake in the colony.", badge: 'COMMUNITY', src: `${WIKI} / NUCALORIC (IN-GAME TEXT)` },
      { title: 'WHAT IT WANTS', body: "Its profile says it prefers gathering data to open confrontation. Press coverage reads its agent's motives as askew and suggests the company knows more about the colony's fall than it says.", badge: 'REPORTED', src: 'GAMEREACTOR / FACTIONS DEEP DIVE' },
      { title: 'WHAT IT TRADES', body: 'Health and safety: shields, patch kits and regeneration.', badge: 'COMMUNITY', src: `${WIKI} / NUCALORIC (IN-GAME TEXT)` }
    ],
    quote: null
  },
  {
    id: 'traxus', name: 'TRAXUS', short: 'TRAXUS', fullName: 'Traxus OffWorld Industries', fileId: 'TC4-FX-03-000',
    opposing: false,
    spot: '#994110', ink: '#FFFFFF',
    agent: { name: 'VULCAN', badge: 'COMMUNITY', file: 'factions/ref-wiki-agent-traxus.png', alt: 'Traxus agent VULCAN: an orange glossy synthetic face on black with a pixel TRAXUS mark, beside a vertical TRAXUS tab.' },
    icon: { file: 'factions/ref-wiki-logo-traxus.png', alt: 'Traxus logo: a heavy bar over a roof-like chevron and a central stem, white on black.' },
    plate: null,
    plates: [],
    dossier: [
      { title: 'WHAT IT IS', body: 'An industrial, tech and space-mining megacorp, described in-game as the strongest private company in human history and second only to the UESC. It had a key role in developing the Marathon ship.', badge: 'COMMUNITY', src: `${WIKI} / TRAXUS (IN-GAME TEXT)` },
      { title: 'WHAT IT WANTS', body: 'It claims reacquisition rights to Marathon technology. It has not made public that it uses runners directly against UESC forces.', badge: 'COMMUNITY', src: `${WIKI} / TRAXUS (IN-GAME TEXT)` },
      { title: 'WHAT IT TRADES', body: 'Weapons and mods.', badge: 'COMMUNITY', src: `${WIKI} / TRAXUS (IN-GAME TEXT)` }
    ],
    quote: { quote: 'Traxus operates beyond scale', src: 'BUNGIE / UPDATE 1.1 PATCH NOTES', badge: 'OFFICIAL' }
  },
  {
    id: 'mida', name: 'MIDA', short: 'MIDA', fullName: 'MIDA', fileId: 'TC4-FX-04-000',
    opposing: false,
    spot: '#1E5880', ink: '#FFFFFF',
    agent: { name: '_GANTRY', badge: 'OFFICIAL', file: 'factions/ref-wiki-agent-mida.png', alt: 'MIDA agent _Gantry: a face scrawled with white marker over cobalt and orange graffiti, with pale green eyes, beside a vertical MIDA tab.' },
    icon: { file: 'factions/ref-wiki-logo-mida.png', alt: 'MIDA logo: four thick diagonal bars forming an X, the upper V closed by a concave arc, white on black.' },
    plate: { file: 'factions/ref-site-character-gantry-mida.png', alt: '_Gantry render: a white-marker face with pale green eyes, cobalt and orange graffiti and ochre hang-tags, rim-lit violet on black.', caption: 'MARATHONTHEGAME.COM // CHARACTER RENDER' },
    plates: [],
    dossier: [
      { title: 'WHAT IT IS', body: 'Anarchist revolutionaries who oppose UESC and corporate control of Mars. Their grievances predate the Marathon launch.', badge: 'COMMUNITY', src: `${WIKI} / MIDA (IN-GAME TEXT)` },
      { title: 'WHAT IT WANTS', body: 'Its profile frames the cause as rekindling old fires to burn away a world it sees as stagnant and corrupt.', badge: 'COMMUNITY', src: `${WIKI} / MIDA (IN-GAME TEXT)` },
      { title: 'WHAT IT TRADES', body: 'Fast and explosive gear: grenades, sabotage tools and malware.', badge: 'COMMUNITY', src: `${WIKI} / MIDA (IN-GAME TEXT)` }
    ],
    quote: { quote: 'MIDA is… not your friend.', src: `${WIKI} / MIDA (IN-GAME VO)`, badge: 'COMMUNITY' }
  },
  {
    id: 'arachne', name: 'ARACHNE', short: 'ARACHNE', fullName: 'Arachne', fileId: 'TC4-FX-05-000',
    opposing: false,
    spot: '#7D0512', ink: '#FFFFFF',
    agent: { name: 'CHARTER', badge: 'COMMUNITY', file: 'factions/ref-wiki-agent-arachne.png', alt: 'Arachne agent CHARTER: a tall red mitre headdress, red glowing eyes and red, black and white engraving, beside a vertical ARACHNE tab.' },
    icon: { file: 'factions/ref-wiki-logo-arachne.png', alt: 'Arachne logo: a top bar with three hanging hook-tipped legs, white on black.' },
    plate: null,
    plates: [],
    dossier: [
      { title: 'WHAT IT IS', body: 'A registered 784s(g) spiritual group: a death cult that treats sleep, cryo and death as journeys toward salvation and practises ritual combat.', badge: 'COMMUNITY', src: `${WIKI} / ARACHNE (IN-GAME TEXT)` },
      { title: 'WHAT IT WANTS', body: 'Because it counts every death as progress toward salvation, it all but deifies runners.', badge: 'COMMUNITY', src: `${WIKI} / ARACHNE (IN-GAME TEXT)` },
      { title: 'WHAT IT TRADES', body: 'PvP and kill contracts.', badge: 'COMMUNITY', src: `${WIKI} / ARACHNE (IN-GAME TEXT)` }
    ],
    quote: { quote: "Remark: The source of ARACHNE's considerable wealth is unknown.", src: `${WIKI} / ARACHNE (IN-GAME TEXT)`, badge: 'COMMUNITY' }
  },
  {
    id: 'sekiguchi', name: 'SEKIGUCHI', short: 'SEKGEN', fullName: 'Sekiguchi Genetics', fileId: 'TC4-FX-06-000',
    opposing: false,
    spot: '#E6E2DA', ink: '#000000',
    agent: { name: 'NONA', badge: 'COMMUNITY', file: 'factions/ref-wiki-agent-sekiguchi.png', alt: 'Sekiguchi agent NONA: a pearl-white, insect-like porcelain form with a red eye and green-tipped claws, beside a vertical SEKIGUCHI tab.' },
    icon: { file: 'factions/ref-wiki-logo-sekiguchi.png', alt: 'Sekiguchi logo: stepped pixel squares cascading into a down-pointing arrowhead, white on black.' },
    plate: { file: 'factions/sekiguchi-shirt-merch.jpg', alt: 'Official Sekiguchi merch: a black tee with a pale-green silkworm graphic on a light grey field, with a lime vertical MARATHON band.', caption: 'OFFICIAL MERCH // SEKIGUCHI SHIRT' },
    plates: [],
    dossier: [
      { title: 'WHAT IT IS', body: "A maker of biocybernetic shells. Bungie's copy describes a Sekiguchi Genetics shell-weaving process and the WEAVEworms that create runner bodies.", badge: 'OFFICIAL', src: "BUNGIE / COLLECTOR'S EDITION; SEASON 2 OVERVIEW" },
      { title: 'WHAT IT WANTS', body: 'Its in-game ad copy sells second-body experiences built for natural neural housing and comfort of movement, thought and emotion. Its WeaveWorm and Neural Sync technologies are trademarked.', badge: 'COMMUNITY', src: `${WIKI} / SEKIGUCHI (IN-GAME AD COPY)` },
      { title: 'WHAT IT TRADES', body: 'Biological upgrades: cooldowns, regeneration and cores.', badge: 'COMMUNITY', src: `${WIKI} / SEKIGUCHI (IN-GAME TEXT)` }
    ],
    quote: { quote: 'encrypted neural locks to ensure your life in your new shell remains yours.', src: `${WIKI} / SEKIGUCHI (IN-GAME AD COPY)`, badge: 'COMMUNITY' }
  },
  {
    id: 'uesc', name: 'UESC', short: 'UESC', fullName: 'Unified Earth Space Council', fileId: 'TC4-FX-07-000',
    opposing: true,
    spot: '#0D162D', ink: '#FFFFFF',
    agent: null,
    icon: null,
    plate: { file: 'factions/uesc-speaker-towers.jpg', alt: 'A huge blue UESC-branded speaker tower and stacked lime crates in a pale, foggy forest.', caption: 'OPPOSING FORCE' },
    plates: [
      { file: 'factions/uesc-bombardier-drone.jpg', alt: 'A red and white UESC Bombardier Drone over a blue UESC block in a daylight forest.', caption: 'UESC BOMBARDIER DRONE // SEASON 1 FINALE' },
      { file: 'environments/uesc-tick-cordon.jpg', alt: 'The UESC Tick Cordon area: a white and blue runner aiming in front of acid-yellow walls and red laser fences.', caption: 'UESC TICK CORDON // SEASON 1 FINALE' }
    ],
    dossier: [
      { title: 'WHAT IT IS', body: 'The Unified Earth Space Council, whose security forces hold Tau Ceti IV as a restricted zone and stand against runners. It is not one of the six competing factions.', badge: 'OFFICIAL', src: 'BUNGIE / STEAM STORE; MARATHONTHEGAME.COM' },
      { title: 'WHAT IT WANTS', body: 'In Season 2, Bungie says, it is tightening the lockdown on Tau Ceti IV to protect secrets it would rather keep hidden.', badge: 'OFFICIAL', src: 'BUNGIE / WELCOME TO SEASON 2' },
      { title: 'WHAT IT TRADES', body: 'Nothing with runners. Its field forces run from recruits and assault troopers to CMDR minibosses, drones, turrets and Warden bosses.', badge: 'COMMUNITY', src: `${WIKI} / PVE` }
    ],
    quote: { quote: 'hostile UESC security forces', src: 'BUNGIE / STEAM STORE', badge: 'OFFICIAL' }
  }
];
