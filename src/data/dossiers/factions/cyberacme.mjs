// CyberAcme dossier. Contract: src/data/dossiers/SCHEMA.md.
// Images opened and pinned: factions/ref-wiki-agent-cyberacme.png (uncropped), ui/press-s2-vault-loadout-matter-converter.jpg
// (crop 44,4,98,98; replaces the animated faction-screen GIF, which the build cannot size), misc/reveal-cinematic-03.jpg
// (crop 20,0,80,80), ui/fiu-lobby-main-menu-season2.png (crop 0,20,40,60). Palette hexes from tools/measure/dominant.py (full frame and sub-boxes noted per group).
// Web sources opened for this file: playstation.com runner's guide, Gamereactor factions deep dive (2026-03-16),
// PCGamesN factions guide (2026-02-04). C.A.R.R.I., Symbiosis and Expedition lines rest on research 05 §3.2 / 06 timeline.
const SCREEN = 'BUNGIE / IN-GAME FACTION SCREEN (FONTS IN USE CAPTURE)';
const GUIDE = 'BUNGIE / PLAYSTATION.COM RUNNER\'S GUIDE';
const WIKI = 'FANDOM WIKI / CYBERACME (IN-GAME TEXT)';
const GR = 'GAMEREACTOR / 2026-03-16';
const PCG = 'PCGAMESN / 2026-02-04';

export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'The one employer already built into the hardware. Bungie\'s guide says most runner shells carry a version of its ONI technology, and its own interface text apologises to the runner when a system refuses a request.',
    src: `${GUIDE}; BUNGIE / SEASON 2 PRESS KIT (VAULT SCREEN)`,
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'style',
      title: 'ONI, CHANNEL PORTRAIT',
      kicker: 'AGENT STRIP // 317 X 1012 // UNCROPPED',
      image: {
        file: 'factions/ref-wiki-agent-cyberacme.png',
        alt: 'Tall portrait strip of ONI: a woman\'s face built from vertical green and cyan light strands on a cobalt field, a black pixel-mosaic band across the brow and eyes, a small orange square at the left temple, white dots down the left edge, and a black vertical tab reading CYBERACME.',
        caption: 'IN-GAME FACTION ART // REHOSTED BY THE FANDOM WIKI'
      },
      pins: [
        { x: 23, y: 26, label: 'TRACKING SQUARE', note: 'A small orange outline square sits over the hair at the left temple. It is the only warm colour in the strip. Just below it, on the brow, a thin white + crosshair is drawn. Both are interface marks laid on the face, as if a camera has acquired it.' },
        { x: 60, y: 34, label: 'MOSAIC EYE BAR', note: 'A band of black and dark green pixel blocks crosses the brow and runs off the right edge. It works like a censor bar or a visor. It hides part of the face without covering the lit eye below it.' },
        { x: 47, y: 42, label: 'IRIS GLINT', note: 'The one visible eye is dark blue, with a white glint built from a few square pixels. The highlight is a graphic stamp, not a reflection of any lamp in the scene.' },
        { x: 7, y: 74.5, label: 'TELEMETRY DOTS', note: 'Small white dots run in short vertical columns down the left edge, with more scattered over the cheek. They read as measurement points, the kind a face-tracking overlay plots.' },
        { x: 35, y: 80, label: 'STRAND HAIR', note: 'Below the jaw the hair turns into straight vertical strands of pale cyan, blue and green. Each strand is brightest at its centre. The lower half of the strip is lit by these strands alone.' },
        { x: 88, y: 72, label: 'VERTICAL TAB', note: 'A black tab carries CYBERACME in heavy white capitals set sideways, reading bottom to top. Its top edge is stepped in pixel blocks, the same steps as the mosaic bar, so the tab seems to grow out of the mask.' }
      ],
      notes: [
        { k: 'LIGHT', v: 'Emission only. No key light, rim light or cast shadow is visible. The face is brighter where the strands are denser, so the agent lights herself.' },
        { k: 'FACE BUILD', v: 'The skin is made of fine horizontal scan lines over the vertical strands, like a display seen up close.' },
        { k: 'MASK', v: 'Pixel blocks for the eyes, a pixel glint, a pixel-stepped tab. The square pixel is the company\'s one repeated shape.' },
        { k: 'COLOUR LOGIC', v: 'Green rises in the face and fringe, cyan falls in the hair, cobalt fills the field. Orange appears once, as a UI mark.' }
      ]
    },
    {
      type: 'brief',
      title: 'THE SYSTEM VOICE',
      kicker: 'TC4-FX-01-000 // OPERATOR PROFILE',
      lede: 'The company already inside the shell',
      paras: [
        {
          text: 'Bungie\'s PlayStation guide calls CyberAcme a leader in operational systems, data analysis and cybersecurity. It adds that most modern runner shells, the reader\'s own included, carry a version of the company\'s ONI technology. The guide pitches the faction at players who manage inventory and economy and plan for the long term. Its upgrades add vault space, heat management and credit bonuses. The archive notes that every other faction sells the runner something, while CyberAcme is already part of the hardware.',
          src: GUIDE,
          badge: 'OFFICIAL'
        },
        {
          text: 'ONI stands for Onboard Navigational Intelligence. Wiki transcriptions of the in-game text name the architecture behind it a "diffuse communal intelligence", and promise no service disruption between shell deaths. The wording is that of a service contract: a runner\'s continuity across deaths is described as uptime, and the company\'s tagline promises that no runner works alone. Read plainly, the runner is never off the network.',
          src: WIKI,
          badge: 'COMMUNITY'
        },
        {
          text: 'The press reads ONI as the game\'s first guide to the other factions. PCGamesN notes a gentle tone that still treats the destruction of the UESC as acceptable. Gamereactor credits CyberAcme with the infrastructure that moves a consciousness into a shell, and says the company profits from it. It describes the contracts as audits of Tau Ceti IV. Taken together, CyberAcme is the company that owns the transfer, the voice and the paperwork.',
          src: `${PCG}; ${GR}`,
          badge: 'REPORTED'
        },
        {
          text: 'The in-game faction screen calls CyberAcme the industry leader in AI and describes ONI as fully integrated runner support. It presents the colony search as a partnership with runners. Bungie\'s own announcements also speak in ONI\'s voice: the October refresh was delivered as a message from ONI. The agent is the face of one company and also the narrator of the game.',
          src: `${SCREEN}; BUNGIE / NIGHTFALL REFRESH AND SYMBIOSIS ROADMAP`,
          badge: 'OFFICIAL'
        }
      ]
    },
    {
      type: 'style',
      title: 'THE APOLOGY CLAUSE',
      kicker: 'VAULT SCREEN // SEASON 2 PRESS CAPTURE',
      image: {
        file: 'ui/press-s2-vault-loadout-matter-converter.jpg',
        crop: [44, 4, 98, 98],
        alt: 'The in-game vault grid on charcoal: a MATTER CONVERTER tooltip in white display capitals over grey mono body text, a VAULT VALUE 30.2K readout and an 80/256 counter above four columns of grey item tiles with coloured corner tags, and a lime chip reading 24K XP at the foot.',
        caption: 'VAULT AND MATTER CONVERTER // IN-GAME // SEASON 2 PRESS KIT'
      },
      pins: [
        { x: 17.8, y: 48.6, label: 'SYSTEM HEADING', note: 'MATTER CONVERTER is set in the wide display capitals the interface uses for system names, over body copy in grey mono. The tooltip explains that destroyed items become energy for the Cradle.' },
        { x: 7, y: 76, label: 'THE APOLOGY', note: 'The last line of the tooltip, in brackets: CyberAcme apologizes for the inconvenience. The company signs a refusal on a screen it does not otherwise brand. It speaks as the operating system, not as a sponsor.' },
        { x: 58, y: 4.5, label: 'VAULT VALUE', note: 'VAULT VALUE 30.2K, with a small coin glyph and an info dot. The runner\'s stored kit is shown as a balance, in the same mono as a bank statement.' },
        { x: 91.5, y: 9.7, label: '80/256', note: 'The vault counter: 80 of 256 slots used. Vault space is one of the things CyberAcme sells, and here it is metered like storage on a plan.' },
        { x: 19.2, y: 93.9, label: 'LIME CHIP', note: 'The selection total sits in the interface lime with black type: 24K XP and an energy count, with a pixel bracket around the icon. Lime is the one saturated colour in the frame.' },
        { x: 49.9, y: 28.2, label: 'CORNER TAGS', note: 'Each tile carries a small coloured tag at top left: yellow, green, blue or violet, the rarity code. Behind some tiles a faint repeated word is printed in ghosted capitals, like a watermark on stock.' }
      ],
      notes: [
        { k: 'FIELD', v: 'Charcoal panels, grey tiles, white type. Apart from the lime chip and the rarity tags, the screen is colourless. ONI\'s cobalt and cyan do not appear here.' },
        { k: 'VOICE', v: 'The only company name on the screen is in the small print. CyberAcme is present as the author of the rules, not as a logo.' },
        { k: 'TYPE', v: 'Two families: wide display capitals for headings, monospace for every number and sentence.' }
      ]
    },
    {
      type: 'spec',
      title: 'REPUTATION LEDGER',
      kicker: 'WHAT IS BILLED // WHAT IS PAID',
      rows: [
        { k: 'EARN 01', v: 'Complete contracts issued by CyberAcme', badge: 'OFFICIAL' },
        { k: 'EARN 02', v: 'Kill UESC forces while holding a CyAc contract', badge: 'OFFICIAL' },
        { k: 'EARN 03', v: 'Deploy on runs', badge: 'OFFICIAL' },
        { k: 'EARN 04', v: 'Exfiltrate successfully', badge: 'OFFICIAL' },
        { k: 'EARN 05', v: 'Switch on TADs', badge: 'OFFICIAL' },
        { k: 'EARN 06', v: 'Switch on Network Towers', badge: 'OFFICIAL' },
        { k: 'EARN 07', v: 'Take part in Intercept events', badge: 'OFFICIAL' },
        { k: 'RANK SCALE', v: 'Seven reputation ranks, a capstone reward at each milestone; the last capstone in a tree is a gold item', badge: 'REPORTED' },
        { k: 'METERED SPACE', v: 'Vault shown at 80/256 slots in a Season 2 press capture', badge: 'OFFICIAL' },
        { k: 'SYSTEM NOTICE', v: 'The Matter Converter tooltip closes with a CyberAcme apology', badge: 'OFFICIAL' },
        { k: 'SIDE CURRENCY', v: 'CyberAcme Commendations, paid out by the C.A.R.R.I. protocol', badge: 'OFFICIAL' },
        { k: 'VOICE ON FILE', v: 'Donnla Hughes, per press cast lists; Bungie\'s own cast list does not assign roles', badge: 'REPORTED' }
      ]
    },
    {
      type: 'notes',
      title: 'PROGRAMS ON FILE',
      kicker: 'MEMOS, PROTOCOLS, PACTS',
      items: [
        { kicker: '2026-04-14', title: 'C.A.R.R.I.', body: 'The CyberAcme Runner Reinforcement Initiative, announced as a new protocol from ONI that rewards runners for cooperating. It pays in CyberAcme Commendations. The name is an acronym built to sound like a person.', src: 'BUNGIE / INTRODUCING C.A.R.R.I.', badge: 'OFFICIAL' },
        { kicker: 'SYMBIOSIS', title: 'Sponsored social space', body: 'The December update announces a social area paid for by CyAc, placed "under ONI\'s watchful eye". The one place where runners stand down is also a company premises under observation.', src: 'BUNGIE / STEAM NEWS: SYMBIOSIS', badge: 'OFFICIAL' },
        { kicker: 'SYMBIOSIS', title: 'Expedition pact', body: 'Bungie frames the permanent PvE mode as a non-aggression pact between runners, brokered by CyberAcme. The company that bills runners for each other\'s deaths is also the one that negotiates the truce.', src: 'BUNGIE / STEAM NEWS: EXPEDITION', badge: 'OFFICIAL' },
        { kicker: 'CONTRACT NAMING', title: 'CyAc Guidance', body: 'Wiki transcriptions show contract titles written like internal memos, opening with a CyAc Guidance prefix. A job reaches the runner as a policy note from the company.', src: WIKI, badge: 'COMMUNITY' },
        { kicker: 'PRESS READING', title: 'The off-putting head', body: 'Gamereactor calls the avatar "a large, slightly off-putting head" and likens it to Blade Runner. The company\'s face is the first thing a new runner sees, and the press found it uneasy.', src: GR, badge: 'REPORTED' },
        { kicker: 'MAKERS', title: 'Identity credits', body: 'Brand agency Kurppa Hosk lists the in-game faction identities among its Marathon work, so the cut-disc mark comes from an outside studio. No file seen here credits the ONI portrait to a named artist.', src: 'KURPPA HOSK / WORK: BUNGIE', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'gallery',
      title: 'WHERE ONI IS SEEN',
      kicker: 'KIN IMAGE // THE UNCONTRACTED LOBBY',
      layout: 'pair',
      plates: [
        {
          file: 'misc/reveal-cinematic-03.jpg',
          crop: [20, 0, 80, 80],
          caption: 'LIKENESS TO ONI NOT CONFIRMED // SPECULATION',
          alt: 'Reveal cinematic still: a teal holographic woman\'s face, built of vertical scan lines and pixel blocks with small outline squares over the head, floats among glass panels, while a runner in a pale green jacket with spiked black hair stands in the foreground seen from behind.'
        },
        {
          file: 'ui/fiu-lobby-main-menu-season2.png',
          crop: [0, 20, 40, 60],
          caption: 'SEASON 2 LOBBY // FACTIONS: NO CONTRACT',
          alt: 'In-game lobby menu column on a dim teal room: SHELLS, VAULT with a 1.3K counter, ARMORY, FACTIONS with a red NO CONTRACT chip beneath it, then CODEX, CUSTOMIZE, REWARDS PASS and STORE.'
        }
      ],
      note: 'Left: Bungie never names the face in the 2025 reveal short. It does share ONI\'s build, though. The face is made of vertical light strands, the edges break into pixel blocks, small outline squares sit over the head, and the face appears on glass instead of a body. The archive treats it as related imagery, not as an identification (SPECULATION). Right: the lobby is the one screen where the company is absent. FACTIONS is the only menu row with a red status, and that status is NO CONTRACT.'
    },
    {
      type: 'palette',
      title: 'STRAND LIGHT, TWO KEYS',
      kicker: 'MEASURED // AGENT AND KIN',
      groups: [
        {
          label: 'AGENT STRIP // EMITTED LIGHT',
          file: 'factions/ref-wiki-agent-cyberacme.png',
          hexes: ['#319CD9', '#163EBB', '#27B552', '#3BC1F4', '#1B4CE8', '#56DD29', '#1D6881'],
          note: 'Full strip: #319CD9, #163EBB, #27B552, field #1D6881. Lower box 0,40,70,100: #3BC1F4 and #1B4CE8 in the falling hair. Face box 20,25,70,50: #56DD29 is the brightest green, on the fringe and cheek. The page spot colour #163EBB is this cobalt.'
        },
        {
          label: 'REVEAL HOLOGRAM // KIN',
          file: 'misc/reveal-cinematic-03.jpg',
          hexes: ['#25B493', '#055669', '#6BD8A7', '#1F836C', '#014946', '#348151', '#032E27'],
          note: 'Face box 38,5,62,45: #25B493 and #055669. Manifest palette: #6BD8A7 highlight, #014946 corridor. Plate crop 20,0,80,80: #1F836C, field #032E27. Neck box 50,40,75,65: #348151. The hologram is teal and mint where ONI is cobalt and green: the same build in a cooler key.'
        }
      ]
    },
    {
      type: 'timeline',
      title: 'CYAC ON THE RECORD',
      kicker: 'CONTRACT HISTORY',
      rows: [
        { when: '2025-04-12', text: 'The gameplay reveal press kit includes a cinematic still of a holographic teal face in a data corridor. Bungie gives it no name.', src: 'BUNGIE / GAMEPLAY REVEAL PRESS KIT', badge: 'OFFICIAL' },
        { when: '2026-02-04', text: 'A press factions guide puts ONI first among the faction guides and counts seven reputation ranks.', src: PCG, badge: 'REPORTED' },
        { when: '2026-03-05', text: 'Launch. Every shell ships with ONI on board and the CyberAcme tab first on the faction screen.', src: 'BUNGIE / STEAM NEWS: LAUNCH', badge: 'OFFICIAL' },
        { when: '2026-03-16', text: 'A press deep dive describes the contracts as audits of the planet and recommends the CyAc cooldown upgrades for beginners.', src: GR, badge: 'REPORTED' },
        { when: '2026-04-14', text: 'C.A.R.R.I. goes live as an ONI protocol paying CyberAcme Commendations.', src: 'BUNGIE / INTRODUCING C.A.R.R.I.', badge: 'OFFICIAL' },
        { when: '2026-10-06', text: 'Nightfall Refresh. Bungie publishes the season reset as a notice in ONI\'s voice, the company acting as the game\'s billing department.', src: 'BUNGIE / NIGHTFALL REFRESH AND SYMBIOSIS ROADMAP', badge: 'OFFICIAL' },
        { when: '2026-12-08', text: 'Symbiosis is due: the CyAc social space and the Expedition pact. They are announced but not yet observed.', src: 'BUNGIE / STEAM NEWS: SYMBIOSIS', badge: 'DATA PENDING' }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-REFERENCE',
      items: [
        { href: '/codex/#oni', label: 'CODEX: ONI', kicker: 'AGENT', note: 'The onboard intelligence, as recorded in the codex.' },
        { href: '/codex/#carri', label: 'CODEX: C.A.R.R.I.', kicker: 'PROTOCOL', note: 'The cooperation programme that pays in Commendations.' },
        { href: '/codex/#the-wipe', label: 'CODEX: THE WIPE', kicker: 'BILLING EVENT', note: 'The October reset, delivered in ONI\'s voice.' },
        { href: '/shells/rook.html', label: 'ROOK', kicker: 'NO LOADOUT', note: 'The frame that carries no loadout and holds no contract.' },
        { href: '/factions/uesc.html', label: 'UESC', kicker: 'HOSTILE FORCE', note: 'Killing its forces while contracted counts toward CyAc standing.' }
      ]
    }
  ]
};
