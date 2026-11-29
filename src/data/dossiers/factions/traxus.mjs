// Dossier: TRAXUS (faction). Contract: src/data/dossiers/SCHEMA.md.
// Brand audit of an employer with almost no imagery on file: the identity system is the evidence.
// Visual notes checked against the plates; pins and crop boxes previewed with tools/pin-preview.py.
// Palette hexes: group 1 measured with tools/measure/dominant.py (boxes in the note); group 2 from the
// manifest palette plus measured boxes on the orbit still.
// Sources opened for this file: marathonwiki.com (Lore: Traxus OffWorld Industries; Traxus IV),
// playstation.com runner's guide, PCGamesN (factions; voice cast), Gamereactor factions deep dive,
// marathon.bungie.org story page (Feb 2026), PatchBot mirror of Update 1.1.9 notes, YouTube oEmbed for yYJAQkzSCvA.
// The fandom in-game transcription (FANDOM WIKI / TRAXUS) returned HTTP 402 to this writer; rows that lean
// on it are taken from docs/research/05 and are not repeated from the page's own dossier rows.

const MWIKI = 'MARATHONWIKI / LORE: TRAXUS OFFWORLD INDUSTRIES';
const PSG = "PLAYSTATION.COM / A RUNNER'S GUIDE TO TAU CETI IV";
const STRIP = 'factions/ref-wiki-agent-traxus.png';

export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'The oldest name in this archive and the thinnest picture file. Traxus is on record as a register of names, a slogan, a code and a catalogue of guns, fronted by a lacquered orange mannequin head that wears the company logo under one eye.',
    src: `${MWIKI}; ${PSG}`,
    badge: 'COMMUNITY'
  },
  sections: [
    {
      type: 'spec',
      title: 'CORPORATE REGISTER',
      kicker: 'TC4-FX-03 // ENTITY RECORD',
      rows: [
        { k: 'FOUNDED', v: 'Earth, 2095, as Traxus Intelligent Systems.', badge: 'COMMUNITY' },
        { k: 'RE-REGISTERED', v: 'Mars, 2145, as Traxus Interplanetary Corporation; later Traxus OffWorld Industries. Headquarters remain on Mars.', badge: 'COMMUNITY' },
        { k: 'ACQUISITIONS', v: 'In the 2400s the CRIST Solar Orbiters were renamed Traxus OffWorld Solar Orbiters. The company buys infrastructure and puts its name on it.', badge: 'COMMUNITY' },
        { k: 'SIGN-OFF', v: 'WE BUILD WORLDS, the banner that closes community coverage of the February 2026 Traxus faction short.', badge: 'COMMUNITY' },
        { k: 'AGENT', v: 'VULCAN, handle @VLCN.', badge: 'COMMUNITY' },
        { k: 'AGENT VOICE', v: 'Morla Gorrondona.', badge: 'REPORTED' },
        { k: 'PRIOR INCIDENT', v: 'Traxus IV, a planetary AI built by the company, tried to seize the Martian planetary net in 2206: the Crash of Traxus IV, named in Marathon (1994).', badge: 'COMMUNITY' },
        { k: 'BROADCAST CODE', v: 'TRX.D367:S.A2, printed in the corner of an official orbital-mining still. Reading TRX as Traxus is an inference.', badge: 'SPECULATION' }
      ]
    },
    {
      type: 'style',
      title: 'VULCAN, SENSOR V.03',
      kicker: 'AGENT STRIP // READ AS PRODUCT',
      image: {
        file: STRIP,
        alt: 'The full Vulcan strip: an orange high-gloss synthetic face with black slicked hair, black lips and black pixel-checker bands over both eyes, the Traxus glyph and a spaced TRAXUS wordmark on the upper cheek, a black jaw panel, and below it a dark rounded plinth stencilled SENSOR + v.03 with a white hourglass glyph, beside a vertical TRAXUS tab.',
        caption: 'AGENT FILE // UNCROPPED, READ TOP TO BOTTOM'
      },
      pins: [
        { x: 59, y: 25, label: 'BROW LOGO', note: 'The company mark printed on the upper cheek, just under the right eye: a long top bar, a central stem and two arms sloping down like a roof. The letters TRAXUS sit under it in a widely spaced sans. The agent wears the logo the way a product wears a maker\'s stamp.' },
        { x: 17, y: 24.5, label: 'EYE GLYPH', note: 'Each eye is blacked out and overprinted with a small white pixel cross with a dark centre. Stepped black checker bands run across both brows, so the face reads as masked by a printout.' },
        { x: 18.4, y: 35.3, label: 'CONTOUR LINES', note: 'Fine white wavy lines on the left cheek, in two clusters, beside the eye and above the mouth. They read like a scan or topographic overlay drawn onto the plastic.' },
        { x: 89, y: 34, label: 'JAW PANEL', note: 'A black inset at the hinge of the jaw carries a large grey "S" letterform, and a faint "RB3-5" style stencil runs below it along the jawline. Who the marks belong to is not stated.' },
        { x: 27, y: 60.3, label: 'SENSOR STENCIL', note: 'SENSOR + v.03 runs along the top edge of the plinth with a fast-forward arrow pair above it, and repeats upside down on the bottom edge. The head is labelled as hardware with a version number.' },
        { x: 42.6, y: 67.7, label: 'HOURGLASS', note: 'A white hourglass made of two triangles, tip to tip, on the plinth face. A second one is cut off at the left edge, and corner crop marks frame the window between them.' }
      ],
      notes: [
        { k: 'MATERIAL', v: 'Lacquered orange plastic with hard specular streaks across forehead, nose and chin. The lips are glossy black, the hair is moulded black ridges, not strands.' },
        { k: 'LIGHT', v: 'One hard studio key from upper right on a pure black ground. Nothing in the frame is lit warm except the face.' },
        { k: 'TYPE', v: 'Three registers: the spaced sans on the cheek, the italic stencil on the plinth, and the heavy grotesque of the vertical TRAXUS tab.' },
        { k: 'READ', v: 'A mannequin bust on a sensor mount, shot like catalogue merchandise. It presents the agent as equipment the company owns (SPECULATION).' }
      ]
    },
    {
      type: 'brief',
      title: 'THE OLDEST SPONSOR',
      kicker: 'ENTITY PROFILE',
      lede: 'Old money, older machines.',
      paras: [
        {
          text: 'Sony\'s runner guide files Traxus as Sol\'s foremost industrial and mining group, which pursues its aims on Tau Ceti IV through runners. The guide does not frame the relationship as employment. It sorts recruits by the guns they carry: players who specialise in machine guns, assault rifles and pistols are pointed at Traxus, and the company pays them back in weapon chip mods and armory access.',
          src: PSG,
          badge: 'OFFICIAL'
        },
        {
          text: 'Fan reconstructions of the ARG documents give the company the longest history of any sponsor in the setting: founded on Earth in 2095, moved to Mars in 2145, renamed at least twice. The same record says that after a breach at United Shipping leaked the Project Goliath file, Traxus leadership met in private, talks with the UESC stalled, and the company set out to build its own presence on Tau Ceti IV. As of 2888 it was still hunting for Goliath intelligence.',
          src: MWIKI,
          badge: 'COMMUNITY'
        },
        {
          text: 'The colony it is now picking over once had Traxus at the table. Community lore lists a Traxus counsellor, Bahar Saman, among the corporate representatives on the New Cascadia council, beside one each from NuCaloric and CyberAcme. The company that helped run the colony is the company paying strangers to strip it.',
          src: 'MARATHONWIKI / LORE: NEW CASCADIA',
          badge: 'COMMUNITY'
        },
        {
          text: 'Press reads the brand the same way. PCGamesN calls Traxus the richest and most powerful faction, steering Tau Ceti from out of sight. Gamereactor describes a megacorp spending money and power on the planet, with Vulcan keeping the company on a short leash and its contracts sending runners after high-value weaponry. The second outlet adds that such jobs make the runner a target, and that Traxus prefers the runners willing to be one.',
          src: 'PCGAMESN / 2026-02-04; GAMEREACTOR / 2026-03-16',
          badge: 'REPORTED'
        }
      ]
    },
    {
      type: 'quotes',
      title: 'THE FINE PRINT',
      kicker: 'THREE LINES ON FILE',
      items: [
        { quote: 'The leading industrial technology and mining conglomerate of Sol', src: PSG, badge: 'OFFICIAL' },
        { quote: 'Be advised that you are not a Traxus employee.', src: 'MARATHON.BUNGIE.ORG / STORY, 2026-02-08 (TRAXUS LETTER)', badge: 'COMMUNITY' },
        { quote: 'only values the boldest and most daring Runners', src: 'GAMEREACTOR / 2026-03-16', badge: 'REPORTED' }
      ]
    },
    {
      type: 'details',
      title: 'PAYMENT TERMS',
      kicker: 'IN-GAME CAPTURE // ZOOMED',
      file: 'ui/fiu-priority-contract-rewards.png',
      items: [
        { crop: [2, 10, 30, 27], ratio: '8/3', caption: 'THE INVOICE HEADING', note: 'A large serif, the only serif on the screen, sets PRIORITY CONTRACT REWARDS. Under it, in a thin monospace: "Contract payment for services rendered." The payout is typeset like a receipt. The screen names no faction; it shows how a weapons job settles.' },
        { crop: [3, 47, 42, 75], ratio: '9/4', caption: 'THE REWARD GRID', note: 'The rifle takes the large tile with a green border, then a white helmet cosmetic, a ghosted emblem tile and a pack. Below them: a canister x3, yellow-green rounds x97, red patch kits x2, a white device x2. Payment arrives as a weapon plus consumables.' },
        { crop: [28, 2, 53, 42], ratio: '1/1', caption: 'THE GHOST COLUMN', note: 'Between menu and render, OVERRUN AR repeats down a vertical rail in faint grey caps, separated by small x marks. The item name becomes a border stripe, the way a brand repeats on packing tape.' },
        { crop: [50, 36, 90, 68], ratio: '2/1', caption: 'THE GOODS', note: 'The Overrun AR in black and slate violet over a blue field: a red front sight, a row of four white crosses on the receiver, a checker block, and a pale magazine stencilled 11 with a pixel bar. No maker\'s mark is legible on it.' }
      ]
    },
    {
      type: 'gallery',
      title: 'THE CATALOGUE',
      kicker: 'ARMORY GLAMOUR // FOUR PANELS',
      layout: 'strip',
      plates: [
        { file: 'weapons-gear/vault-breaker-armory-glamour.jpg', crop: [11, 0, 39, 50], caption: 'CYAN SMG, PINK GLOVE', alt: 'A cyan and black compact gun held up in a cobalt corridor by a hot-pink and black glove, with a red square tag and stencilled marks on the body.' },
        { file: 'weapons-gear/vault-breaker-armory-glamour.jpg', crop: [69, 0, 97, 50], caption: 'YELLOW RIFLE, GREEN SPLATTER', alt: 'A yellow rifle with black pixel blocks, green paint splatter and a lime cable, held in a yellow and blue tunnel.' },
        { file: 'weapons-gear/vault-breaker-armory-glamour.jpg', crop: [11, 50, 39, 100], caption: 'MINT LAUNCHER, HE7 02.4', alt: 'A mint and black launcher with a row of green shells and an HE7 02.4 label, gripped by a white glove printed INF1NTY.' },
        { file: 'weapons-gear/vault-breaker-armory-glamour.jpg', crop: [60, 50, 88, 100], caption: 'BLACK AND RED RIFLE', alt: 'A tall black rifle with white glyph stencils, a red blade mark on a white panel and a red grip insert, under hall lights.' }
      ],
      note: 'WEAPON STYLES // MAKER NOT STATED. These are press-kit weapon skins, not Traxus products by any label on them, and the file files them only as the kind of goods the company trades in (SPECULATION). They share one rule with the Vulcan strip: a bright lacquer body, black blocks and white pixel stencils. In the full yellow panel a blue UESC sign hangs behind the rifle, out of frame here.'
    },
    {
      type: 'notes',
      title: 'JOB SHEET',
      kicker: 'JOBS AND RETURNS',
      items: [
        { kicker: 'TARGET', title: 'SUPPLY CHAINS', body: 'Alpha-test Traxus contracts asked runners to disrupt UESC supply lines. The company that will not admit it fights the UESC bills for the damage by the job.', src: 'PCGAMESN / 2026-02-04', badge: 'REPORTED' },
        { kicker: 'TARGET', title: 'NAMED GOODS', body: 'Most jobs ask for specific weapons and weapon mods to be found and brought out. Gamereactor describes the haul as high-value weaponry scattered across the colony, paid in weapon upgrades.', src: 'PCGAMESN / 2026-02-04; GAMEREACTOR / 2026-03-16', badge: 'REPORTED' },
        { kicker: 'SERIES', title: 'RETURN ON INVESTMENT', body: 'A Traxus contract chain numbered in fifths. Update 1.1.9 notes fix step 4/5, where objectives could stop responding if a runner walked away mid-task. The ledger keeps the name of a finance term.', src: 'BUNGIE / UPDATE 1.1.9 PATCH NOTES (PATCHBOT MIRROR)', badge: 'OFFICIAL' },
        { kicker: 'RETURN', title: 'CHEAPER SHIELDS', body: 'Traxus items reduce the cost of shield implants in the Black Market, which PCGamesN flags as useful to a Destroyer. Reputation with the arms trader buys a discount on survival.', src: 'PCGAMESN / 2026-02-04', badge: 'REPORTED' },
        { kicker: 'RETURN', title: 'CODEX SKIN', body: 'Creative director Julia Nardin confirmed a Traxus-themed skin for the in-game Codex. No image of it is on file.', src: 'PCGAMESN / 2026-02-04', badge: 'REPORTED' },
        { kicker: 'STATUS', title: 'NOT AN EMPLOYEE', body: 'The Traxus letter in the February 2026 faction short tells the runner, in its fine print, that temporary assets get no worker protections. Named operatives in the same short include White.Rabbit and the brothers \'Patch and Brill.', src: 'MARATHON.BUNGIE.ORG / STORY, 2026-02-08', badge: 'COMMUNITY' }
      ]
    },
    {
      type: 'gallery',
      title: 'TRX IN ORBIT',
      kicker: 'OFFICIAL YOUTUBE STILL // 4A.1',
      layout: 'wide',
      plates: [
        {
          file: 'misc/new-future-beyond-the-sun-orbit-yt.jpg',
          crop: [0, 12, 100, 88],
          caption: 'TRX.D367 SLATE IN FRAME // ATTRIBUTION UNCONFIRMED',
          alt: 'Asteroid mining in orbit: rust-red cargo rigs and a blue steel gantry in a field of drifting rock, a suited worker with a white pack seen from behind, another figure floating above a blue and white planet, small yellow HUD tags on the rigs, the code TRX.D367:S.A2 top right and a timecode bottom right.'
        }
      ],
      note: 'The still is the thumbnail of "A New Future Beyond the Sun — 4A.1" on the official Marathon channel (OFFICIAL). Nothing in it carries the Traxus logo. What links it to the company is the code TRX.D367:S.A2 in the top-right corner and the subject, which is industrial mining in orbit, the trade Sony\'s guide assigns to Traxus. The frame is dressed as a broadcast slate: a running timecode at lower right, yellow ID tags such as SA-6724 pinned to the rigs with white leader lines, and a pixel-blurred reticle over one rock. Read it as kin to Traxus, not as a Traxus asset (SPECULATION).'
    },
    {
      type: 'palette',
      title: 'LACQUER VS ORBIT',
      kicker: 'MEASURED // DOMINANT.PY AND MANIFEST',
      groups: [
        {
          label: 'VULCAN STRIP',
          file: STRIP,
          hexes: ['#0E0D07', '#994110', '#DF7F10', '#632B0B', '#37240B', '#262726'],
          note: 'Whole strip (field #0E0D07, accents #994110 and #DF7F10), brow box 30,18,70,28 (#632B0B), mouth box 25,35,45,40 (#37240B), plinth box 10,60,60,85 (#262726). The page spot #994110 is the face in shadow; #DF7F10 is the highlight, under 1% of pixels.'
        },
        {
          label: 'ORBIT STILL (KIN)',
          file: 'misc/new-future-beyond-the-sun-orbit-yt.jpg',
          hexes: ['#01132F', '#1F3658', '#1B567E', '#708DAD', '#95A5B7', '#603240'],
          note: 'Manifest palette (#01132F, #95A5B7) plus boxes: frame without letterbox 0,12,100,88 (#1F3658, #1B567E), planet 25,12,85,40 (#708DAD), rigs 60,30,85,70 (#603240, about 1%). Navy and steel with one dusky red. The orange of the strip is absent; the two groups share only the black.'
        }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-REFERENCE',
      items: [
        { href: '/codex/#traxus', label: 'TRAXUS', kicker: 'CODEX', note: 'The short entry: industrial, mining and shipping conglomerate of Sol.' },
        { href: '/codex/#project-goliath', label: 'PROJECT GOLIATH', kicker: 'CODEX', note: 'The leaked UESC file that sent Traxus to Tau Ceti on its own.' },
        { href: '/factions/uesc.html', label: 'UESC', kicker: 'OPPOSING FORCE', note: 'The authority whose supply lines Traxus contracts target.' },
        { href: '/factions/mida.html', label: 'MIDA', kicker: 'FACTION', note: 'One fan guide claims MIDA was absorbed by Traxus. Single community source, unverified.' },
        { href: '/shells/destroyer.html', label: 'DESTROYER', kicker: 'SHELL', note: 'The frame press tips toward Traxus for its shield-implant discount.' }
      ]
    }
  ]
};
