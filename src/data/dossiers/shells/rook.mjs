// Rook: UESC body-inspection file. The frame is read as surplus hardware with someone else's labels on it.
export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'A frame with no owner\'s paint on it. The examiner logs it as surplus: an egg dome, a red cross visor, a UESC chest plate and a torso papered in someone else\'s stock labels.',
    src: 'BUNGIE / RUNNER SHELL DEV INSIGHT PLATE 07',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'WRITE-OFF FRAME',
      kicker: 'ARCHETYPE AND PROVENANCE',
      lede: 'Issued empty. Written off in advance.',
      paras: [
        {
          text: 'Bungie does not call this body a shell. It calls it a frame, and ties it to one mode of play rather than to a runner\'s own roster. Every other body on file is an investment that a death can take away. This one is written off before it lands. The examiner notes that the hardware looks the part: second-hand plates, borrowed labels and an unpainted dome.',
          src: 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS',
          badge: 'OFFICIAL'
        },
        {
          text: 'The frame is not sent in bare. Bungie states that Rooks spawn carrying a Mercy Kit. The file reads this as the only issued equipment on record: one item handed over at the drop so that the body is not defenceless in a match that is already running. What the kit contains beyond that is not on file here.',
          src: 'BUNGIE / STEAM NEWS 1829528821317890',
          badge: 'OFFICIAL'
        },
        {
          text: 'Press records add a limit. A Rook cannot progress faction contracts. The six corporations that hire runners do not hire this body, and nothing it does counts toward their ledgers. The frame works outside the economy that every other runner works inside. That matches its surface. Nothing on it is a brand chosen by an owner; every mark is a label someone else applied.',
          src: 'WIKIPEDIA / MARATHON (2026 VIDEO GAME)',
          badge: 'REPORTED'
        },
        {
          text: 'The frame was also the first body Bungie gave a cinematic. Rook Cinematic, 84 seconds, went up on 2026-02-24, ahead of the Server Slam, and opened the series of shell films. No series name, voice or threat-evaluation text is on file. The examiner records what can be checked instead: the archetype, the issued kit, and what the hardware says about whoever assembled it.',
          src: 'BUNGIE / ROOK CINEMATIC (YOUTUBE NERTR9LT9IC)',
          badge: 'OFFICIAL'
        }
      ]
    },
    {
      type: 'details',
      title: 'THE LABELS',
      kicker: 'RUNNER SHELL DEV INSIGHT PLATE // ZOOMED',
      file: 'runners/rook-runner-blog-07.jpg',
      items: [
        {
          crop: [44, 0, 60, 30],
          caption: 'DOME, CROSS, PLATE',
          note: 'An opaque pale lavender egg dome, scuffed and chipped, stencilled with a large serif V1 and a line of small coordinates down one side. A small A/1 code sits just above the visor. The visor is a separate violet block shaped as a plus, cut through by two glowing red bars. Under it, on the chest, a black tab is printed UESC in white.'
        },
        {
          crop: [46, 28, 62, 58],
          caption: 'TORSO STOCK CODES',
          note: 'The chest is a stack of black gloss plates, each carrying its own print: a huge white glyph block, flek-shar 0158 601 477 in rounded mono type, a half-hidden FEED stencil, and READ NOTICE BEFORE USE at the bottom. The MT. tab on the shoulder is the same stencil Bishop carries. These read as supplier labels, not livery.'
        },
        {
          crop: [60, 24, 75, 70],
          caption: 'THE YELLOW ARM',
          ratio: '3/5',
          note: 'One arm is acid yellow, heavily scuffed and splashed with black. It carries CERT up the shoulder, a ringed ODC-style mark, a bright green square lamp, a column reading 30 / 105 / 245 beside R and G and a third letter, and a grey checker test patch. The numbers look like a colour-value callout; that reading is SPECULATION.'
        },
        {
          crop: [74, 35, 100, 80],
          caption: 'THE HEAP',
          note: 'The frame squats in a pile of cobalt gloss blocks. One carries a stacked UE/SC wordmark, another a vertical UESC, a third a white cross, and a limb in the foreground is stencilled N3. Those are the marks of UESC trooper armour. Reading the heap as stripped trooper parts is SPECULATION.'
        }
      ]
    },
    {
      type: 'compare',
      title: 'WHOSE PARTS',
      kicker: 'SHARED CONSTRUCTION, NOT A PROVEN SOURCE',
      a: {
        file: 'ui/cradle-menu-sentinel.jpg',
        crop: [4, 78, 22, 89],
        label: 'ROOK FRAME',
        caption: 'The Shell Select menu sets the Rook apart on a wide card below the portrait grid, captioned ROOK.PROTOCOL and SYS [ALERT] 5948-3940. The card shows only the head: A/1 dome, violet plus-shaped block, red cross.',
        alt: 'A dark wide menu card showing the Rook head: a pale dome marked A/1 over a violet plus-shaped visor block with a thin red cross, with small grey captions ROOK.PROTOCOL and SYS [ALERT] 5948-3940.'
      },
      b: {
        file: 'runners/ref-wiki-enemy-uesc-assault-trooper.png',
        label: 'UESC ASSAULT TROOPER',
        caption: 'The enemy trooper: cobalt gloss blocks, a stacked white UE/SC wordmark, unit codes N1, N3 and N4, white cross marks on the shoulders and a vertical ladder visor. Official render, rehosted by the community wiki.',
        alt: 'A UESC Assault Trooper robot built from glossy cobalt blocks, with a stacked white UE SC wordmark on the chest, white unit codes, a lavender forearm and a translucent blue hand.'
      },
      note: 'Both bodies are built the same way: hard rectilinear plates bolted onto a mannequin core, each plate carrying one printed label. The trooper prints N3; a limb in the Rook heap prints N3. The trooper wears UE/SC across its chest; the Rook wears a UESC tab under its visor. Both use the white cross as a mark. The examiner files a shared label system. Whether the Rook was built from UESC stock, or only borrows its look, is SPECULATION.'
    },
    {
      type: 'gallery',
      title: 'CROSS VISORS',
      kicker: 'STANDARD EDITION KEY ART // RED PANEL',
      layout: 'wide',
      plates: [
        {
          file: 'keyart/standard-keyart-16x9.jpg',
          crop: [62, 0, 100, 57],
          caption: 'A rack of dark UESC heads hangs in the red chamber, each with a thin red plus for a face and a small UESC tag at the side; boxed UESC speakers line the left. The chamber is read as the Compiler (09 §2b, 80%). The Rook visor appears to come from this rack: SPECULATION.',
          alt: 'A red-lit chamber with rows of hanging black robot heads, each showing a thin glowing red cross as its face, three boxes printed UESC on a pole at left, and armed runners crouching in the foreground.'
        }
      ],
      note: 'On the UESC heads the cross is a thin line drawn on a flat face. On the Rook it is built up: a raised violet block in the shape of a plus with the red bars set into it. The examiner reads the Rook visor as the enemy mark made solid, as if someone copied it in whatever material was on hand.'
    },
    {
      type: 'style',
      title: 'THE GLITCHED FRAME',
      kicker: 'IN-GAME BIOGRAPHY ART // FULL FRAME',
      image: {
        file: 'runners/ref-wiki-bioart-rook.png',
        alt: 'The Rook biography art: the egg-headed frame broken into a grid of displaced cobalt and violet tiles, with red and cyan doubled stencils, vertical CRT lines and a field of thin crosshair marks.',
        caption: 'ROOK BIOGRAPHY ART, OFFICIAL, REHOSTED BY THE COMMUNITY WIKI'
      },
      pins: [
        { x: 55.2, y: 14.6, label: 'A/1', note: 'The small A/1 code on the lower dome, just above the visor. The large V1 of the press plate does not show on this dome; only a small red tick marks the crown. A red ghost copy of the whole dome sits offset to the left.' },
        { x: 55.6, y: 23.5, label: 'CROSS VISOR', note: 'The plus-shaped visor block. Here the two bars split into red and pale green-cyan lines, so the cross reads as a misregistered print rather than a lamp.' },
        { x: 56.8, y: 43.3, label: 'GLYPH BLOCK', note: 'The large kanji-like glyph on the chest, printed in cyan with a red copy shifted beside it. It is the biggest mark on the body and it is not a word: a supplier sigil in the UESC style.' },
        { x: 64.4, y: 46.8, label: 'FLEK-SHAR', note: 'flek-shar over 0158 / 601 / 477 in rounded mono type. The same string, letter for letter, is on the torso in the press plate, so these labels are part of the model, not added by the artist.' },
        { x: 51.8, y: 61.8, label: 'FEED FEED', note: 'FEED printed twice, one line above the other, in soft blue on a dark plate. On the press plate the upper line is hidden behind another panel.' },
        { x: 73.5, y: 60.8, label: 'CERT', note: 'CERT running vertically up the arm, printed in cyan with a red copy offset beside it. The double print is the clearest sample of the red and cyan offset.' }
      ],
      notes: [
        { k: 'MOSAIC', v: 'The frame is cut into rectangular tiles that are shifted, re-tinted or repeated. Ghost copies of the dome sit in the left columns.' },
        { k: 'CRT LINES', v: 'Vertical line texture over whole tiles, at a measured period of about 10.4 px, or 0.74% of the frame width (09 §3). The lines run vertically, not horizontally.' },
        { k: 'OFFSET', v: 'Stencils are doubled in red and cyan. The body is shown as a bad copy of itself, not as a portrait.' },
        { k: 'CREAM PANELS', v: 'Two cream shin pads at lower left carry marker scrawl and a pink tag. In the cinematic thumbnail the leg reads CyAc. Reading the scrawl as a CyberAcme tag is SPECULATION.' }
      ]
    },
    {
      type: 'notes',
      title: 'NOTHING TO LOSE',
      kicker: 'ISSUED HARDWARE',
      items: [
        { kicker: 'PRIME', title: 'RECUPERATION', body: 'Recorded as the emergency self-repair of a prototype frame. Note the word prototype: the body is described as unfinished hardware that patches itself, not as a medic.', src: 'FANDOM WIKI / SCAVENGER', badge: 'COMMUNITY' },
        { kicker: 'TACTICAL', title: 'SIGNAL MASK', body: 'A holodisplay mask that hides the frame from the UESC. The tool fits the plates. A body that already wears UESC labels is given a way to pass as UESC.', src: 'FANDOM WIKI / SCAVENGER', badge: 'COMMUNITY' },
        { kicker: 'READING', title: 'A BODY THAT FITS IN', body: 'Read together, the kit and the plates agree. The frame repairs itself because no one else will, and it hides from the UESC while dressed in UESC labels. The examiner files it as camouflage made from enemy stock. This reading of the kit is SPECULATION.', src: 'RUNNERS/ROOK-RUNNER-BLOG-07.JPG; FANDOM WIKI / SCAVENGER', badge: 'SPECULATION' }
      ]
    },
    {
      type: 'palette',
      title: 'SECOND-HAND COLOURS',
      kicker: 'MEASURED, TOOLS/MEASURE/DOMINANT.PY',
      groups: [
        { label: 'BIO ART GLITCH', file: 'runners/ref-wiki-bioart-rook.png', hexes: ['#162561', '#2B215F', '#462453', '#1B689C', '#1C1686', '#1885B5', '#AB1436'], note: 'Whole frame, then the dome (x 50–62, y 2–12), the visor block (y 18–30) and the glyph (x 53–62, y 36–52). Cobalt and violet carry the field; the cyan and crimson are the two halves of the doubled stencils.' },
        { label: 'CINEMATIC SKY', file: 'motion-refs/2026-rook-cinematic-Nertr9Lt9Ic.jpg', hexes: ['#FBCFF5', '#8DB2BF', '#2D4B61', '#2A475D', '#20384A', '#B6E41D'], note: 'Sun disc (x 35–70, y 0–40), sky at top right, the rock, the whole frame, the crow area, and the lime title band. Pale pink and grey-blue: the only bright, open setting on file for the frame.' },
        { label: 'UESC TROOPER', file: 'runners/ref-wiki-enemy-uesc-assault-trooper.png', hexes: ['#182756', '#19238F', '#1D1DB4', '#090796', '#1D305F', '#353D5F', '#979AC2'], note: 'Torso, the UE/SC plate, the hand, the helmet, the whole frame and the lavender forearm. The enemy cobalt is close to the Rook heap and to the bio art field, and the lavender sits near the dome.' }
      ]
    },
    {
      type: 'timeline',
      title: 'SERVICE DATES',
      rows: [
        { when: '2026-01', text: 'Runner Shell Dev Insight press kit. Plate 07 shows the frame in the heap; Bungie files it as the scavenger-mode frame.', src: 'BUNGIE / RUNNER SHELL DEV INSIGHT PRESS KIT', badge: 'OFFICIAL' },
        { when: '2026-02-24', text: 'Rook Cinematic, 84 seconds, the first of the shell films. The description opens with a system string naming the archetype.', src: 'BUNGIE / YOUTUBE NERTR9LT9IC', badge: 'OFFICIAL' },
        { when: '2026-03-05', text: 'Launch. The frame is available for scavenger mode from day one.', src: 'BUNGIE / STEAM NEWS 1821922921821531', badge: 'OFFICIAL' },
        { when: '2026-05', text: 'Season 2 press kit. The Shell Select menu shows the Rook on its own ROOK.PROTOCOL card, outside the shell grid.', src: 'BUNGIE / SEASON 2 LAUNCH PRESS KIT', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-REFERENCE',
      items: [
        { href: '/factions/uesc.html', label: 'UESC', kicker: 'FACTION', note: 'The wordmark on the chest and on the heap.' },
        { href: '/codex/#rook-frame', label: 'ROOK FRAME', kicker: 'CODEX', note: 'Why a frame is not a shell.' },
        { href: '/shells/bishop.html', label: 'BISHOP', kicker: 'TC4-SH', note: 'Carries the same MT. stencil.' },
        { href: '/zones/cryo-archive.html', label: 'CRYO ARCHIVE', kicker: 'ZONE', note: 'Home of the Compiler chamber where the cross-faced heads hang.' },
        { href: '/codex/#compiler', label: 'COMPILER', kicker: 'CODEX', note: 'The red chamber in the key art.' }
      ]
    }
  ]
};
