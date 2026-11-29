// Sentinel: shell dossier. Contract: src/data/dossiers/SCHEMA.md.
// Body-inspection file for the Season 2 defensive frame. It reads the shell as hardware:
// helmet and visor first, then armour, then stencils, then livery against its variants.
// Kit facts come from Bungie's Steam News posts (Welcome to Season 2, Combat Tuning Preview,
// updates 1.1.0, 1.1.5 and 1.1.9.2), read through the Steam News API.
export default {
  lede: {
    kicker: 'INSPECTION SUMMARY',
    text: 'The Season 2 defensive frame, and the face of Nightfall. It is stencilled like stock, painted in red camouflage and built to hold one patch of ground while it shoots explosives out of the air.',
    src: 'BUNGIE / WELCOME TO SEASON 2',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'DEFENSIVE STRATEGIST',
      kicker: 'ON FILE // SEASON 2',
      lede: 'First frame added after launch.',
      paras: [
        {
          text: 'Entry of record: Season 2, live 2026-06-02. Bungie introduced the frame in its Season 2 welcome post as a new shell for controlling space and defending areas. It framed the purpose with two scenes: shielding a crew from a rocket-drone barrage during a late exfil, and turning a fight against a team that is rushing in. It is the first shell added to the launch roster of seven.',
          src: 'BUNGIE / WELCOME TO SEASON 2 (STEAM NEWS, 2026-05-27)',
          badge: 'OFFICIAL'
        },
        {
          text: 'Two days later, Bungie’s tuning notes summed up the kit as area control and adaptability under pressure. They also announced ten runner cores for this frame alone, spread across the rarity tiers. Three were previewed. Reversal heals the frame over time after it finishes an Immobilized target. Wellness Beacon speeds up medical items for anyone near the Defender System. Eminent Domain drops intercepted runner grenades to the floor as loot. Bungie pitched that last core directly against grenade spam, so the counter-grenade role is Bungie’s own framing, not a press reading.',
          src: 'BUNGIE / SEASON 2 COMBAT TUNING PREVIEW (2026-05-29)',
          badge: 'OFFICIAL'
        },
        {
          text: 'Tuning on file. Mid-season, Bungie put a limit on the grenades a runner can bring into a run. In the same patch it compensated this frame. Snare Mine submunitions rose from 5 to 7 maximum damage against runners, and Signal Jammer stopped scrambling Prey Tracker. The developer note says a new shell’s potency is dialled in over time. With fewer grenades in the air, the frame had less to intercept, and Bungie paid it back in damage and intel.',
          src: 'BUNGIE / MARATHON UPDATE 1.1.5 (2026-07-21)',
          badge: 'OFFICIAL'
        },
        {
          text: 'Series and styles. The fan wiki files the frame under the series name Rampart, transcribed from in-game text. Bungie’s posts do not use that name. The in-game dossier line in this page’s threat block comes from the same fan transcription. No named styles or alternate liveries for this frame have turned up in any official post opened for this file.',
          src: 'FANDOM WIKI / RUNNERS (AS LOGGED IN RESEARCH 05)',
          badge: 'COMMUNITY'
        },
        {
          text: 'What the body says about its maker. Every mark on the frame is a count or a code: 0/2, 19, 03, TYP, AS-SG, C-2, C-3, 01 Set. None of them names a person. The camouflage is printed over a gloss shell that no forest would hide. That reads as a livery chosen for the catalogue, not for concealment. The examiner’s inference: a defensive appliance issued in numbered units, not a character.',
          src: 'INFERENCE FROM BUNGIE PRESS IMAGES',
          badge: 'SPECULATION'
        }
      ]
    },
    {
      type: 'style',
      title: 'THE NIGHTFALL FACE',
      kicker: 'S2 KEY ART // TEXTLESS',
      image: {
        file: 'keyart/s2-nightfall-keyart-16x9.jpg',
        crop: [45, 5, 92, 95],
        alt: 'The Sentinel shell in a boxy red helmet with a black blotch-camo visor fires a rifle to the right. A blue-white muzzle flash lights the scene, and a white block-built chest rig and red-and-white leg armour show below.',
        caption: 'SEASON 2 KEY ART // PRESS KIT // FIGURE ONLY'
      },
      pins: [
        { x: 33, y: 9.8, label: '0/2 CROWN', note: 'A white fraction printed at an angle on the black crown band. The same 0/2 recurs on the belt in the rain still below. What it counts is not stated.' },
        { x: 43.6, y: 16.7, label: 'BLOTCH CAMO VISOR', note: 'The face is one red shield with no visible eye slit. Black blotches with rounded, blunt ends break it up, set close together like a stencilled spot pattern rather than woodland camouflage.' },
        { x: 51.1, y: 27.8, label: '19/0 STRAP', note: 'White numerals on the shoulder strap, cut off at the edge, read 19/0. The rain still prints the same 19 across the whole chest plate.' },
        { x: 34, y: 55.6, label: 'WHITE BLOCK RIG', note: 'A chest rig of stacked white blocks, with a lime strap below. Two central shapes can be read as an O and a K. That monogram reading is SPECULATION; they may only be modular blocks.' },
        { x: 68, y: 37.8, label: 'BLUE MUZZLE FLASH', note: 'The gun fires white-blue, and the flash is the key light of the plate. It rims the helmet edge and sleeve in cobalt, while the shell’s own red paint stays the warmest colour on the figure.' },
        { x: 41.5, y: 83.3, label: 'RED AND WHITE LEGS', note: 'Dark red leg armour with white band segments at the knee, and boxy white pouches hung at both hips.' }
      ],
      notes: [
        { k: 'SILHOUETTE', v: 'Boxy helmet with a squared crown; block-built chest rig' },
        { k: 'MARKS', v: '0/2 on the crown, 19/0 on the strap' },
        { k: 'MATERIAL', v: 'Gloss red helmet shell, matte black sleeve with red panels' },
        { k: 'LIGHT', v: 'Cobalt night, one blue-white flash, an orange glow behind at left' }
      ]
    },
    {
      type: 'details',
      title: 'NUMBERS ON THE BODY',
      kicker: 'RAIN STILL // LEFT FIGURE',
      file: 'environments/s2-nightfall-03.jpg',
      items: [
        {
          crop: [24, 28, 44, 50],
          ratio: '8/5',
          caption: 'CHEST // 19 // 03',
          note: 'A white 19, as tall as the chest plate, printed on matte black. A smaller 03 sits rotated at its left edge, and a band of tiny glyph script rings the shoulder. A small 19/ repeats the number at the top of the plate.'
        },
        {
          crop: [25, 48, 45, 72],
          ratio: '3/2',
          caption: 'BELT // 0/2 // TYP',
          note: 'The crown fraction returns on a belt pad, 0/2, beside an empty ring mark. A rounded black pouch below carries a raised TYP tag. C-2 and C-3 labels sit on the grey blocks at the thigh.'
        },
        {
          crop: [29, 72, 45, 96],
          ratio: '6/5',
          caption: 'HIP BOX // AS-SG',
          note: 'A black box on the hip carries an eight-point star with one pink LED at its centre. Rotated type down its left side reads AS- and SG around an X, over a line of microtype. White clip blocks hold it to the belt.'
        },
        {
          crop: [14, 8, 36, 40],
          ratio: '5/4',
          caption: 'ARM // GLOVE // HELMET',
          note: 'The visor carries the same rounded black blotches as the key art, so the pattern holds from plate to plate. The red bracer carries a plus sign, a black screen and a pink light slit. Two buttons sit at the temple, and the glove is a hot pink against the crimson sleeve.'
        }
      ]
    },
    {
      type: 'notes',
      title: 'ZONE CONTROL',
      kicker: 'HOLDING GROUND',
      items: [
        {
          kicker: 'PRIME',
          title: 'A shelter with a magazine',
          body: 'The Defender System is a deployed laser platform that shoots down incoming grenades and missiles. It has a limited number of intercepts, so it can be emptied. Allies standing near it gain weapon stability and reload speed. It turns a patch of floor into a position that has to be held, not carried. Since 2026-07-21 it can no longer catch grenades while it fades out. Since 2026-10-06, grenades no longer stick to surfaces inside an ally’s radius.',
          src: 'BUNGIE / COMBAT TUNING PREVIEW; UPDATES 1.1.5, 1.1.9.2',
          badge: 'OFFICIAL'
        },
        {
          kicker: 'TACTICAL',
          title: 'Ground that bites',
          body: 'Snare Mine is a thrown proximity mine. It bursts into several submunitions that Immobilize whoever trips it. Bungie’s own suggested uses are stopping a Destroyer charging in with a shotgun, or crowd control under a UESC dropship. Submunition damage against runners was raised on 2026-07-21.',
          src: 'BUNGIE / COMBAT TUNING PREVIEW; UPDATE 1.1.5',
          badge: 'OFFICIAL'
        },
        {
          kicker: 'PASSIVE',
          title: 'Stronger when cornered',
          body: 'Castle Doctrine readies and reloads SMGs, pistols and shotguns faster the more hostiles are close by. Taking splash damage briefly raises Hardware, Firewall and Self-Repair Speed. Both halves reward a frame that stays put and gets crowded, which fits a shell built to hold one position.',
          src: 'BUNGIE / SEASON 2 COMBAT TUNING PREVIEW',
          badge: 'OFFICIAL'
        },
        {
          kicker: 'TRAIT',
          title: 'A cone of motion',
          body: 'Prey Tracker puts nearby moving enemies on the HUD radar, but only within a cone in front of the frame. Bungie suggests it for setting ambushes or for chasing down a fleeing Assassin. Since 2026-07-21, Signal Jammer no longer scrambles it.',
          src: 'BUNGIE / COMBAT TUNING PREVIEW; UPDATE 1.1.5',
          badge: 'OFFICIAL'
        },
        {
          kicker: 'EXAMINER’S NOTE',
          title: 'Where the kit hides',
          body: 'No official plate opened for this file shows the platform or the mine deployed. The closest visible candidate on the body is the star-marked AS-SG hip box with its single LED (environments/s2-nightfall-03.jpg). Reading it as the mine, or as a housing for the platform, is a guess.',
          src: 'BUNGIE PRESS KIT / S2 NIGHTFALL 03',
          badge: 'SPECULATION'
        }
      ]
    },
    {
      type: 'details',
      title: 'CHIP COLUMN AND RETICLE',
      kicker: 'SHELL SELECT RENDER // 3840 ZOOM',
      file: 'ui/cradle-menu-sentinel.jpg',
      items: [
        {
          crop: [30, 32, 46, 62],
          ratio: '1/1',
          caption: 'BACKPACK // CHIP GLYPHS',
          note: 'A column of pink rounded-square glyphs runs down the pack, each one an outlined chip with inner detail. A K and a β are printed among them. Under the menu’s glitch filter, each glyph trails vertical scan bars.'
        },
        {
          crop: [39, 60, 53, 78],
          ratio: '7/5',
          caption: 'RETICLE // 01 SET',
          note: 'A circle-and-cross reticle in four corner brackets, with a microtype stack beside it: 01 Set, ID-P, SN-C, MOD, #. Above it, a large partial word begins ch. The labels read like an inspection overlay. What they stand for is not stated.'
        },
        {
          crop: [50, 5, 72, 36],
          ratio: '5/4',
          caption: 'CROWN // 0/2 // SIDE-ON',
          note: 'Side-on, the crown fraction reads in lilac-white on the red helmet block. There is a small raised square at the front edge and a row of pink dash marks at the temple. The camo blotches wrap around the visor.'
        },
        {
          crop: [52, 40, 66, 58],
          ratio: '7/5',
          caption: 'TORSO // CROSS GLYPH',
          note: 'A white cross-shaped glyph with a dot beneath it sits on the dark torso, above a pink-lit curved panel. It is the one mark on this body that is a symbol rather than a number.'
        }
      ]
    },
    {
      type: 'gallery',
      title: 'NIGHT MARSH FOOTAGE',
      kicker: 'NIGHTFALL TRAILER // 2026-05-26',
      layout: 'triptych',
      plates: [
        {
          file: 'motion-refs/2026-s2-cinematic-a1i801SDrJA-storyboard.jpg',
          crop: [70, 0, 100, 12.4],
          caption: '14–18 S // TREELINE',
          alt: 'Three trailer frames of a runner with a red helmet walking through a dark forest at night under a blue sky.'
        },
        {
          file: 'motion-refs/2026-s2-cinematic-a1i801SDrJA-storyboard.jpg',
          crop: [30, 57.2, 60, 69.4],
          caption: '86–90 S // RED ARMOUR // TORCH',
          alt: 'Three trailer frames: a close view of red armour, a white torch cone in a foggy forest, and runners with red helmets and torches.'
        },
        {
          file: 'motion-refs/2026-s2-cinematic-a1i801SDrJA-storyboard.jpg',
          crop: [70, 71.5, 100, 83.7],
          caption: '114–118 S // FIRE // TORCH',
          alt: 'Three trailer frames: a burst of orange fire beside a red-helmeted runner, then two frames of torch beams in teal fog.'
        }
      ],
      note: 'Frames from the Season 2 cinematic trailer, taken from a contact sheet built from YouTube storyboard sprites, so each one is small. The grade is teal fog over near-black. The only warm colour is the red of helmets and armour, and white torch cones do the rest of the lighting. One frame at 114 s adds the sequence’s only orange, a burst of fire. The helmets are rounded red shells. Identifying these runners as the Sentinel frame is SPECULATION: the trailer copy names the shell, but no frame is captioned with it.'
    },
    {
      type: 'quotes',
      title: 'ON THE RECORD',
      kicker: 'BUNGIE // SEASON 2 POSTS',
      items: [
        { quote: 'made for carving out pockets of space within the battlefield and securing them with clever traps... and lethal force.', src: 'BUNGIE / SEASON 2 COMBAT TUNING PREVIEW', badge: 'OFFICIAL' },
        { quote: 'it can’t block those rocket drone barrages forever.', src: 'BUNGIE / WELCOME TO SEASON 2', badge: 'OFFICIAL' },
        { quote: 'The ultimate tool for countering throwable spam', src: 'BUNGIE / SEASON 2 COMBAT TUNING PREVIEW (EMINENT DOMAIN)', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'timeline',
      title: 'SEASON OF THE SENTINEL',
      kicker: 'SERVICE RECORD',
      rows: [
        { when: '2026-05-14', text: 'Bungie names a new defensive shell, Sentinel, as part of Season 2.', src: 'BUNGIE / LAUNCH, LEARNINGS, AND WHAT’S NEXT', badge: 'OFFICIAL' },
        { when: '2026-05-26', text: 'Season 2 cinematic trailer, Nightfall: teal fog, torch cones and red helmets.', src: 'BUNGIE / SEASON 2 CINEMATIC TRAILER (A1I801SDRJA)', badge: 'OFFICIAL' },
        { when: '2026-05-27', text: 'The Season 2 welcome post publishes the kit and the rocket-drone framing.', src: 'BUNGIE / WELCOME TO SEASON 2', badge: 'OFFICIAL' },
        { when: '2026-05-29', text: 'Combat tuning preview: kit details and ten Sentinel-only runner cores.', src: 'BUNGIE / SEASON 2 COMBAT TUNING PREVIEW', badge: 'OFFICIAL' },
        { when: '2026-06-02', text: 'Season 2 goes live with update 1.1.0: the Sentinel frame, Night Marsh and the Cradle.', src: 'BUNGIE / SEASON 2 IS NOW LIVE; UPDATE 1.1.0', badge: 'OFFICIAL' },
        { when: '2026-07-21', text: 'Update 1.1.5 limits grenades at infil and buffs Snare Mine and Prey Tracker.', src: 'BUNGIE / MARATHON UPDATE 1.1.5', badge: 'OFFICIAL' },
        { when: '2026-08-26', text: 'Sentinel Shell Cinematic posted, twelve weeks after the frame went live.', src: 'BUNGIE / SENTINEL SHELL CINEMATIC (4XKP_4MC5HM)', badge: 'OFFICIAL' },
        { when: '2026-10-06', text: 'Nightfall Refresh roadmap posted. Update 1.1.9.2 fixes grenades sticking inside a Defender System radius.', src: 'BUNGIE / NIGHTFALL REFRESH AND SYMBIOSIS ROADMAP; UPDATE 1.1.9.2', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'palette',
      title: 'CRIMSON AGAINST NIGHT',
      kicker: 'MEASURED // DOMINANT.PY',
      groups: [
        {
          label: 'KEY ART // CRIMSON ON COBALT',
          file: 'keyart/s2-nightfall-keyart-16x9.jpg',
          hexes: ['#6F1D2D', '#174FAC', '#1C3059', '#B8CEF5', '#668EE1', '#DF6A3B', '#0D0D20'],
          note: 'Helmet red #6F1D2D takes a third of a helmet sample, with #174FAC as its blue rim light. #B8CEF5 and #668EE1 are the flash core and halo. #DF6A3B is the orange glow at left, the only other warm colour.'
        },
        {
          label: 'RAIN STILL // ARTERIAL RED',
          file: 'environments/s2-nightfall-03.jpg',
          hexes: ['#A50701', '#B5000B', '#BB002E', '#FF7ACD', '#1C3061', '#2E2822', '#151916'],
          note: 'Sampled on the left figure only. Sleeve and helmet measure near-pure red. The glove, which reads hot pink to the eye, measures #BB002E. #FF7ACD is the hip-box LED, a few pixels at most.'
        },
        {
          label: 'BIO ART // CRIMSON TO VIOLET',
          file: 'runners/ref-wiki-bioart-sentinel.png',
          hexes: ['#A20512', '#DF110F', '#57040F', '#A4226E', '#990360', '#3E208A', '#361743'],
          note: 'The biography wash runs from a near-black crimson #57040F on the pack, through magenta #990360 at the base, to violet #3E208A behind the helmet.'
        }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-FILED',
      items: [
        { href: '/shells/destroyer.html', label: 'DESTROYER', kicker: 'SHELL', note: 'The shotgun rush Bungie says a Snare Mine should stop.' },
        { href: '/zones/dire-marsh.html', label: 'DIRE MARSH', kicker: 'ZONE', note: 'The day map whose night variant arrived with this frame.' },
        { href: '/codex/#night-marsh', label: 'NIGHT MARSH', kicker: 'CODEX', note: 'The dark Marsh of Season 2.' },
        { href: '/codex/#cradle', label: 'THE CRADLE', kicker: 'CODEX', note: 'Season 2 progression: runners empower the WEAVEworms that grow their bodies.' },
        { href: '/shells/assassin.html', label: 'ASSASSIN', kicker: 'SHELL', note: 'The fleeing target Bungie names for Prey Tracker.' }
      ]
    }
  ]
};
