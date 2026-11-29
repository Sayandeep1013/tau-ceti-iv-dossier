// Shell records, in roster order. Schema: src/data/SCHEMA.md.
// Sources: docs/research/05-runners-factions.md (§1, §2), DESIGN-SPEC §3.2, §3.8, §6.2, §6.3.
// Kit names: fandom wiki transcriptions of in-game text [COMMUNITY] unless Bungie published them [OFFICIAL].

const WIKI = 'FANDOM WIKI / RUNNERS';
const DEV = 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS';

export default [
  {
    id: 'destroyer', name: 'DESTROYER', fileId: 'TC4-SH-01-000',
    frame: false,
    pending: false,
    archetype: 'COMBAT SPECIALIST',
    tagline: { quote: 'Initiating consciousness transfer to DESTROYER SHELL. ///// ARCHETYPE: COMBAT SPECIALIST', src: 'BUNGIE / DESTROYER CINEMATIC', badge: 'OFFICIAL' },
    spot: '#0A1F6F', ink: '#FFFFFF',
    hero: { file: 'runners/destroyer-runner-blog-01.jpg', focal: [67, 15], alt: 'Destroyer shell in orange-red armour, thrusters firing mid-air as it shoots over a colony rooftop.' },
    bioart: { file: 'runners/ref-wiki-bioart-destroyer.png', alt: 'Destroyer biography art under a scan overlay: bulky white armour, a wraparound red visor band, a cyan crown glyph and a forearm plate with a 2x2 glyph grid.' },
    captures: [
      { file: 'runners/destroyer-ranked-skin-01.jpg', alt: 'Destroyer in the Season 1 Ranked reward style: white armour, a cyan visor and blue glowing hands, firing an SMG in a dark red interior.', caption: 'SEASON 1 RANKED REWARD STYLE' },
      { file: 'runners/destroyer-symbiosis-art.jpg', alt: 'Destroyer in a violet and red armour set with a glowing dot-matrix chest panel, against a pink-lilac haze.', caption: 'SYMBIOSIS ART' }
    ],
    idConfidence: 'confirmed',
    threat: { quote: 'Advanced weapons systems, a personal defense barricade, and increased movement abilities…', src: `${WIKI}: COMBAT SPECIALIST (IN-GAME TEXT)`, badge: 'COMMUNITY', fileRef: 'rnnr.dstryr.fileID55430c_p496' },
    kit: [
      { k: 'PRIME', v: 'Search and Destroy', badge: 'COMMUNITY' },
      { k: 'TACTICAL', v: 'Riot Barricade', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'Thruster', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'Tactical Sprint', badge: 'COMMUNITY' }
    ],
    livery: ['#591E0C', '#202E41', '#344E60', '#6B4F23', '#7A0D16', '#060607', '#9B6C68'], liverySrc: 'runners/destroyer-runner-blog-01.jpg',
    motif: 'destroyer'
  },
  {
    id: 'assassin', name: 'ASSASSIN', fileId: 'TC4-SH-02-000',
    frame: false,
    pending: false,
    archetype: 'SHADOW AGENT',
    tagline: { quote: 'Neural sync initiated with ASSASSIN SHELL. /// ARCHETYPE: SHADOW AGENT', src: 'BUNGIE / ASSASSIN CINEMATIC', badge: 'OFFICIAL' },
    spot: '#062EA7', ink: '#FFFFFF',
    hero: { file: 'runners/assassin-runner-blog-02.jpg', focal: [30, 30], alt: 'A hooded shell, identified visually as the Assassin, half-hidden in magenta smoke inside a dark red-violet interior.' },
    bioart: { file: 'runners/ref-wiki-bioart-assassin.png', alt: 'Assassin biography art under a scan overlay: a deep hood over a pale synthetic face with one red pinpoint eye, on an ultramarine wash with pink bars.' },
    captures: [
      { file: 'keyart/reveal-keyart-16x9.jpg', alt: 'Panel from the Gameplay Reveal key art: a hooded runner, read as the Assassin, shot from a low angle.', caption: 'GAMEPLAY REVEAL KEY ART // ASSASSIN PANEL', crop: [25, 0, 71, 53] }
    ],
    idConfidence: '~85%',
    threat: { quote: '…The ability to move undetected makes Assassins valued allies and lethal enemies.', src: `${WIKI}: SHADOW AGENT (IN-GAME TEXT)`, badge: 'COMMUNITY', fileRef: 'rnnr.assn' },
    kit: [
      { k: 'PRIME', v: 'Smoke Screen', badge: 'COMMUNITY' },
      { k: 'TACTICAL', v: 'Active Camo', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'Shadow Dive', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'Shroud', badge: 'COMMUNITY' }
    ],
    // §3.8: only 4 hue bins were measured for this hero, so 6 swatches, not 7.
    livery: ['#4D0837', '#3C021B', '#4A0150', '#352053', '#1C010F', '#700D48'], liverySrc: 'runners/assassin-runner-blog-02.jpg',
    motif: 'assassin'
  },
  {
    id: 'recon', name: 'RECON', fileId: 'TC4-SH-03-000',
    frame: false,
    pending: false,
    archetype: 'INTEL SPECIALIST',
    tagline: { quote: "ECHO SYSTEMS TUNED // INTERROGATION SUBSYS ONLINE // YOU CAN RUN, BUT YOU CAN'T HIDE.", src: 'BUNGIE / RECON CINEMATIC', badge: 'OFFICIAL' },
    spot: '#C32F04', ink: '#FFFFFF',
    hero: { file: 'runners/recon-runner-blog-06.jpg', focal: [72, 12], alt: 'A lime-helmeted runner, likely the Recon, in a teal ruined lab, with red tracking squares on the floor.' },
    bioart: { file: 'runners/ref-wiki-bioart-recon.png', alt: 'Recon biography art under a scan overlay: a profile view with a large smoked red visor dome and a green X glyph on the glove, on an orange-red wash.' },
    captures: [
      { file: 'runners/recon-cinematic-yt.jpg', alt: 'Recon Shell Cinematic thumbnail: a helmet silhouette with a red visor line on hot red-pink, with lime MARATHON RECON type.', caption: 'RECON SHELL CINEMATIC // THUMBNAIL' }
    ],
    idConfidence: '~75%',
    // No threat-eval bio text for Recon in research/05.
    threat: { quote: null, body: 'No threat-eval excerpt is on file; Bungie describes Recon shells as specialists in identifying threats and tracking movement with echo pulses, tracker drones and holographic footstep trails.', src: DEV, badge: 'OFFICIAL', fileRef: null },
    kit: [
      { k: 'PRIME', v: 'Echo Pulse', badge: 'COMMUNITY' },
      { k: 'TACTICAL', v: 'Tracker Drone', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'Interrogation', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'Stalker Protocol', badge: 'COMMUNITY' }
    ],
    livery: ['#2B635F', '#256163', '#1D3E0C', '#9F4D3D', '#1E452B', '#030504', '#64A8A4'], liverySrc: 'runners/recon-runner-blog-06.jpg',
    motif: 'recon'
  },
  {
    id: 'vandal', name: 'VANDAL', fileId: 'TC4-SH-04-000',
    frame: false,
    pending: false,
    archetype: 'COMBAT ANARCHIST',
    tagline: { quote: 'VANDAL SHELL // COMBAT ANARCHIST — CYBERNETICS TUNED, READY TO RUN', src: 'BUNGIE / VANDAL CINEMATIC', badge: 'OFFICIAL' },
    spot: '#224259', ink: '#FFFFFF',
    hero: { file: 'runners/vandal-runner-blog-03.jpg', focal: [63, 55], alt: 'Vandal shell, with white blunt-fringe hair, a white jacket and pink and cobalt cuffs, firing its arm knockback cannon point-blank at a downed runner in a blue lab corridor.' },
    bioart: { file: 'runners/ref-wiki-bioart-vandal.png', alt: 'Vandal biography art under a scan overlay: white blunt-fringe hair, magenta square pupils, a violet X over a cobalt lip and black comm blocks on each side of the head.' },
    captures: [
      { file: 'runners/vandal-cinematic-yt.jpg', alt: 'Vandal Shell Cinematic thumbnail: a pale masked Vandal with a red glowing fist on pale blue-grey, with white VANDAL type and a lime pixel border.', caption: 'VANDAL SHELL CINEMATIC // THUMBNAIL' },
      { file: 'runners/ref-devinsights-vandal-loadout-ui.png', alt: 'Vandal loadout screen: a grey wireframe body, a stat column from Heat Capacity to Ping Duration, and item tiles coded by rarity colour.', caption: 'DEV INSIGHTS // LOADOUT SCREEN' }
    ],
    idConfidence: 'confirmed',
    // No threat-eval bio text for Vandal in research/05.
    threat: { quote: null, body: 'No threat-eval excerpt is on file; Bungie describes Vandal shells as crossing ground at high speed and using advanced movement and a knockback cannon to disrupt combat.', src: DEV, badge: 'OFFICIAL', fileRef: null },
    kit: [
      { k: 'PRIME', v: 'Amplify', badge: 'COMMUNITY' },
      { k: 'TACTICAL', v: 'Disrupt Cannon', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'Microjets', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'Power Slide', badge: 'COMMUNITY' }
    ],
    livery: ['#193076', '#52428D', '#41A4E5', '#C562A0', '#744186', '#080F32', '#5A84CD'], liverySrc: 'runners/vandal-runner-blog-03.jpg',
    motif: 'vandal'
  },
  {
    id: 'thief', name: 'THIEF', fileId: 'TC4-SH-05-000',
    frame: false,
    pending: false,
    archetype: 'COVERT ACQUISITIONS',
    // Bungie's post text misspells ACQUISITIONS; the original typo is kept.
    tagline: { quote: 'THIEF SHELL /// ARCHETYPE: COVERT ACQUISTIONS', src: 'BUNGIE / THIEF CINEMATIC', badge: 'OFFICIAL' },
    spot: '#A3CF67', ink: '#000000',
    hero: { file: 'runners/thief-runner-blog-05.jpg', focal: [68, 33], alt: 'Thief shell in a white padded hood and suit, crouched with a handheld controller piloting a small blue drone, in a grey and yellow facility under light rain.' },
    bioart: { file: 'runners/ref-wiki-bioart-thief.png', alt: 'Thief biography art under a scan overlay: a female synthetic face in a white padded hood with ink marks on the cheek, on a sage-grey wash.' },
    captures: [
      { file: 'runners/thief-collectors-statue-01.jpg', alt: "Collector's Edition Thief statue, close-up of the face: a black bob haircut, facial tattoos and a white padded hood on a white background.", caption: "COLLECTOR'S EDITION STATUE // FACE" },
      { file: 'runners/thief-collectors-statue-02.jpg', alt: "Collector's Edition Thief statue, full figure: the white and black suit crouched on a marsh-grass base against a white backdrop.", caption: "COLLECTOR'S EDITION STATUE // FULL FIGURE" },
      { file: 'runners/thief-cinematic-yt.jpg', alt: 'Thief Shell Cinematic thumbnail: a white Thief crouched on a green dome in an acid-green facility, with white MARATHON THIEF type.', caption: 'THIEF SHELL CINEMATIC // THUMBNAIL' }
    ],
    idConfidence: 'confirmed',
    // No threat-eval bio text for Thief in research/05.
    threat: { quote: null, body: 'No threat-eval excerpt is on file; Bungie describes Thief shells as using enhanced visors and a piloted drone to find and take loot, then a grapple to press an advantage or escape.', src: DEV, badge: 'OFFICIAL', fileRef: null },
    kit: [
      { k: 'PRIME', v: 'Pickpocket Drone', badge: 'COMMUNITY' },
      { k: 'TACTICAL', v: 'Grapple Device', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'X-Ray Visor', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'The Finer Things', badge: 'COMMUNITY' }
    ],
    livery: ['#2F3665', '#8B8737', '#5F6022', '#27253E', '#234655', '#0D0F15', '#A2A6A5'], liverySrc: 'runners/thief-runner-blog-05.jpg',
    motif: 'thief'
  },
  {
    id: 'triage', name: 'TRIAGE', fileId: 'TC4-SH-06-000',
    frame: false,
    pending: false,
    archetype: 'FIELD MEDIC',
    tagline: { quote: 'TRIAGE SHELL // FIELD MEDIC — SURVIVAL IS VIOLENCE', src: 'BUNGIE / TRIAGE CINEMATIC', badge: 'OFFICIAL' },
    spot: '#66AA4E', ink: '#000000',
    hero: { file: 'runners/triage-runner-blog-04.jpg', focal: [30, 30], alt: 'Triage shell in teal and black, with a split purple and white face and green eyes, directing its twin-cube Med-Drone over a downed runner.' },
    bioart: { file: 'runners/ref-wiki-bioart-triage.png', alt: 'Triage biography art under a scan overlay: a white faceted split mask, green eye lights, a red cross module on the temple and a yellow coiled tube.' },
    captures: [
      { file: 'runners/triage-cinematic-yt.jpg', alt: 'Triage Shell Cinematic thumbnail: Triage with glowing blue med-drones in a dark corridor, with white MARATHON TRIAGE type.', caption: 'TRIAGE SHELL CINEMATIC // THUMBNAIL' }
    ],
    idConfidence: '~95%',
    threat: { quote: '…Mend health and shields and even reboot crewmates at a distance to survive and fight again and again.', src: `${WIKI}: FIELD MEDIC (IN-GAME TEXT)`, badge: 'COMMUNITY', fileRef: 'rnnr.trge' },
    kit: [
      // Reboot+ and Med-Drone also appear in Bungie patch notes (05 §1).
      { k: 'PRIME', v: 'Reboot+', badge: 'OFFICIAL' },
      { k: 'TACTICAL', v: 'Med-Drone', badge: 'OFFICIAL' },
      { k: 'TRAIT', v: 'Shareware.exe', badge: 'COMMUNITY' },
      { k: 'TRAIT', v: 'Battery Overcharge', badge: 'COMMUNITY' }
    ],
    livery: ['#425513', '#213A76', '#0F979E', '#4E432C', '#0F6E68', '#0F110D', '#9AA9B8'], liverySrc: 'runners/triage-runner-blog-04.jpg',
    motif: 'triage'
  },
  {
    id: 'sentinel', name: 'SENTINEL', fileId: 'TC4-SH-07-000',
    frame: false,
    pending: false,
    archetype: 'DEFENSIVE STRATEGIST',
    tagline: { quote: 'SENTINEL SHELL // DEFENSIVE STRATEGIST — ZONE CONTROL TECH PREPPED, PRIMED, AND READY', src: 'BUNGIE / SENTINEL CINEMATIC', badge: 'OFFICIAL' },
    spot: '#5C0415', ink: '#FFFFFF',
    hero: { file: 'runners/sentinel-s2-media-03.jpg', focal: [63, 20], alt: 'Sentinel shell in a red and black pixel-camo helmet and armour, aiming beside a huge stencilled 08 on a pastel violet-blue wall.' },
    bioart: { file: 'runners/ref-wiki-bioart-sentinel.png', alt: 'Sentinel biography art under a scan overlay: a red camo-blotched helmet marked 0/2 and a backpack column of pink chip glyphs, on a red and violet wash.' },
    captures: [
      { file: 'runners/sentinel-cinematic-yt.jpg', alt: 'Sentinel Shell Cinematic thumbnail: a dark armoured Sentinel beside a lime vertical MARATHON SENTINEL title block on red.', caption: 'SENTINEL SHELL CINEMATIC // THUMBNAIL' },
      { file: 'ui/press-s2-shell-select-sentinel.jpg', alt: 'Shell Select screen with Sentinel: a render of the red camo helmet, the ability list and an ACCESS CRADLE button.', caption: 'SEASON 2 PRESS // SHELL SELECT' }
    ],
    idConfidence: 'confirmed',
    threat: { quote: "…Every gadget in a Sentinel's arsenal is tuned to control encounters.", src: `${WIKI}: DEFENSIVE STRATEGIST (IN-GAME TEXT)`, badge: 'COMMUNITY', fileRef: 'rnnr.sntnl' },
    kit: [
      // Bungie published the Sentinel kit in its Season 2 post (05 §2.8).
      { k: 'PRIME', v: 'Defender System', badge: 'OFFICIAL' },
      { k: 'TACTICAL', v: 'Snare Mine', badge: 'OFFICIAL' },
      { k: 'TRAIT', v: 'Prey Tracker', badge: 'OFFICIAL' },
      { k: 'PASSIVE', v: 'Castle Doctrine', badge: 'OFFICIAL' }
    ],
    livery: ['#344588', '#642E54', '#581C2A', '#7E4E92', '#5C4E97', '#190D18', '#A3A9D8'], liverySrc: 'runners/sentinel-s2-media-03.jpg',
    motif: 'sentinel'
  },
  {
    id: 'bishop', name: 'BISHOP', fileId: 'TC4-SH-08-000',
    frame: false,
    pending: true,
    archetype: 'HUNTER KILLER',
    tagline: { quote: 'BISHOP SHELL // HUNTER KILLER — STRIKE ONCE, STRIKE FAST', src: 'BUNGIE / BISHOP CINEMATIC', badge: 'OFFICIAL' },
    spot: '#712028', ink: '#FFFFFF',
    hero: null,
    splash: { file: 'runners/ref-wiki-bishop-splash.jpg', alt: 'Bishop splash art: a red armoured shell with kabuto-like fins and a 99 marking, beside a +BISHOP+ serif wordmark and HUD microtype.' },
    bioart: { file: 'runners/ref-wiki-bishop-portrait.png', alt: 'Bishop portrait crop: red and white armour with fins and a 99 marking.' },
    captures: [
      { file: 'runners/bishop-cinematic-yt.jpg', alt: 'Bishop Shell Cinematic thumbnail: the Bishop shell in red and white angular armour with a glowing head on pale grey, with a lime MARATHON BISHOP block.', caption: 'BISHOP SHELL CINEMATIC // THUMBNAIL' }
    ],
    idConfidence: 'official splash',
    // No threat-eval bio text for Bishop: the shell ships with Symbiosis (2026-12-08).
    threat: { quote: null, body: 'No threat-eval excerpt is on file; Bungie describes Bishop as a fast, surgical hunter-killer built around speed, surprise and heavy bursts of melee damage.', src: 'BUNGIE / SYMBIOSIS REVEAL', badge: 'OFFICIAL', fileRef: null },
    kit: [
      { k: 'PRIME', v: 'NOT REVEALED', badge: 'DATA PENDING' },
      { k: 'TACTICAL', v: 'NOT REVEALED', badge: 'DATA PENDING' },
      { k: 'TRAIT', v: 'NOT REVEALED', badge: 'DATA PENDING' }
    ],
    livery: ['#6A1F28', '#4A389A', '#5A2B4C', '#7A1F1D', '#5C6AB0', '#261C20', '#C3A5C3'], liverySrc: 'runners/ref-wiki-bishop-splash.jpg',
    motif: 'bishop'
  },
  {
    id: 'rook', name: 'ROOK', fileId: 'TC4-SH-09-000',
    frame: true,
    pending: false,
    archetype: 'SCAVENGER',
    tagline: { quote: 'ROOK ONLINE // ARCHETYPE: SCAVENGER', src: 'BUNGIE / ROOK CINEMATIC', badge: 'OFFICIAL' },
    spot: '#162561', ink: '#FFFFFF',
    hero: { file: 'runners/rook-runner-blog-07.jpg', focal: [45, 22], alt: 'A black and acid-yellow armoured scavenger, identified visually as the Rook, with a pale dome helmet, sitting on a heap of looted blue cases.' },
    bioart: { file: 'runners/ref-wiki-bioart-rook.png', alt: 'Rook biography art under a scan overlay: an egg-headed mannequin robot with a cross-shaped visor and a collage of stencilled labels, in glitch mosaic.' },
    captures: [
      { file: 'motion-refs/2026-rook-cinematic-Nertr9Lt9Ic.jpg', alt: 'Rook Cinematic thumbnail: the Rook on a pale rock with a crow under a pink sun, with a ROOK title block.', caption: 'ROOK CINEMATIC // THUMBNAIL' }
    ],
    idConfidence: '~97%',
    // No threat-eval bio text for Rook in research/05.
    threat: { quote: null, body: 'No threat-eval excerpt is on file; Bungie describes the Rook as a frame for scavenger mode that drops solo into a match in progress, with no loadout and nothing at risk.', src: DEV, badge: 'OFFICIAL', fileRef: null },
    kit: [
      { k: 'PRIME', v: 'Recuperation', badge: 'COMMUNITY' },
      { k: 'TACTICAL', v: 'Signal Mask', badge: 'COMMUNITY' },
      { k: 'LOADOUT', v: 'Mercy Kit (on spawn)', badge: 'OFFICIAL' }
    ],
    livery: ['#006471', '#212B4E', '#007268', '#769022', '#302776', '#07090D', '#00A0AC'], liverySrc: 'runners/rook-runner-blog-07.jpg',
    motif: 'rook'
  }
];
