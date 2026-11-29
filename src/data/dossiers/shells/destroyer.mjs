// Dossier: DESTROYER (shell). Contract: src/data/dossiers/SCHEMA.md.
// Visual notes checked against the plates themselves; pins and crops previewed with tools/pin-preview.py.
// Palette hexes measured with tools/measure/dominant.py (boxes noted per group).

const DEV = 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS';

export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'The most re-skinned body in this archive. One boxy chassis, a round helmet and a wraparound visor survive every livery Bungie has shown, from white and red to green, cobalt splatter and violet.',
    src: 'BUNGIE / KEY ART AND IN-GAME CAPTURES',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'COMBAT FRAME ON FILE',
      kicker: 'ARCHETYPE: COMBAT SPECIALIST',
      lede: 'Hardware first. Occupant unknown.',
      paras: [
        {
          text: 'Bungie files the Destroyer as an assault body whose stated job is to take the fight to the enemy rather than wait for it. No named occupant, history or personality is attached to the frame in any official text. What Bungie publishes is a role and a body, and this file treats the shell as exactly that: a seized product, examined panel by panel.',
          src: DEV,
          badge: 'OFFICIAL'
        },
        {
          text: 'The body is the interface. Bungie says runners move their consciousness into biosynthetic shells, and that each shell has a distinct silhouette so that a player can judge a threat at a glance. The Destroyer is the clearest case of that rule. Its outline is built from oversized blocks: a round full helmet, shoulder pods the size of crates and forearm plates that read as separate modules. Even blurred or back-lit, the frame is legible as the heavy one.',
          src: DEV,
          badge: 'OFFICIAL'
        },
        {
          text: 'Fan transcriptions of the in-game roster list the Destroyer series as Locus, with a male voice. The same wiki describes the vocal pattern as a blend of combat field leaders, which fits the archetype but adds no biography. The wiki also names Sekiguchi Genetics as the maker of every shell. Neither point appears in Bungie copy this file has seen, so both stay graded as community data.',
          src: 'FANDOM WIKI / RUNNERS; FANDOM WIKI / COMBAT SPECIALIST',
          badge: 'COMMUNITY'
        },
        {
          text: 'A community-assembled timeline gives the chassis a darker past. It places illicit Destroyer shells in the 2870s, and a 2879 Consequence of Violence amendment banning military shells outright. If that holds, the frame examined here is a descendant of a banned weapons platform, now worn by contract runners on Tau Ceti IV. The examiner notes that the body still looks like one: nothing on it is decorative except the paint.',
          src: 'MARATHONWIKI / LORE:TIMELINE',
          badge: 'COMMUNITY'
        }
      ]
    },
    {
      type: 'style',
      title: 'THE CHASSIS',
      kicker: 'SHELL SELECT RENDER',
      image: {
        file: 'ui/fiu-shell-select-destroyer.png',
        crop: [26, 11, 75, 90],
        alt: 'The Destroyer on the in-game Shell Select screen, leaning over a rifle in cobalt light: white helmet with a cyan crown mark, red visor band, a diamond stencil on the shoulder and a forearm plate with a 2x2 glyph grid, all under glitch bands and vertical scan lines.',
        caption: 'SHELL SELECT // DESTROYER RENDER UNDER THE SCAN OVERLAY'
      },
      pins: [
        { x: 46, y: 3, label: 'CROWN MARK', note: 'A cyan chevron printed across the top of the dome. It sits on the helmet, not the visor, so it reads first from above.' },
        { x: 40, y: 14, label: 'BROW ICONS', note: 'A small circle beside a square, set on a dark brow plate. The same pair returns on the ranked and reveal liveries.' },
        { x: 55, y: 19, label: 'VISOR BAND', note: 'A red wraparound band, pulled low over the face. It is the only saturated warm colour on the figure.' },
        { x: 24, y: 28, label: 'SHOULDER STENCIL', note: 'An outlined diamond on the shoulder pod, drawn as a flat graphic over the plastic, not moulded into it.' },
        { x: 84, y: 71, label: 'FOREARM PLATE', note: 'A 2x2 grid of rounded-square glyphs on a raised forearm module. The plate reads like a keypad bolted to the arm.' },
        { x: 10, y: 40, label: 'SCAN OVERLAY', note: 'Vertical line texture and offset glitch bands laid over the render. The menu presents the body as an intercepted feed.' }
      ],
      notes: [
        { k: 'MATERIAL', v: 'Matte white plastic panels over a dark undersuit. No visible screws, bolts or exposed metal on the shell.' },
        { k: 'VISOR', v: 'A single wraparound band at brow height. Its colour changes with the livery; its position and width do not.' },
        { k: 'MARK', v: 'Marks are flat print: crown chevron, brow circle-and-square, shoulder diamond, a dot-matrix patch on the far shoulder, the forearm glyph grid.' },
        { k: 'LIGHT', v: 'Cobalt fill with almost no warm light; the red visor is left as the one hot accent.' }
      ]
    },
    {
      type: 'gallery',
      title: 'VISOR REGISTER',
      kicker: 'ONE HEAD, FIVE LIVERIES',
      layout: 'strip',
      plates: [
        { file: 'keyart/reveal-keyart-16x9.jpg', crop: [52, 55, 72, 88], caption: 'REVEAL // WHITE, RED VISOR GLYPH', alt: 'Destroyer in pale armour on the 2025 reveal key art: cyan chevron on the crown, red visor printed with a black angular glyph, cross stencils on the shoulder pods and a LOAD HERE strap.' },
        { file: 'ui/fiu-exfiltrated-banner.png', crop: [37, 10, 63, 40], caption: 'GREEN STYLE // SAME GLYPH, GREEN', alt: 'Destroyer in a dark armour style with a bright green visor carrying the same angular glyph, standing in a teal exfil bay; a green rounded-square mark on the chest.' },
        { file: 'runners/midnight-decay-cosmetics-composite.jpg', crop: [62, 3, 92, 45], caption: 'MIDNIGHT DECAY // VISOR BLACKED OUT', alt: 'A round black helmet splattered with cobalt paint, a large hooked glyph on the crown and a thin red-to-yellow lit slit along the bottom of a dark visor.' },
        { file: 'keyart/deluxe-edition-showcase-steam.jpg', crop: [27, 25, 45, 55], caption: 'MIDNIGHT DECAY // SQUAD SHOT', alt: 'The same black and cobalt helmet in green light, with a red slit visor, beside a boxy shoulder pod printed with a white pixel heraldic beast and a 000 mark.' },
        { file: 'keyart/symbiosis-keyart-16x9.jpg', crop: [76, 28, 98, 72], caption: 'SYMBIOSIS // PINK HAZE', alt: 'A blurred armoured runner firing through pink fog on the Symbiosis key art, with a round helmet and a broad flat shoulder slab.' }
      ],
      note: 'Read left to right, the silhouette holds and the visor does the talking. The reveal, ranked and green styles print one angular glyph across the band, in black on red, cyan and green: research notes logged it as "VD" and "NS", but on these plates it looks like a single mark read two ways (SPECULATION). Premium sets overwrite even that. Midnight Decay blacks the visor out to a lit slit and moves its glyph to the crown; Symbiosis swaps the band for a faceted pink-lit plate. Plates 2 to 5 are visual identifications: green style about 95%, Midnight Decay and Symbiosis about 85% (SPECULATION, 09 §2).'
    },
    {
      type: 'details',
      title: 'PODS AND STENCILS',
      kicker: 'BLOG STILL // ZOOMED',
      file: 'runners/destroyer-runner-blog-01.jpg',
      items: [
        { crop: [50, 28, 68, 46], ratio: '16/9', caption: 'FOREARM BLOCK', note: 'A dark red slab on the forearm printed with two salmon "+" crosses and a small square glyph at one corner. It reads as a separate module strapped on, like the pods.' },
        { crop: [40, 47, 56, 76], ratio: '1/1', caption: 'KNEE PAD AND SHIN', note: 'Three stacked circles form an "8" on the knee pad. Red spatter and a small glyph mark the shin, black bracket clips hold the plates, and "AR23" is stencilled on the far leg. Under the warm light the panels show a fine diamond knurl, not a smooth finish.' },
        { crop: [55, 55, 70, 85], ratio: '8/9', caption: 'THRUSTER BURN', note: 'Yellow-white exhaust from a red housing at the back of the leg. It is the brightest pixel cluster in the frame, and the camera sits high, looking down, to sell the jump.' },
        { crop: [56, 4, 76, 30], ratio: '4/3', caption: 'HELMET, WARM LIGHT', note: 'Here the crown mark is a green swoosh, not the cyan chevron. The red visor carries a darker version of the angular glyph, and the earpiece shows a 2x3 grid of rounded squares over an "HC" stencil.' }
      ]
    },
    {
      type: 'gallery',
      title: 'RIOT BARRICADE',
      kicker: 'STANDARD KEY ART // PANEL 3',
      layout: 'wide',
      plates: [
        {
          file: 'keyart/standard-keyart-16x9.jpg',
          crop: [47, 58, 100, 100],
          caption: 'COBALT FRAME, ACID SLAB, INCOMING FIRE',
          alt: 'The Destroyer crouched in cobalt light behind a tall translucent lime barricade slab. Sparks and pink-red tracer rounds strike the slab from the right; a PACK stencil sits on the backpack and cross marks on the shoulder pods.'
        }
      ],
      note: 'The barricade is drawn as an object, not an effect: a thick, glassy lime slab with hard edges, close to the acid lime of the MARATHON wordmark band beside it. Incoming fire splashes into orange sparks on its far face while the frame stays in cool blue on the near side. The panel splits the picture into two temperatures, safe and unsafe. On the shell itself, the visor shows a small red readout and the backpack carries a "PACK" stencil.'
    },
    {
      type: 'notes',
      title: 'KIT IN THE FIELD',
      kicker: 'HOW THE HARDWARE BEHAVES',
      items: [
        {
          kicker: 'PRIME',
          title: 'THE PODS ARE THE WEAPON',
          body: 'The crate-sized shoulder blocks are the missile racks. Sustained damage arms homing missiles, and a hit Immobilizes the target. The silhouette doubles as a warning: the larger the shoulders, the more the frame is carrying.',
          src: 'FANDOM WIKI / COMBAT SPECIALIST',
          badge: 'COMMUNITY'
        },
        {
          kicker: 'TACTICAL',
          title: 'A WALL ON A SWITCH',
          body: 'The Riot Barricade is toggled rather than thrown, so the Destroyer holds its cover up and drops it at will. It fits the archetype: a frame that pushes forward behind its own shield instead of finding one.',
          src: 'FANDOM WIKI / COMBAT SPECIALIST',
          badge: 'COMMUNITY'
        },
        {
          kicker: 'TRAITS',
          title: 'HEAT IS THE PRICE',
          body: 'Thruster gives an airborne boost, the burn pictured on the blog still. Tactical Sprint is a double-tap sprint that builds heat, so the heaviest body pays for speed in the same currency as everyone else.',
          src: 'FANDOM WIKI / COMBAT SPECIALIST',
          badge: 'COMMUNITY'
        },
        {
          kicker: 'COUNTER-DESIGN',
          title: 'SEASON 2 ANSWERED IT',
          body: 'Bungie described the Season 2 Sentinel as a reply to rocket-drone barrages and rush tactics, and gave it an automated platform that shoots down incoming grenades and missiles. The Destroyer is the frame that kit was built to blunt. See the Sentinel file for its own details.',
          src: 'BUNGIE / SEASON 2 SENTINEL POST (STEAM 1833968530885662)',
          badge: 'OFFICIAL'
        }
      ]
    },
    {
      type: 'palette',
      title: 'LIVERY READS',
      kicker: 'MEASURED // DOMINANT.PY',
      groups: [
        {
          label: 'BIO ART WASH',
          file: 'runners/ref-wiki-bioart-destroyer.png',
          hexes: ['#081E3A', '#0A1F6F', '#153D5B', '#17556F', '#712330'],
          note: 'Whole plate, plus centre box 25,10,75,50. Cobalt and teal fill; the one warm bin is the red visor, under 2% of the pixels. The page spot colour #0A1F6F comes from this wash.'
        },
        {
          label: 'GREEN STYLE',
          file: 'ui/fiu-exfiltrated-banner.png',
          hexes: ['#07AC11', '#24B122', '#07452A', '#122C24', '#062925', '#047190'],
          note: 'Boxes on the helmet (45,14,56,22), chest (40,20,60,42) and legs (40,60,60,90). Green lives only on the visor and chest mark; the armour is near-black teal. #047190 is the bay screen behind. The lime banner is UI and is left out.'
        },
        {
          label: 'MIDNIGHT DECAY',
          file: 'runners/midnight-decay-cosmetics-composite.jpg',
          hexes: ['#0D1012', '#414A71', '#1F277D', '#2F3A96', '#54EE29', '#FC332D', '#FCE742'],
          note: 'Right figure: helmet (62,3,92,45), body (60,30,100,90), visor slit (84,24,92,29). Black base, cobalt splatter, acid-green cabling. The red-to-yellow slit is the last trace of the default red band.'
        }
      ]
    },
    {
      type: 'timeline',
      title: 'LIVERY RECORD',
      kicker: 'APPEARANCES AND STYLES',
      rows: [
        { when: '2025-04-12', text: 'Gameplay Reveal key art shows the frame in white with a red glyph visor, crouched between two other shells.', src: 'BUNGIE / GAMEPLAY REVEAL KEY ART', badge: 'OFFICIAL' },
        { when: '2026', text: 'Deluxe Edition lists a MIDNIGHT DECAY style for the Destroyer: black base with cobalt splatter.', src: 'BUNGIE / DELUXE AND COLLECTOR\'S EDITIONS (STEAM 1821922921821531)', badge: 'OFFICIAL' },
        { when: '2026-03-05', text: 'Launch. The Destroyer ships in the starting roster of shells.', src: 'BUNGIE / STEAM 1821922921821531', badge: 'OFFICIAL' },
        { when: 'SEASON 1', text: 'A premium Destroyer style is placed in the Season 1 Rewards Pass.', src: 'BUNGIE / REWARDS PASS UPDATE (STEAM 1826992588589089)', badge: 'OFFICIAL' },
        { when: 'SEASON 1', text: 'Ranked play adds a "Gold" Destroyer style. Whether it is the white and cyan ranked capture on this page is not confirmed.', src: 'BUNGIE / RANKED IN MARATHON (STEAM 1827626365750517)', badge: 'OFFICIAL' },
        { when: '2026-11-10', text: 'Symbiosis art shows the frame in a violet and red set with LOCK-stencilled shoulder slabs.', src: 'BUNGIE / SYMBIOSIS PRESS KIT (PRESS.BUNGIE.COM)', badge: 'OFFICIAL' },
        { when: '2026-12-08', text: 'Symbiosis update ships. Any new Destroyer styles or changes are due then.', src: 'BUNGIE / STEAM 1845383656397024', badge: 'DATA PENDING' }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-REFERENCE',
      items: [
        { href: '/shells/sentinel.html', label: 'SENTINEL', kicker: 'COUNTER-KIT', note: 'Built to shoot down the missiles this frame carries.' },
        { href: '/shells/vandal.html', label: 'VANDAL', kicker: 'COMBAT SHELL', note: 'The other close-quarters body, with a lighter silhouette.' },
        { href: '/codex/#shells', label: 'SHELLS', kicker: 'CODEX', note: 'What a shell is, and how a runner wears one.' },
        { href: '/codex/#oni', label: 'ONI', kicker: 'CODEX', note: 'The onboard intelligence fitted to every shell.' },
        { href: '/factions/sekiguchi.html', label: 'SEKIGUCHI GENETICS', kicker: 'MAKER (COMMUNITY)', note: 'Named by the wiki as the builder of every shell.' }
      ]
    }
  ]
};
