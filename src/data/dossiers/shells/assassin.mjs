// Assassin shell dossier. Contract: src/data/dossiers/SCHEMA.md.
// Sources: docs/research/05-runners-factions.md §2.2, 09-visual-analysis.md §1, §2a, §2b.
// Every visual identification of the Assassin outside the bio art is SPECULATION (09 §2b).
// Palette hexes: tools/measure/dominant.py on the files and boxes named in each group note.

const DEV = 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS';
const WIKI = 'FANDOM WIKI / RUNNERS';
const KIT = 'FANDOM WIKI / SHADOW AGENT';

export default {
  lede: {
    kicker: 'BODY INSPECTION // SHADOW AGENT',
    text: 'Bungie sells this frame on smoke and camouflage, and every official plate hides it. The file reads what survives the concealment: a deep hood, a pale synthetic face with red pinpoint eyes, and lavender pixel camo.',
    src: DEV,
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'SHADOW AGENT ON FILE',
      kicker: 'PRODUCT, NOT PERSON',
      lede: 'A body specified for not being seen',
      paras: [
        {
          text: 'Bungie describes the Assassin by its equipment alone. The shell carries synthetic smoke and camouflage systems, and Bungie names two uses for them: setting up strikes the target never sees, and breaking contact to take cover when a fight turns. The text gives the frame no voice, history or temperament. This file treats it the same way, as a product with one function. That function is concealment, and the art direction obeys it. In every official image on file the frame is partly hidden: behind a hull, under a hood, inside smoke or at the edge of the light.',
          src: DEV,
          badge: 'OFFICIAL'
        },
        {
          text: 'Fan transcriptions of the in-game roster list two series for this shell: Void, voiced male, and Silhouette, voiced female. No other shell has more than one series on file, and the date Silhouette was added is not recorded. The archive holds no image tied to either series, so the file cannot say whether the two differ in body or only in voice. The series names are community records, not Bungie copy.',
          src: WIKI,
          badge: 'COMMUNITY'
        },
        {
          text: 'Bungie patch notes state that the smoke puck, the thrown disc that starts the cloud, changes its look with the equipped shell style. The concealment is therefore part of the livery: a new style buys a new cloud. Two Assassin styles are on file. Midnight Decay shipped with the Deluxe and Collector\'s editions. Spectral Mist was sold in the Season 2 Steam bundle. Bungie has published imagery of the first; no image of Spectral Mist is in the archive.',
          src: 'BUNGIE / PATCH NOTES; BUNGIE / DELUXE AND COLLECTOR\'S EDITIONS; BUNGIE / UPDATE 1.1.0',
          badge: 'OFFICIAL'
        },
        {
          text: 'Among the covert shells, the Assassin shows the most human face. Thief inks its cheeks and Recon hides behind a dome visor; the Assassin face is smooth, grey-blue and modelled with a human nose and lips. That makes it the largest pale surface on a dark body, and the art treats it as a liability. Every plate below keeps it turned down, half-lit or under the hood rim.',
          src: 'OUR READING / RUNNERS/REF-WIKI-BIOART-ASSASSIN.PNG',
          badge: 'SPECULATION'
        }
      ]
    },
    {
      type: 'style',
      title: 'CROUCH IN THE LOCKERS',
      kicker: 'HEADLINE PLATE // STEAM STORE STILL',
      image: {
        file: 'color-refs/steam_ss09.jpg',
        crop: [55, 22, 100, 75],
        alt: 'A hooded runner in lavender and white pixel camo crouches forward with a pale sidearm, in front of orange hazmat suits hanging in a pink-neon locker room.',
        caption: 'Steam store still. A hooded runner advances past hanging NuCal hazmat suits. Identified as the Assassin by hood and camo, which match the hero still: SPECULATION.'
      },
      pins: [
        { x: 23, y: 11.7, label: 'HOOD', note: 'A deep, soft hood. Under the magenta tube it reads as one black mass from crown to shoulder blade, the darkest shape in the room.' },
        { x: 22, y: 27, label: 'FACE', note: 'The only skin-tone surface in the frame: pale, smooth and turned down, with the eye socket lost in shadow under the hood rim.' },
        { x: 36.3, y: 33.6, label: 'PIXEL CAMO', note: 'Lavender and pale blue blocks on a white ground across the upper arm. The pink light turns the white rose, but the stepped pixel edges still read.' },
        { x: 28.7, y: 38.7, label: 'CHECKER TAG', note: 'A black and white checkerboard patch on the outer sleeve. The same tag repeats at the hip and on the night-rain plate below.' },
        { x: 46.5, y: 60.5, label: 'HIP TAGS', note: 'More checker tags along the belt line, over a white camo thigh panel. The tags are the frame\'s only hard-edged graphic marks.' },
        { x: 16.5, y: 60, label: 'SIDEARM', note: 'A pale, squared-off sidearm with a short stencil on its top and a small cyan light near the muzzle. It is drawn as a slab, with no curves.' }
      ],
      notes: [
        { k: 'SCENE', v: 'Pink-neon locker room; the wall behind is covered in hand-written "THANKGODITSYOU" graffiti.' },
        { k: 'LIGHT', v: 'One magenta tube. The hazmat suits go orange, the camo goes rose, the hood stays black.' },
        { k: 'POSE', v: 'Low, forward and moving: the frame is caught between two covers.' },
        { k: 'ID', v: 'Hood plus lavender pixel camo, matched to the hero still. SPECULATION.' }
      ]
    },
    {
      type: 'details',
      title: 'WHAT THE DARK HIDES',
      kicker: 'HERO STILL, ZOOMED',
      file: 'runners/assassin-runner-blog-02.jpg',
      items: [
        { crop: [20, 14.5, 36, 35.8], ratio: '4/3', caption: 'TWIN RED EYE LIGHTS', note: 'Two pinpoint red lights in a dark band across the eyes, with two small pale squares on the brow above them: the pixel marks of the head sheet. Nose and lips below are modelled as a human face.' },
        { crop: [10, 37, 40, 63.7], ratio: '2/1', caption: 'CAMO SLEEVE, MARKED GLOVES', note: 'Lavender pixel camo on the sleeve and a pale glove crossed by a dark double-bar glyph, with chevrons at the cuff. Checker tags sit at the waist behind the fist. The white panels hold even at this exposure.' },
        { crop: [76, 10, 94, 74], ratio: '1/2', caption: 'THE PATROL IT HIDES FROM', note: 'A UESC security robot walks the far side of the room: "UESC" stencilled on its head block, a "6" on shoulder and leg, and a glowing red strip down its back. Shell and hunter share one frame.' },
        { crop: [41, 85, 55, 100], ratio: '5/3', caption: 'R4 ON THE HULL', note: 'The hull that blocks the left of the frame carries an "R4" stencil on a red band, set on a diagonal. It is the only legible mark on the wall that hides the shell.' }
      ]
    },
    {
      type: 'style',
      title: 'THE FACE IN THE RAIN',
      kicker: 'SEASON 2 PRESS STILL',
      image: {
        file: 'environments/s2-nightfall-03.jpg',
        crop: [60, 44, 82, 100],
        alt: 'A hooded runner with red eye lights and pale pixel marks on the brow aims a rifle in night rain, wearing pale blue camo with checker tags at the hips.',
        caption: 'Season 2 press still, right-hand figure only. The clearest face on file. Identified as the Assassin by hood, brow marks and camo: SPECULATION.'
      },
      pins: [
        { x: 61.6, y: 9.1, label: 'MESH HOOD', note: 'Close up the hood is a fine black mesh with a regular weave, not loose cloth. It holds a rounded, rigid line around the face.' },
        { x: 69.9, y: 15.3, label: '8 8 MARKS', note: 'Two pale pixel glyphs, read as "8" and "8", one above each eye. They match the Assassin portrait in the in-game head sheet.' },
        { x: 58.6, y: 19.4, label: 'EYE LIGHTS', note: 'Red pinpoint eye lights, the only warm points on the head. The rest of the face sits in grey-blue shadow.' },
        { x: 62, y: 22.8, label: 'FACE BAND', note: 'A pale grey band crosses the lower face at mouth level, between the dark eye zone and the collar.' },
        { x: 56.9, y: 34.7, label: 'GLOVES', note: 'Pale camo gloves with dark bar glyphs over the knuckles. The far glove adds a cross mark and a row of chevrons at the cuff.' },
        { x: 27, y: 76, label: 'CHECKER TAGS', note: 'Checker tags at the belt and on the thigh. Here the camo reads cold blue, not lavender: the pattern is pale enough to take the colour of any room.' }
      ],
      notes: [
        { k: 'LIGHT', v: 'Teal-black night rain; measured field #0B1212.' },
        { k: 'CAMO', v: 'Measured #243C4C on the thigh panel: the same pattern as the locker plate, a different world colour.' },
        { k: 'OUT OF FRAME', v: 'The Sentinel to the left and a UESC sign to the right. This crop keeps the hooded figure only.' }
      ]
    },
    {
      type: 'gallery',
      title: 'OTHER SIGHTINGS',
      kicker: 'STYLE AND TRAILER',
      layout: 'pair',
      plates: [
        {
          file: 'runners/midnight-decay-cosmetics-composite.jpg',
          crop: [0, 3, 32, 60],
          caption: 'MIDNIGHT DECAY // LEFT FIGURE, READ AS ASSASSIN (SPECULATION, ~80%)',
          alt: 'A runner in a hard black helmet-hood stencilled OA 0923, with a pale blue face and a red eye, aiming a pistol in falling snow; acid-green clips on the back rig.'
        },
        {
          file: 'motion-refs/2025-gameplay-reveal-uZRGDZCl9pg-storyboard.jpg',
          crop: [50, 33.5, 75, 41.5],
          caption: 'GAMEPLAY REVEAL, 45 AND 46 S // HOODED FIGURE (SPECULATION)',
          alt: 'Two trailer frames of a hooded head lit from one side, beside a standing body figure and a tall S glyph, on black.'
        }
      ],
      note: 'Midnight Decay replaces the soft hood with a hard helmet-hood stencilled "OA 0923". It keeps the pale blue face and the red eye, and adds acid-green clips, cobalt splatter and a yellow arm band. In the trailer frames the hooded head is side-lit on black next to a standing body diagram; the right edge of the strip shows the start of the 47 s frame.'
    },
    {
      type: 'notes',
      title: 'HOW IT VANISHES',
      kicker: 'CONCEALMENT CHAIN',
      items: [
        { kicker: 'PRIME', title: 'A LINE, NOT A CLOUD', body: 'Smoke Screen is a thrown disc that lays down a row of smoke fields. A row can screen a route as well as a position.', src: KIT, badge: 'COMMUNITY' },
        { kicker: 'TACTICAL', title: 'NO SMOKE NEEDED', body: 'Active Camo makes the frame invisible on its own. It is the one piece of the kit that does not depend on a cloud.', src: KIT, badge: 'COMMUNITY' },
        { kicker: 'TRAIT', title: 'LANDING IN COVER', body: 'Shadow Dive turns an aerial slam into a smoke deployment, so the frame arrives inside its own screen.', src: KIT, badge: 'COMMUNITY' },
        { kicker: 'TRAIT', title: 'THE CHAIN', body: 'Shroud grants camouflage automatically while the frame stands in smoke. The systems stack: cloud first, then the body fades inside it.', src: KIT, badge: 'COMMUNITY' },
        { kicker: 'MEASURED', title: 'DARKNESS ON PURPOSE', body: 'Bungie\'s hero still is the darkest shell image on file: mean luminance L 20, with 52.6% of pixels below L 20, and 99% of its saturated pixels in the magenta band. A wall fills the left 40% of the frame. Reading the darkness as the kit made visible is our inference.', src: 'BUNGIE / RUNNER SHELL PRESS KIT, ASSASSIN-RUNNER-BLOG-02.JPG (MEASURED, RESEARCH 09)', badge: 'SPECULATION' }
      ]
    },
    {
      type: 'spec',
      title: 'SERIES AND STYLES',
      kicker: 'REGISTRY',
      rows: [
        { k: 'SERIES A', v: 'Void, male voice', badge: 'COMMUNITY' },
        { k: 'SERIES B', v: 'Silhouette, female voice; date added unknown', badge: 'COMMUNITY' },
        { k: 'STYLE', v: 'Midnight Decay, Deluxe and Collector\'s editions', badge: 'OFFICIAL' },
        { k: 'STYLE', v: 'Spectral Mist, Season 2 Steam bundle (Update 1.1.0); no image on file', badge: 'OFFICIAL' },
        { k: 'SMOKE PUCK', v: 'Changes appearance with the equipped style', badge: 'OFFICIAL' },
        { k: 'ID CONFIDENCE', v: 'About 85% for the hero still; about 80% for the Midnight Decay figure', badge: 'SPECULATION' }
      ]
    },
    {
      type: 'palette',
      title: 'LIGHT AROUND IT',
      kicker: 'MEASURED, NOT PAINTED',
      groups: [
        { label: 'BIO ART WASH', file: 'runners/ref-wiki-bioart-assassin.png', hexes: ['#062EA7', '#033ECA', '#0C38AD', '#685FAE', '#DBBAE5', '#B3C5E8', '#031728'], note: 'Ultramarine field, lavender lower left, the pink bar, the pale blocks and the hood shadow. The single red eye is too small to register.' },
        { label: 'PINK LOCKER', file: 'color-refs/steam_ss09.jpg', hexes: ['#711350', '#6C133F', '#831B3A', '#93206A', '#952639', '#76205C', '#2A0517'], note: 'Room flood, graffiti wall, a hazmat suit, the camo sleeve under the tube light and the face shadow.' },
        { label: 'NIGHT RAIN', file: 'environments/s2-nightfall-03.jpg', hexes: ['#0B1212', '#243C4C', '#2F4E66', '#1B3148', '#090B0B', '#476002'], note: 'Field, thigh and shoulder camo, rain-lit blue, the shadowed legs and the lime accent on the rifle.' },
        { label: 'MIDNIGHT DECAY', file: 'runners/midnight-decay-cosmetics-composite.jpg', hexes: ['#A6B6C5', '#4D4E4C', '#9AFA54', '#25318A', '#80181F', '#A28C31'], note: 'Left figure: snow field, gunmetal helmet-hood, acid clip, cobalt splatter, red eye and the yellow arm band.' }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-FILED',
      items: [
        { href: '/shells/thief.html', label: 'THIEF', kicker: 'COVERT SHELL', note: 'The other hooded shell: a white padded hood and inked cheeks.' },
        { href: '/shells/recon.html', label: 'RECON', kicker: 'ITS HUNTER', note: 'An echo pulse is the natural counter to a body built to vanish.' },
        { href: '/factions/uesc.html', label: 'UESC', kicker: 'THE PATROL', note: 'The robot in the hero still wears its stencil.' },
        { href: '/factions/nucaloric.html', label: 'NUCALORIC', kicker: 'THE LOCKERS', note: 'In the full locker still, one hanging hazmat suit carries an "NU" stencil. The faction link is our reading.' },
        { href: '/codex/#night-marsh', label: 'NIGHT MARSH', kicker: 'CODEX', note: 'Season 2 night conditions, as in the rain plate.' }
      ]
    }
  ]
};
