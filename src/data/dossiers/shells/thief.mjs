// Thief dossier. Images opened and pins checked with tools/pin-preview.py.
// Palette hexes: manifest palette (statue-02, cinematic-yt) and tools/measure/dominant.py (key-art face sub-crops).
export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'The body Bungie chose to sell the game with. Thief is the Collector\'s Edition statue, the box spine and a key-art face: a quilted white suit with + stitches, a white headband with a pixel screen, and a blue drone on a handheld controller.',
    src: 'BUNGIE / DELUXE AND COLLECTOR\'S EDITIONS',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'COVERT ACQUISITIONS ON FILE',
      kicker: 'CASE OPENED',
      lede: 'A loot-finding body, sold as merchandise.',
      paras: [
        {
          text: 'Bungie files Thief as a loot specialist, and its own description adds one word that the kit list does not: the piloted drone is a butterfly. That word comes back later in this file. Bungie publishes no personality and no threat evaluation for the frame, so the record reads three things only: the body, the kit and the merchandise built around it.',
          src: 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS',
          badge: 'OFFICIAL'
        },
        {
          text: 'Thief is the shell Bungie chose to sell as a physical object. The 1/6-scale Collector\'s Edition statue is a Thief. Bungie says the edition draws on Sekiguchi Genetics\' shell-weaving process, and it ships with a miniature WEAVEworm, the creature that grows runner bodies. The packaging is a layered hexagon that is unwrapped to reach the statue at its centre. The product is built the way the fiction says a shell is built.',
          src: 'BUNGIE / DELUXE AND COLLECTOR\'S EDITIONS; SPACE.COM / 2026-03-06',
          badge: 'OFFICIAL'
        },
        {
          text: 'The fan wiki lists the frame under the series name Icon, as female. Bungie\'s own Collector\'s Edition photograph confirms the series name: the box spine is printed THIEF / ICON in widely spaced capitals, and the side panel repeats ICON in a tall stencil face. Bungie has not said whether Icon is a product line, a model name or a Sekiguchi catalogue entry.',
          src: 'FANDOM WIKI / RUNNERS; BUNGIE / CE HERO IMAGE',
          badge: 'COMMUNITY'
        },
        {
          text: 'The community timeline places Thief-shell heists between 2872 and 2885, the same span in which illicit Destroyer shells appear and military shells are banned. If that holds, the frame was a known criminal tool before Tau Ceti. It was built for theft, then recognised for it. This file treats the dates as fan transcription of in-game text and does not build further on them.',
          src: 'MARATHONWIKI / LORE:TIMELINE',
          badge: 'COMMUNITY'
        }
      ]
    },
    {
      type: 'style',
      title: 'PADDED SUIT, BLUE DRONE',
      kicker: 'BODY INSPECTION',
      image: {
        file: 'runners/thief-runner-blog-05.jpg',
        crop: [20, 15, 85, 100],
        alt: 'Crop of the Thief press still: the drone at upper left, the crouched shell in a quilted white suit at right, holding a black controller, with a white headband and magenta eye lights.',
        caption: 'PRESS STILL, CROPPED TO DRONE AND BODY'
      },
      pins: [
        { x: 18.5, y: 14.7, label: 'DRONE', note: 'Blue four-arm quadcopter with a white body pod and printed type. Two pale blue thrust plumes hang below it. Wing-like arms sweep back, which may be why Bungie calls it a butterfly.' },
        { x: 71.1, y: 12.8, label: 'HEADBAND DISPLAY', note: 'White band with a dot-quilted face and a small black screen showing four blue pixels. A chevron, a circle and a boxed tag sit on the right side.' },
        { x: 70.3, y: 21.6, label: 'EYES AND CHEEK INK', note: 'Magenta lights in both eyes. Thin black lines run down from the brow over the eyes. A zigzag block of ink sits on the near cheek, with dark lips below.' },
        { x: 87.7, y: 46.7, label: '+ STITCH PAD', note: 'Padded elbow block in white with a black + cut into it, flecked with dark specks. The same + repeats on the knee and heel pads.' },
        { x: 62.7, y: 40.9, label: 'CONTROLLER', note: 'Black twin-grip handset with green and magenta buttons, held in grey jointed synthetic hands with lilac fingertips.' },
        { x: 73, y: 95, label: 'BARE TOES', note: 'The foot leaves its synthetic toes bare under a black stirrup sock. A white + heel pad sits behind it. It is a climber\'s foot, not a boot.' }
      ],
      notes: [
        { k: 'SILHOUETTE', v: 'Big padded torso and arms over thin white legs. The topknot sticks up above the band.' },
        { k: 'MATERIAL', v: 'Matte quilted white, cut by glossy black panel seams. Specks read as worn fabric, not paint.' },
        { k: 'LIGHT', v: 'Cool grey rain light. The only warm notes are the magenta eyes and the magenta tabs on the thigh.' }
      ]
    },
    {
      type: 'gallery',
      title: 'THE MARKETING FACE',
      kicker: 'STANDARD KEY ART',
      layout: 'wide',
      plates: [
        {
          file: 'keyart/standard-keyart-16x9.jpg',
          crop: [20, 58, 47, 100],
          caption: 'STANDARD KEY ART // BOTTOM-LEFT PANEL',
          alt: 'Close-up of a pale synthetic face behind a clear lens with black outline lines, green irises with pink pupil lights, black stencil marks on the cheeks, dark red lips and orange rain streaks.'
        }
      ],
      note: 'The launch key art gives a quarter of its frame to this face. The skin is pale and glossy, wet with droplets. A clear lens covers it, and only the lens edges show, as thin black lines around the eyes and nose. Each iris is green with a pink point of light. Small black type sits under each eye, a zigzag block marks one cheek and a tall glyph marks the other. Orange rain cuts across in diagonals. The identification as Thief rests on the cheek ink and the eye lights; it is graded SPECULATION at about 75% confidence (09 §2b).'
    },
    {
      type: 'details',
      title: 'THE COLLECTOR\'S FILE',
      kicker: 'SEIZED OBJECT',
      file: 'misc/collectors-edition-hero.jpg',
      items: [
        { crop: [12, 12, 37, 60], ratio: '1/1', caption: 'BOX SPINE AND LATTICE FIGURE', note: 'The spine reads THIEF / ICON. The front shows a white anatomical figure built from line lattice, with lime threads pouring from its mouth over the shoulders, like silk being spun. A lime pixel sticker carries a black insect glyph.' },
        { crop: [38, 15, 63, 40], ratio: '16/9', caption: 'STATUE HEAD AND SHOULDER', note: 'The same headband and topknot as the press still, with the same cheek ink. A boxed glyph and a red band mark the shoulder pad, and a black + sits on the forearm. The hand grips a black device (SPECULATION: the controller).' },
        { crop: [38, 60, 66, 84], ratio: '2/1', caption: 'RESIN BASE', note: 'A clear water block with marsh grass rising through it. Downed bodies lie in the silt below: a pink helmet and a navy pad stencilled UES in orange. A press hands-on says these are fallen UESC enemies. A white LED glows in the resin.' },
        { crop: [64, 68, 89, 92], ratio: '2/1', caption: 'BOMBYX MORI CARD', note: 'A pale green blister card holds a translucent green worm. The card is printed Bombyx Mori, the Latin name of the domestic silkworm, with Nexus and katakana below. The press lists it as a silkworm miniature; Bungie calls it a WEAVEworm.' }
      ]
    },
    {
      type: 'gallery',
      title: 'X-RAY CUT',
      kicker: 'CINEMATIC CONTACT SHEET',
      layout: 'pair',
      plates: [
        {
          file: 'motion-refs/2026-thief-shell-wr6Q9J4Z8dQ-storyboard.jpg',
          crop: [0, 14.3, 50, 42.8],
          caption: 'THIEF CINEMATIC // 10-14 S AND 20-24 S',
          alt: 'Ten storyboard frames: the shell climbing in green light, its face under purple registration crosses, a magenta triangle-tile wipe, a violet wireframe figure, the blue drone on the quilted back and a macro of + stitched pads.'
        },
        {
          file: 'motion-refs/2026-thief-shell-wr6Q9J4Z8dQ-storyboard.jpg',
          crop: [50, 14.3, 100, 42.8],
          caption: 'THIEF CINEMATIC // 15-19 S AND 25-29 S',
          alt: 'Ten storyboard frames: violet wireframe bodies beside green cylinders, the headband lowered over the eyes as a visor, a wireframe hand holding an orange glow, the drone in flight and a dark figure in a green corridor.'
        }
      ],
      note: 'Bungie\'s 64-second Thief cinematic grades nearly every frame in one chartreuse wash, then cuts to violet when the visor switches on. At 13 s purple registration crosses land on the face. At 14 s a magenta wipe of triangle tiles crosses the screen. From 15 s the world turns into pale wireframe bodies on violet. At 17 s the white headband sits low over the eyes, which suggests the band is the visor itself (SPECULATION). At 21 to 23 s the camera looks down on the back: the blue drone sits docked between quilted pads, then lifts off, and the pads show their + stitches in close-up. Frames are YouTube storyboard thumbnails, so detail is coarse.'
    },
    {
      type: 'notes',
      title: 'WHAT THE BODY SAYS',
      kicker: 'EXAMINER\'S READING',
      items: [
        { kicker: 'MOTIF', title: 'Butterfly, silkworm, shell', body: 'The cinematic opens on a real butterfly with blue and red wings clinging to a black post. The drone is a butterfly in Bungie\'s text, and the Collector\'s Edition worm card names the silk moth. The frame\'s imagery runs from worm to moth to woven body. This reading is ours.', src: 'BUNGIE / THIEF SHELL CINEMATIC, 0-3 S', badge: 'SPECULATION' },
        { kicker: 'MARK', title: 'The + is a registration mark', body: 'The black + stitched on the pads matches the purple crosses the cinematic lays over the face, and the red + marks scattered through the standard key art. On this body the brand\'s printing mark is sewn into the cloth. The shell looks proofed and approved, like a print sheet.', src: 'BUNGIE / CE HERO IMAGE; THIEF SHELL CINEMATIC, 13 S', badge: 'SPECULATION' },
        { kicker: 'KIT', title: 'Loot lit in its own colour', body: 'The wiki says the X-ray visor shows containers and hostiles in the colour of the best item they hold. At 18 s the cinematic shows a wireframe figure whose hand holds an orange glow. That fits the wiki, though the frame is too small to confirm it.', src: 'FANDOM WIKI / COVERT ACQUISITIONS', badge: 'COMMUNITY' }
      ]
    },
    {
      type: 'spec',
      title: 'STYLES ON FILE',
      kicker: 'PRODUCT SHEET',
      rows: [
        { k: 'STATUE', v: '1/6 scale, Collector\'s Edition centrepiece', badge: 'OFFICIAL' },
        { k: 'STATUE BUILD', v: 'Resin and PVC, just over 10.5 in tall; USB-powered LEDs in the base (Game Tyrant)', badge: 'REPORTED' },
        { k: 'CE CONTENTS', v: 'Silkworm miniature, embroidered patch, six postcards, Zero Step emblem and background (Game Tyrant)', badge: 'REPORTED' },
        { k: 'SERIES', v: 'Icon, female (fan wiki)', badge: 'COMMUNITY' },
        { k: 'BOX SPINE', v: 'Printed THIEF / ICON', badge: 'OFFICIAL' },
        { k: 'STYLE', v: 'Midnight Decay', badge: 'OFFICIAL' },
        { k: 'SKIN', v: 'Acid Abyss, Update 1.1.0.x patch notes; no image on file', badge: 'OFFICIAL' },
        { k: 'SHELL', v: 'Thief Weaverunner, Update 1.1.0.x patch notes; no image on file', badge: 'OFFICIAL' },
        { k: 'STYLE', v: 'Season 1 Rewards Pass, premium track', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'timeline',
      title: 'APPEARANCES',
      rows: [
        { when: '2025-04', text: 'Gameplay reveal key art. A white-hooded face with cheek ink sits in the bottom trio, identified as Thief at about 95%.', src: 'BUNGIE / GAMEPLAY REVEAL KEY ART (ID PER 09 §2B)', badge: 'SPECULATION' },
        { when: '2025-12', text: 'Standard key art. The pale face in the bottom-left panel, filed above as THE MARKETING FACE; the identification is graded at about 75%.', src: 'BUNGIE / DECEMBER 2025 PRESS KIT', badge: 'SPECULATION' },
        { when: '2026-01', text: 'Runner Shell Dev Insights describes the kit, and the press still of the drone and controller is released.', src: 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS', badge: 'OFFICIAL' },
        { when: '2026-01', text: 'Collector\'s Edition announced with the 1/6 Thief statue and a WEAVEworm miniature.', src: 'BUNGIE / DELUXE AND COLLECTOR\'S EDITIONS', badge: 'OFFICIAL' },
        { when: '2026-03-05', text: 'Launch. Thief ships among the first seven shells.', src: 'BUNGIE / INTRODUCING SEASONS', badge: 'OFFICIAL' },
        { when: '2026-03-06', text: 'A hands-on describes the hexagonal box, unwrapped layer by layer to reach the Thief at its centre, with a lenticular poster inside.', src: 'SPACE.COM / 2026-03-06', badge: 'REPORTED' },
        { when: '2026-03-23', text: 'Thief Shell Cinematic, 64 s: chartreuse wash, violet X-ray inserts, the name card assembled from slabs.', src: 'BUNGIE / MARATHON YOUTUBE', badge: 'OFFICIAL' },
        { when: 'S2 / 1.1.0.X', text: 'Patch notes list the Acid Abyss skin and the Thief Weaverunner shell.', src: 'BUNGIE / STEAM: MARATHON UPDATE 1.1.0.X', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'palette',
      title: 'WHITE ON CHARTREUSE',
      kicker: 'MEASURED',
      groups: [
        { label: 'STATUE WHITE', file: 'runners/thief-collectors-statue-02.jpg', hexes: ['#E7F2F8', '#E3EFF6', '#CBD4D9', '#A4ADAC', '#1F372C', '#1A4F28'], note: 'Cool blue-white studio and suit, one grey shadow step, then the marsh-grass greens. The last hex is the measured median of the grass hue bin.' },
        { label: 'CINEMATIC FLOOD', file: 'runners/thief-cinematic-yt.jpg', hexes: ['#C0E868', '#ADD46E', '#81B85A', '#39915C', '#277253', '#104037'], note: 'One hue family from bright chartreuse to bottle green. The white suit takes on the wash, so the body carries no colour of its own here.' },
        { label: 'KEY ART FACE', file: 'keyart/standard-keyart-16x9.jpg', hexes: ['#444F67', '#3F5F86', '#192223', '#E751BF', '#EA7221', '#5F1422'], note: 'Measured on the bottom-left panel (20,58,47,100) and on sub-crops of the eyes and lips: slate field, cool blue, near-black hair, pink eye light, orange rain, dark red lip.' }
      ]
    },
    {
      type: 'related',
      title: 'LINKED FILES',
      items: [
        { href: '/factions/sekiguchi.html', label: 'SEKIGUCHI GENETICS', kicker: 'MAKER', note: 'The shell-weaving process the Collector\'s Edition is built on.' },
        { href: '/codex/#weaveworms', label: 'WEAVEWORMS', kicker: 'CODEX', note: 'The creature in the blister card.' },
        { href: '/zones/dire-marsh.html', label: 'DIRE MARSH', kicker: 'ZONE', note: 'Marsh grass and water on the statue base (SPECULATION).' },
        { href: '/shells/triage.html', label: 'TRIAGE', kicker: 'MISFILED IMAGE', note: 'The Dev Insights drone still saved under the Thief name shows Triage and its cube drone.' },
        { href: '/shells/vandal.html', label: 'VANDAL', kicker: 'SHELL', note: 'Another white-headed, headset-wearing frame.' }
      ]
    }
  ]
};
