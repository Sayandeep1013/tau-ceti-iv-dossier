// Recon dossier. Contract: src/data/dossiers/SCHEMA.md.
// Images opened and pinned: keyart/steam-library-hero.jpg (crop 33,0,53,85), runners/recon-runner-blog-06.jpg (details),
// ui/cradle-menu-sentinel.jpg (crop 4,33,22,49). Palette hexes from tools/measure/dominant.py and the manifest palette.
const DEV = 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS';
const WIKI = 'FANDOM WIKI / INTEL SPECIALIST';

export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'A sensor head with a body attached. Every Recon plate on file leads with the crown block and the visor dome, and the kit shows up as red light thrown onto the floor before the frame comes into view.',
    src: 'UESC FIELD OBSERVATION / OFFICIAL PLATES',
    badge: 'SPECULATION'
  },
  sections: [
    {
      type: 'brief',
      title: 'THE INSTRUMENT',
      kicker: 'SH-03 // BODY INSPECTION',
      lede: 'An instrument that carries a rifle',
      paras: [
        {
          text: 'Bungie gives Recon one job, which is reading the field. Set against the rest of the roster, almost everything on its kit list is detection. Of the four entries, only the tactical does harm, and even that one has to find its target first. The examiner files the shell as a sensor package with a weapon attached, the reverse of most bodies on file, and reads each plate below for where that sensing shows on the hardware.',
          src: `${DEV}; ${WIKI}`,
          badge: 'COMMUNITY'
        },
        {
          text: 'Wiki transcriptions of the in-game records list the frame as series Blackbird, with a female voice. No threat-eval biography has been transcribed for this shell, so the UESC record has no prose profile of its own. The archetype, the kit and the series name are everything the record holds. Nothing here gives the frame a history or a temperament.',
          src: 'FANDOM WIKI / RUNNERS',
          badge: 'COMMUNITY'
        },
        {
          text: 'The cinematic tagline is the most personal line on the roster. It is written in the second person and aimed at whoever is being tracked. Read as hardware copy, it is a boot log: two subsystems report ready, then the unit addresses its target. The builder chose to market this body by what it can see, not by who is inside it.',
          src: 'BUNGIE / RECON CINEMATIC',
          badge: 'SPECULATION'
        },
        {
          text: 'Echo Pulse is the only part of the kit with a patch record in Bungie\'s notes. A July 2026 update cut its waves from seven to five, spaced them further apart and shortened each ping. On 2026-10-06 the Nightfall Refresh changed it again, to make it less oppressive and less mandatory in fights between crews. The pulse has been cut back twice in three months.',
          src: 'BUNGIE / STEAM NEWS: PATCH NOTES, NIGHTFALL REFRESH',
          badge: 'OFFICIAL'
        }
      ]
    },
    {
      type: 'spec',
      title: 'INSPECTION SHEET',
      kicker: 'TC4-SH-03-000',
      rows: [
        { k: 'SERIES / VOICE', v: 'Blackbird / female', badge: 'COMMUNITY' },
        { k: 'HEAD KEY', v: 'Lime top-mounted sensor block stencilled A/O over a large dome visor', badge: 'OFFICIAL' },
        { k: 'VISOR', v: 'Smoked, high-gloss, picks up ambient hue: black in key art, red in bio art, purple-blue in the menu', badge: 'OFFICIAL' },
        { k: 'BODY', v: 'Matte black armour; lime only at crown, shoulder, knee and joint hardware', badge: 'OFFICIAL' },
        { k: 'MARKS', v: 'White A glyph on dome, green X on glove and chest, A/O and 5 stencils', badge: 'OFFICIAL' },
        { k: 'SIGNAL COLOUR', v: 'Red light: lens, targeting box, footprints, cubes, cinematic visor line', badge: 'OFFICIAL' },
        { k: 'LIME-HELMET PLATE', v: 'Read as Recon at ~75%; the bulkier rig suggests a cosmetic, name unknown', badge: 'SPECULATION' }
      ]
    },
    {
      type: 'style',
      title: 'THE LAUNCH HEAD',
      kicker: 'STEAM LIBRARY KEY ART // LEFT FIGURE',
      image: {
        file: 'keyart/steam-library-hero.jpg',
        crop: [33, 0, 53, 85],
        alt: 'A dark-armoured shell braced behind a heavy rifle: a black smoked dome visor with a white glyph, a lime band and block on the crown, green X marks on the glove and chest, in pale washed-out light.',
        caption: 'LAUNCH KEY ART // DARK FRAME IN A PALE FIELD'
      },
      pins: [
        { x: 53, y: 7, label: 'A/O CROWN BAND', note: 'A lime band wraps the top of the helmet and carries a black A/O stencil. A smaller lime box sits on top of it, marked with pixel blocks. This is the sensor block that identifies Recon on the Shell Select grid.' },
        { x: 35, y: 11, label: 'DOME AND GLYPH', note: 'The visor is one large smoked dome, glossy and nearly black, which reflects the pale scene. A white A-shaped glyph with a crossbar is drawn on its upper left, with small white tick marks around the rim.' },
        { x: 48, y: 22, label: 'LIT FACE PLATE', note: 'Below the dome, at the chin, a small blue-and-white plate glows. It is the only lit part of the head. The bio art shows the same plate from the side.' },
        { x: 45, y: 37.5, label: 'GLOVE X', note: 'A green X is painted across the back of the black glove, with a white crosshair stencil beside it. The bio art shows the same X on the glove.' },
        { x: 40, y: 52, label: 'CHEST X', note: 'A larger, darker green X is laid over pale chest lettering that may read UESC (SPECULATION, partly hidden). A small 5 stencil and a blue clip sit to its left.' },
        { x: 37, y: 83.5, label: 'LIME KNEE BLOCK', note: 'The only lime part below the waist is a square knee block. With the shoulder block and the crown, it marks the frame at three heights against the black armour.' }
      ],
      notes: [
        { k: 'SILHOUETTE', v: 'The head is wider than the shoulders. The dome and crown block reach further forward than the rifle muzzle.' },
        { k: 'MATERIAL', v: 'Matte black armour with a soft sheen and grey seams; the visor is the only high-gloss surface.' },
        { k: 'COLOUR LOGIC', v: 'Lime is used only for sensor and joint hardware; green for the X marks; blue only for the lit face and the glove.' },
        { k: 'SAME RENDER', v: 'The same figure appears in the bottom panel of the 2025 reveal key art (09 §2b, ~75%).' }
      ]
    },
    {
      type: 'details',
      title: 'WHAT THE LENSES THROW',
      kicker: 'PRESS PLATE 007 // ZOOM',
      file: 'runners/recon-runner-blog-06.jpg',
      items: [
        { crop: [37, 3, 55, 35], caption: 'STACKED SENSOR RIG', note: 'This variant drops the dome entirely. The helmet is a stack of lime pods, each a square lens with a black crosshair. One lens over an eye glows red and throws a dashed red targeting box beside the face, which is pale blue and left exposed.' },
        { crop: [44, 62, 68, 90], caption: 'FOOTPRINT TRAIL', note: 'Glowing red cubes float at ankle height, and red grid footprints are printed on the floor behind the boot. The cubes follow the path the frame has walked.', ratio: '3/2' },
        { crop: [54, 70, 88.5, 100], caption: 'STANDARD PLATE', note: 'A lime floor panel stencilled STANDARD carries a large red footprint made of pixel bars, under a thin red projected grid. The red is drawn as light on the surface, not as paint.', ratio: '2/1' },
        { crop: [40, 42, 58, 74], caption: 'LIME HARDWARE', note: 'Grey legs over black boots. The lime pieces are hardware: a carabiner on the thigh, a strap on the knee pad and a cuff at the ankle. They repeat the helmet colour at the joints.' }
      ]
    },
    {
      type: 'gallery',
      title: 'HEAD SHEET',
      kicker: 'CRADLE // SHELL SELECT // ROW 2',
      layout: 'wide',
      plates: [
        {
          file: 'ui/cradle-menu-sentinel.jpg',
          crop: [4, 33, 22, 49],
          caption: 'LEFT TILE: RECON // RIGHT TILE: ASSASSIN',
          alt: 'Two shell portrait tiles from the in-game Shell Select grid: on the left a grey helmet with a lime A/O band, a lime box on top and an iridescent purple-blue dome visor; on the right a dark hood over a pale blue face.'
        }
      ],
      note: 'This is the in-game identity key. Seen at thumbnail size, the Recon tile shows the grey shell and its loop handle, a lime band stencilled A/O, the lime box on the crown and the white glyph on the dome. Here the visor shows purple and blue sheen, where the key art shows it black and the bio art shows it red. The dome does not have one fixed colour. It takes on the colour of the light around it.'
    },
    {
      type: 'notes',
      title: 'ECHO, DRONE, TRAIL',
      kicker: 'SENSOR SUITE',
      items: [
        { kicker: 'PRIME', title: 'Echo Pulse', body: 'Directional sonar pulses, sent the way the shell faces. In this file it is the shell\'s main output, and it is the part of the kit that has been patched.', src: WIKI, badge: 'COMMUNITY' },
        { kicker: 'TACTICAL', title: 'Tracker Drone', body: 'A seeking microbot that chases a target and inflicts Overheat. It is the only part of the kit that does harm, and it still works by locating the target first.', src: WIKI, badge: 'COMMUNITY' },
        { kicker: 'TRAIT', title: 'Interrogation', body: 'The shell is warned when an enemy pings it. A finisher on a downed runner pings that runner\'s crew. The trait turns a kill into fresh intel.', src: WIKI, badge: 'COMMUNITY' },
        { kicker: 'TRAIT', title: 'Stalker Protocol', body: 'Leaves a holographic trail behind targets whose shields are broken. The red footprints and floating cubes in press plate 007 match this description, but Bungie does not caption the plate.', src: 'FIELD OBSERVATION / PRESS PLATE 007', badge: 'SPECULATION' },
        { kicker: 'PATCH RECORD', title: 'Echo Pulse, July 2026', body: 'Base waves cut from 7 to 5, the gap between waves raised from 2.5 to 3 seconds, and ping waypoints shortened from 10 to 8 seconds. Bungie\'s note blamed the pulse for standoffs in high-tier play.', src: 'BUNGIE / STEAM NEWS: PATCH NOTES 2026-07-21', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'palette',
      title: 'SIGNAL COLOURS',
      kicker: 'MEASURED // THREE LIGHTINGS',
      groups: [
        {
          label: 'BIO ART // ORANGE-RED WASH',
          file: 'runners/ref-wiki-bioart-recon.png',
          hexes: ['#C32F04', '#C92B03', '#D23303', '#2030C7', '#167E2E', '#725E18', '#321D0C'],
          note: 'The wash is a single orange-red at 42% of saturated pixels. The only cool colours are the blue face plate and the green glove X.'
        },
        {
          label: 'LAUNCH KEY ART // DARK IN PALE',
          file: 'keyart/steam-library-hero.jpg',
          hexes: ['#254F55', '#174549', '#178957', '#0B4FB5', '#82B35B', '#ABD26B', '#85B8BA'],
          note: 'Measured inside crop 33,0,53,85. The haze lifts the black armour to teal-slate and pales the lime to a soft green.'
        },
        {
          label: 'CINEMATIC // RED-PINK FLOOD',
          file: 'runners/recon-cinematic-yt.jpg',
          hexes: ['#B50532', '#C2143C', '#8B0225', '#4F0418', '#080208', '#B59843'],
          note: 'From the manifest palette. Red is 61% of the frame and near-black 31%; the only lime is the type.'
        }
      ]
    },
    {
      type: 'timeline',
      title: 'SIGNAL LOG',
      kicker: 'APPEARANCES AND PATCHES',
      rows: [
        { when: '2025-04-12', text: 'Gameplay reveal key art shows the dark, lime-crowned head in its bottom trio; it is the same render as the launch key art.', src: 'BUNGIE / REVEAL KEY ART (09 §2b)', badge: 'OFFICIAL' },
        { when: '2026-03-05', text: 'Launch. Recon ships in the seven-shell launch roster.', src: DEV, badge: 'OFFICIAL' },
        { when: '2026-03-11', text: 'Rewards Pass update: a Recon style on the Season 1 free track.', src: 'BUNGIE / REWARDS PASS UPDATE', badge: 'OFFICIAL' },
        { when: '2026-04-13', text: 'Recon Shell Cinematic posted. The thumbnail floods the frame red-pink and cuts one red line through the visor.', src: 'BUNGIE / RECON SHELL CINEMATIC', badge: 'OFFICIAL' },
        { when: '2026-07-21', text: 'Patch notes reduce Echo Pulse waves, spacing and ping lifetime.', src: 'BUNGIE / STEAM NEWS: PATCH NOTES', badge: 'OFFICIAL' },
        { when: '2026-10-06', text: 'Nightfall Refresh: Echo Pulse given significant changes for crew-versus-crew fights.', src: 'BUNGIE / NIGHTFALL REFRESH AND SYMBIOSIS ROADMAP', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-REFERENCE',
      items: [
        { href: '/shells/assassin.html', label: 'ASSASSIN', kicker: 'ADJACENT TILE', note: 'Its tile sits beside Recon on the head sheet. The stealth body is the one a tracker exists to find.' },
        { href: '/shells/sentinel.html', label: 'SENTINEL', kicker: 'TRACKER', note: 'Prey Tracker is the roster\'s other pursuit tool.' },
        { href: '/zones/dire-marsh.html', label: 'DIRE MARSH', kicker: 'LAB SETTING', note: 'Press plate 007 is set in a lab stencilled nu, probably a NuCal facility (SPECULATION).' },
        { href: '/codex/#dire-marsh', label: 'CODEX: DIRE MARSH', kicker: 'RECORD' }
      ]
    }
  ]
};
