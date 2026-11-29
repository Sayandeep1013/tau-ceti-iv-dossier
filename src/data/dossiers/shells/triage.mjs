// Triage dossier. Contract: src/data/dossiers/SCHEMA.md.
// Images: runners/triage-runner-blog-04.jpg (hero; details zoom only), runners/ref-wiki-bioart-triage.png (bio art; style zoom only),
// motion-refs/2026-launch-cinematic-vtw5BDpKgJM-storyboard.jpg (gallery), runners/triage-cinematic-yt.jpg (palette only).
// Pins and crops checked with tools/pin-preview.py; palette hexes from tools/measure/dominant.py and the manifest palette.
export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'A support frame built to keep a crew running: healing drones, onboard reboot hardware and combat buffs. The body is dressed as a hazard sign, with medical crosses mounted like warning plates on teal and black armour.',
    src: 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'FIELD MEDIC ON FILE',
      kicker: 'ARCHETYPE // KIT // SERIES',
      lede: 'Support hardware, not a bedside manner',
      paras: [
        {
          text: 'Bungie files Triage as the support frame. Its job is to keep itself and the rest of the crew in the run, and it does that with three kinds of tool: deployable healing drones, reboot hardware built into the body, and buffs that raise the crew\'s output in a fight. Bungie\'s own patch notes name the prime and the tactical, Reboot+ and Med-Drone, so the two core devices are on record in first-party text, not only in fan transcriptions.',
          src: 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS; BUNGIE PATCH NOTES',
          badge: 'OFFICIAL'
        },
        {
          text: 'The wiki transcription of the in-game file adds the rest. The frame belongs to the Aux series and carries a male voice. Two traits complete the kit: Shareware.exe, which routes consumables to allies through the drone, and Battery Overcharge, a weapon boost tied to heat.',
          src: 'FANDOM WIKI / RUNNERS; FANDOM WIKI / FIELD MEDIC',
          badge: 'COMMUNITY'
        },
        {
          text: 'One aggregator lists the prime as Capacitive Gauntlets. That name matches neither the wiki nor Bungie\'s patch notes, which both say Reboot+. This file treats it as an outdated or mistaken entry, possibly from an earlier build, and keeps it here only so a reader who meets it elsewhere knows where it came from.',
          src: 'YAHOO TECH / MARATHON RUNNER SHELLS, ABILITIES AND TRAITS',
          badge: 'REPORTED'
        },
        {
          text: 'The cinematic tagline sets survival next to violence, and the body follows that line. Its medical marks are not soft. The red crosses sit on hard ear modules, the chest cross is printed in caution yellow, and the scene around it is acid-lime pipework and striped barriers. The frame reads less like a nurse than like a piece of plant equipment marked so other machines can find it. Whoever built it expected the medic to work inside the danger zone, not behind it.',
          src: 'OBSERVATION / TRIAGE-RUNNER-BLOG-04.JPG, REF-WIKI-BIOART-TRIAGE.PNG',
          badge: 'SPECULATION'
        }
      ]
    },
    {
      type: 'style',
      title: 'SPLIT MASK',
      kicker: 'BIO ART // ZOOMED',
      image: {
        file: 'runners/ref-wiki-bioart-triage.png',
        crop: [25, 0, 80, 100],
        alt: 'Triage biography art in profile: a white faceted mask over a dark synthetic face with a green eye light, a red block module at the temple under a scan reticle, a tall black collar, a yellow tube over the shoulder, black wave stripes, a red cross-and-arrow emblem and a black C glyph on white armour, all under a lime glitch-mosaic wash.',
        caption: 'IN-GAME BIOGRAPHY ART // CROPPED TO THE HEAD AND TORSO'
      },
      pins: [
        { x: 14, y: 16.5, label: 'EYE LIGHT', note: 'A single green point sits at the corner of the eye slot. It is the only emissive in the plate, and it matches the green eyes in the gameplay still and the cinematic thumbnail.' },
        { x: 44.9, y: 8.5, label: 'TEMPLE MODULE', note: 'A red blocky module at the temple, with a second red block below it at the jaw. The plate\'s scan reticle, a circle with a + inside four L-brackets, is laid over it like a target lock.' },
        { x: 70.9, y: 35, label: 'COILED TUBE', note: 'A yellow line in a hard arc from the collar to the back. It reads as a fluid or power line, and it is the warmest colour in the plate.' },
        { x: 78.2, y: 51, label: 'WAVE STRIPES', note: 'Black wave-form stripes on a white shoulder panel, printed in parallel like a waveform readout or a hazard pattern bent into a curve.' },
        { x: 18.2, y: 55.5, label: 'CROSS-ARROW', note: 'A red geometric emblem built from offset blocks, a cross folded into an arrow shape, with a black arrow stencil beside it on the white panel.' },
        { x: 64, y: 77.7, label: 'C GLYPH', note: 'A large black C on a white back panel, with a slash and small line marks beside it. It is a stencil, not a logo: flat, heavy and unlabelled.' }
      ],
      notes: [
        { k: 'FACE', v: 'White facets cover the crown and the side of the head. The dark face shows only through the front, so the head reads as split down the profile.' },
        { k: 'COLLAR', v: 'A tall black padded collar rises behind the jaw and frames the face like a hood.' },
        { k: 'PLATE TREATMENT', v: 'The bio art is cut into displaced, re-tinted rectangular tiles on a grid of + registration marks, the same glitch-mosaic device seen on other shell bio art.' }
      ]
    },
    {
      type: 'details',
      title: 'MEDIC MARKINGS',
      kicker: 'GAMEPLAY STILL // ZOOMED',
      file: 'runners/triage-runner-blog-04.jpg',
      items: [
        {
          crop: [24, 22, 37, 45],
          caption: 'SPLIT FACE AND EAR MODULES',
          note: 'A white vertical bar runs from the crown down the nose, between a purple-dark lower face and white cheek panels. Green eye lights. A white + sits on the forehead. Red-and-white ear modules sit on both sides of the head. Small numbers are printed on one cheek, and the forearm reads "Mq EXC".'
        },
        {
          crop: [22, 40, 36, 80],
          ratio: '5/8',
          caption: 'CHEST RIG AND STICKER TAGS',
          note: 'A cream chest rig carries a yellow + with a split upper arm, the line "92EE/S" and a blue glyph beside a dot grid. Lower down: "92EE/S" again over a large 0, a mirrored "EE", "S8" on the thigh over a scatter of small numbers, and an "Mn" sticker with blue and purple squares. A white med box hangs at the hip.'
        },
        {
          crop: [56, 12, 85, 62],
          caption: 'MED-DRONE CUBES',
          note: 'Rounded white cubes in gloss plastic. Each outer cube carries a cobalt open-hand decal with + tiles on two fingertips, small codes (tz-45, nt-66, ti-2) and black registration pins. The centre cube shows a face made of perforated halftone squares, like a speaker grille.'
        },
        {
          crop: [35, 25, 62, 80],
          ratio: '7/8',
          caption: 'ATTACH TAPE AND BARRIER',
          note: 'Vertical edge tape repeats the word ATTACH down a lime post. Below it, a lime barrier carries broad black diagonal stripes. The scene, not the body, carries the hazard pattern, and the body is dressed to match it.'
        }
      ]
    },
    {
      type: 'spec',
      title: 'MED-DRONE',
      kicker: 'TACTICAL // UNIT INSPECTION',
      rows: [
        { k: 'FORM', v: 'A cluster of three rounded white cubes: a centre cube with a face, flanked by two cubes with hand decals. 09 §2b calls it the twin-cube drone.', badge: 'OFFICIAL' },
        { k: 'FACE (STILL)', v: 'Perforated halftone squares on the centre cube, two eyes and a mouth, crossed by thin black alignment lines.', badge: 'OFFICIAL' },
        { k: 'FACE (CINEMATIC)', v: 'A glowing smiley on the white centre cube, between two blue cubes, with thruster glow below. Seen in the cinematic thumbnail.', badge: 'OFFICIAL' },
        { k: 'DECAL', v: 'Cobalt open hands on offset cobalt backing plates, with + tiles at the fingertips.', badge: 'OFFICIAL' },
        { k: 'COLOUR', v: 'The drone follows the Triage\'s cosmetic colour scheme, so the cube livery changes with the shell\'s skin.', badge: 'OFFICIAL' },
        { k: 'LINKED TRAIT', v: 'Shareware.exe: consumables are passed to allies through the drone.', badge: 'COMMUNITY' },
        { k: 'BEHAVIOUR', v: 'In both official images the drone has a face and its own position in frame, so it reads as a second character.', badge: 'SPECULATION' }
      ]
    },
    {
      type: 'gallery',
      title: 'GREEN EYES ON FILM',
      kicker: 'LAUNCH CINEMATIC // CONTACT SHEET',
      layout: 'triptych',
      plates: [
        {
          file: 'motion-refs/2026-launch-cinematic-vtw5BDpKgJM-storyboard.jpg',
          crop: [15, 0.8, 40, 9.9],
          caption: '10–15 S // FACE WITH WHITE FACETS AND GREEN EYES',
          alt: 'Contact-sheet frames at 10 and 15 seconds of the launch cinematic: a blue-lit synthetic face with white facet panels and green eye lights.'
        },
        {
          file: 'motion-refs/2026-launch-cinematic-vtw5BDpKgJM-storyboard.jpg',
          crop: [25, 10.8, 50, 19.9],
          caption: '65 S // TILTED FACE, GREEN EYE LIGHTS',
          alt: 'Contact-sheet frame at 65 seconds: a tilted face with white panels, green eye lights and a crossed mark, in blue light.'
        },
        {
          file: 'motion-refs/2026-launch-cinematic-vtw5BDpKgJM-storyboard.jpg',
          crop: [75, 40.8, 100, 49.9],
          caption: '240–245 S // SPLIT WHITE-AND-DARK FACE',
          alt: 'Contact-sheet frames at 240 and 245 seconds: a runner with red face markings, then a face split into white and dark halves with green eyes.'
        }
      ],
      note: 'SPECULATION. These frames come from the launch cinematic by Harmony Korine and Sam Goldwater (2026-03-03), read from an assembled storyboard sheet. Bungie does not name the faces. The white vertical facets and green eye lights match the Triage head, so this file reads them as Triage at below 90% confidence. The 240 s frame shows a different runner and is kept for context. A 110 s frame with green lights was set aside because its helmeted head does not match.'
    },
    {
      type: 'notes',
      title: 'DEFIBRILLATOR AND OVERCHARGE',
      kicker: 'IN THE FIELD',
      items: [
        {
          kicker: 'PRIME',
          title: 'REBOOT+',
          body: 'A defibrillator that revives downed crew from range and sends an EMP into nearby hostiles. A revive tool that also hurts is the tagline in hardware. The name is on record in Bungie\'s patch notes; the effect text comes from the wiki.',
          src: 'FANDOM WIKI / FIELD MEDIC; BUNGIE PATCH NOTES (NAME)',
          badge: 'COMMUNITY'
        },
        {
          kicker: 'TRAIT',
          title: 'BATTERY OVERCHARGE',
          body: 'A weapon boost linked to heat. Shield breaks made with volt weapons trigger an EMP. The medic is meant to deal damage as well as repair it.',
          src: 'FANDOM WIKI / FIELD MEDIC',
          badge: 'COMMUNITY'
        },
        {
          kicker: 'FILING CORRECTION',
          title: 'THE PICKPOCKET STILL',
          body: 'The Dev Insights still saved as a Thief pickpocket-drone image is the same render as the Triage gameplay still: same chest tags, same thigh stickers, same cube drone. Thief\'s real drone is a blue quadcopter flown with a handheld controller. This file reads the still as Triage at about 95%.',
          src: 'RESEARCH 09 §2B / VISUAL COMPARISON',
          badge: 'SPECULATION'
        }
      ]
    },
    {
      type: 'palette',
      title: 'LIME, NAVY, COBALT',
      kicker: 'MEASURED',
      groups: [
        {
          label: 'BIO ART // ACID LIME',
          file: 'runners/ref-wiki-bioart-triage.png',
          hexes: ['#66AA4E', '#72A92F', '#6CAB46', '#3D5C43', '#1D3E43', '#661409', '#776B25'],
          note: 'The lime wash leads, over a dark teal field. The red of the temple module and the cross-arrow emblem, and the muted yellow of the tube, are the only warm notes.'
        },
        {
          label: 'CINEMATIC // NAVY AND CYAN',
          file: 'runners/triage-cinematic-yt.jpg',
          hexes: ['#062144', '#053461', '#0F2124', '#2C5769', '#010D28', '#87B980', '#041228'],
          note: 'The cinematic moves the frame into night: about two thirds blue and cobalt, with a single pale lime-green for the type and the glow.'
        },
        {
          label: 'MED-DRONE // COBALT ON WHITE',
          file: 'runners/triage-runner-blog-04.jpg',
          hexes: ['#172F5F', '#536176', '#626381', '#555968', '#1F87AE', '#3D4919'],
          note: 'Measured inside the drone crop (56,12,85,62). The white cubes read as cool grey-violet under the scene light. The cobalt bin alone covers about a quarter of the crop\'s pixels.'
        }
      ]
    },
    {
      type: 'timeline',
      title: 'ON THE RECORD',
      kicker: 'APPEARANCES',
      rows: [
        { when: '2026-01', text: 'The gameplay still of Triage and the cube drone is issued in Bungie\'s Runner Shell Dev Insight press kit (file path dated 2026/01).', src: 'BUNGIE / PRESS.BUNGIE.COM', badge: 'OFFICIAL' },
        { when: '2026-03-03', text: 'Launch cinematic by Harmony Korine and Sam Goldwater. Faces that match the Triage head appear in its opening and middle acts.', src: 'BUNGIE / MARATHON YOUTUBE; STASH MEDIA', badge: 'SPECULATION' },
        { when: '2026-05-20', text: 'Triage Shell Cinematic posted to Steam News.', src: 'BUNGIE / STEAM NEWS', badge: 'OFFICIAL' },
        { when: 'UNDATED', text: 'Patch notes confirm that Med-Drones follow the shell\'s cosmetic colour scheme. No named Triage styles are on file.', src: 'BUNGIE PATCH NOTES', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-REFERENCE',
      items: [
        { href: '/shells/thief.html', label: 'THIEF', kicker: 'MISFILED IMAGE', note: 'The Dev Insights drone still filed under its name shows Triage.' },
        { href: '/factions/nucaloric.html', label: 'NUCALORIC', kicker: 'HEALTH AND SAFETY', note: 'The faction that trades in shields, patch kits and regen.' },
        { href: '/factions/sekiguchi.html', label: 'SEKIGUCHI GENETICS', kicker: 'SHELL MAKER', note: 'Its WEAVEworm silk grows the bodies.' },
        { href: '/codex/#weaveworms', label: 'WEAVEWORMS', kicker: 'CODEX', note: 'What a shell body is made of.' },
        { href: '/zones/perimeter.html', label: 'PERIMETER', kicker: 'ZONE', note: 'The still\'s location is not identified; compare its industrial lime.' }
      ]
    }
  ]
};
