// Bishop: UESC body-inspection file, still open. Ships with Symbiosis on 2026-12-08;
// this record covers only what Bungie has shown (one splash, one cinematic, seconds of trailer).
export default {
  lede: {
    kicker: 'FILE SUMMARY // OPEN',
    text: 'An unreleased melee frame, filed early. Bungie has shown one splash, one cinematic and a few seconds of trailer. The examiner reads a samurai built as a product: fin crest, blade, lacquer red and a serif 99.',
    src: 'BUNGIE / THE FUTURE OF MARATHON',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'HUNTER KILLER, PENDING',
      kicker: 'ARCHETYPE AND PROVENANCE',
      lede: 'Strike first. The rest is unfiled.',
      paras: [
        {
          text: 'Bungie introduced the frame on 2026-09-24 with a label of its own: a high-performance robot samurai. That label, more than the role, is what the images follow. It places the body with the close-range strikers on the roster, not the holders or the support frames, and both the cinematic thumbnail and the trailer frames show it carrying a long blade.',
          src: 'BUNGIE / THE FUTURE OF MARATHON, 2026-09-24',
          badge: 'OFFICIAL'
        },
        {
          text: 'The record is open because the shell does not exist in the game yet. A cinematic went up on 2026-11-24, and the frame ships with the Symbiosis update on 2026-12-08, alongside the fungal Perimeter and the permanent PvE mode. Until then the file holds the archetype, three sets of images and a release date. Bungie\'s September development update had already promised an unnamed new shell for that update before the name was public.',
          src: 'BUNGIE / BISHOP SHELL CINEMATIC; DEVELOPMENT UPDATE, 2026-09-14',
          badge: 'OFFICIAL'
        },
        {
          text: 'Prime, tactical and traits have not been published. Neither have the maker, the series name or the voice that other shells carry in community records. The fan wiki confirms the gap as of this filing. What can be examined now is the body itself, and the body says a great deal about who designed it and what it is for.',
          src: 'FANDOM WIKI / BISHOP',
          badge: 'DATA PENDING'
        }
      ]
    },
    {
      type: 'gate',
      title: 'KIT FILE',
      gateTitle: 'KIT NOT YET FILED',
      body: 'PRIME: WITHHELD. TACTICAL: WITHHELD. TRAITS: WITHHELD. Bungie has published no ability names for this frame. The Expedition deep dive schedules Dev Insights Part 2 for 2026-12-01. The frame enters the field with Symbiosis on 2026-12-08. This record is due after that date. Nothing below this line describes how the shell plays.',
      src: 'BUNGIE / DEV DEEP DIVE: EXPEDITION, PHASE 1',
      badge: 'DATA PENDING'
    },
    {
      type: 'style',
      title: 'SAMURAI GRAMMAR',
      kicker: 'SPLASH ART // LEFT TWO THIRDS',
      image: {
        file: 'runners/ref-wiki-bishop-splash.jpg',
        crop: [0, 0, 65, 100],
        alt: 'Close view of the Bishop splash: two flat translucent pink fins behind a white egg-shaped head plate marked 99 in black italic serif, a glowing white-violet V and checker face emitter, red angular plates stencilled MT., R and ESC, a yellow OOJ label over white sawtooth graphics, and a rose glyph in the left HUD column, all under red motion smear.',
        caption: 'BISHOP SPLASH ART // CROPPED TO THE BODY AND THE LEFT HUD COLUMN'
      },
      pins: [
        { x: 25.4, y: 10.7, label: 'FIN CREST', note: 'Two flat plates sweep back from the head like the crest on a kabuto helmet. They are translucent: the red light passes through them and turns pink. They are the only see-through parts on the body.' },
        { x: 38.5, y: 16, label: '99 HEAD PLATE', note: 'The back of the head is a white egg-shaped shell, scuffed and slightly glossy. A black 99 sits on it in an italic serif with ball terminals, like a racing number. Every other mark on the frame is a square stencil sans.' },
        { x: 33.8, y: 42, label: 'FACE EMITTER', note: 'The face is not a visor. It is a light panel built from white-violet blocks in a V with a checker step, scored with fine horizontal lines like a screen. Blue fringing bleeds off its edges.' },
        { x: 70.8, y: 42, label: 'MT. BLOCK', note: 'A red shoulder block carries MT. in large white stencil letters, with a small crosshair and a dark R below it. Three white arrows point down the arm above it.' },
        { x: 64, y: 71, label: 'OOJ AND STRIPES', note: 'A yellow OOJ label tops a plate covered in white sawtooth graphics, a tiger-stripe pattern broken into hard triangles. ESC with a smaller 3X sits on the block beside it.' },
        { x: 2.5, y: 66.2, label: 'ROSE GLYPH', note: 'A white rose on a stem sits in the left HUD column, between strings about archive access and shell provisioning. Its meaning is not on file.' }
      ],
      notes: [
        { k: 'SAMURAI CUES', v: 'Crest, blade and lacquer red. All three are drawn from Japanese armour, laid over a blocky machine body.' },
        { k: 'TYPE CLASH', v: 'One italic serif numeral against a body of stencil sans. The +BISHOP+ wordmark at far right is also a serif, so the number and the name are the only serif type on the plate.' },
        { k: 'MOTION', v: 'Everything right of the head is smeared into red streaks with a blue fringe. The splash sells speed by blurring the body it is meant to show.' },
        { k: 'HUD', v: 'Vertical strings read GEOLOGICAL SURVEY: INCOMPLETE, STATUS: UNKNOWABLE and DATASET: DOWNLOADING [67%]. Read as text only; the lore meaning is unknown.' }
      ]
    },
    {
      type: 'details',
      title: 'CINEMATIC FRAME',
      kicker: 'CINEMATIC THUMBNAIL // ZOOMED',
      file: 'runners/bishop-cinematic-yt.jpg',
      items: [
        {
          crop: [15, 3, 55, 48],
          ratio: '8/5',
          caption: 'HEAD, CREST, EMITTER',
          note: 'Seen from the front, the head is a grey faceted helmet with two white fins rising from its crown and a small white lamp on each side. The V emitter burns white-violet and blows out the area around it. A blue glyph strip runs down the red shoulder plate.'
        },
        {
          crop: [42, 28, 80, 70],
          ratio: '8/5',
          caption: 'BLADE AND RED TIP',
          note: 'A long, straight, dark blade is held out at arm\'s length. It is mechanical at the grip, with a slab-sided guard. Only the tip carries light: a small red-orange glow that throws a lens flare across the frame.'
        },
        {
          crop: [5, 45, 45, 92],
          ratio: '3/2',
          caption: 'UESC TASSET',
          note: 'A long hip plate hangs like a samurai tasset, grey with a red border and violet chevrons. UESC is printed on it in white with a small square mark below. The lower leg carries a white checker strip.'
        },
        {
          crop: [62, 56, 100, 93.5],
          ratio: '16/9',
          caption: 'TITLE BLOCK MICROTEXT',
          note: 'Under the CINEMATIC label, three small lines read SYS SCAN [YES], EXFIL SUCCESSFUL and CONSCIOUSNESS STABLE beside a lime hatched block. Ghosted RDR lettering shows on the wall behind. A small COL-NET globe glyph sits by the label.'
        }
      ]
    },
    {
      type: 'gallery',
      title: 'FIRST FOOTAGE',
      kicker: 'SYMBIOSIS GAMEPLAY TRAILER // STORYBOARD',
      layout: 'triptych',
      plates: [
        {
          file: 'motion-refs/2026-symbiosis-0PXGV5YuTWo-storyboard.jpg',
          crop: [40, 51.2, 70, 59.7],
          caption: '88-92 S // NEW SHELL CARD, THEN A CLOSE PASS AT THE V EMITTER AND MT. BLOCK',
          alt: 'Three storyboard frames: a NEW SHELL BISHOP title card over a red and white frame in a teal room; a close shot of the violet pixel face, red plates and a blade streak; a first-person view down a walkway with a yellow 46 tag.'
        },
        {
          file: 'motion-refs/2026-symbiosis-0PXGV5YuTWo-storyboard.jpg',
          crop: [70, 51.2, 100, 59.7],
          caption: '94-98 S // A BLUE STREAK ACROSS A ROOFTOP, THEN THE FRAME WITH BLADE RAISED',
          alt: 'Three storyboard frames on pale violet rooftops: a blue figure and a bright blue streak by an orange structure marked 44; a first-person view of a crate; the red frame with a violet face raising a long blade overhead.'
        },
        {
          file: 'motion-refs/2026-symbiosis-0PXGV5YuTWo-storyboard.jpg',
          crop: [20, 88.8, 50, 97.2],
          caption: '144-148 S // END CARD: BISHOP, THEN BISHOP SHELL, ON THE FEATURE LIST',
          alt: 'Three storyboard frames on a red field: a MARATHON SYMBIOSIS logo in yellow, then a feature list that builds from EXPEDITION, DEATHMATCH, PERIMETER UPDATE and BISHOP to a longer list including BISHOP SHELL, LIMBO, MAVERICK and FLAMETHROWER.'
        }
      ],
      note: 'These are storyboard thumbnails, sampled every two seconds, so they show poses, not motion. The trailer gives the frame about twelve seconds, from 88 s to 100 s. In play the body reads the same as in the art: lacquer red, a white-violet face and a blade that is often drawn as a streak of light. The 100 s frame, not shown here, has the blade glowing red in a violet corridor. Which first-person frames are the shell\'s own view is SPECULATION.'
    },
    {
      type: 'notes',
      title: 'WHAT THE BODY SAYS',
      kicker: 'EXAMINER READINGS',
      items: [
        { kicker: 'CUES', title: 'A SAMURAI, BY PARTS', body: 'Bungie\'s own label is robot samurai, and the images supply the parts: a fin crest over the head, a long blade in every pose, a tasset at the hip and lacquer-red plates. None is a literal copy of historical armour. Each is reduced to a flat, blocky shape that fits the rest of the roster.', src: 'BUNGIE / THE FUTURE OF MARATHON; SPLASH AND CINEMATIC IMAGES', badge: 'OFFICIAL' },
        { kicker: 'TYPE', title: 'THE ONE SERIF NUMBER', body: 'The 99 is set in an italic serif. The MT., R, ESC and UESC marks around it are square stencil sans. The number reads less like an inventory code and more like a competitor\'s number painted on a car or a helmet.', src: 'OBSERVATION / REF-WIKI-BISHOP-SPLASH.JPG', badge: 'SPECULATION' },
        { kicker: 'SPEED', title: 'SOLD BY BLUR', body: 'The splash smears the arm and torso into red streaks with blue chromatic fringing, and the trailer draws the blade as a line of light. The images claim speed before any kit is published, which matches the official word, surgical.', src: 'OBSERVATION / SPLASH; SYMBIOSIS TRAILER STORYBOARD', badge: 'SPECULATION' },
        { kicker: 'MAKER', title: 'SHARED STENCILS WITH ROOK', body: 'MT. is stencilled on this shoulder and on the Rook torso, and UESC is printed on this hip and on the Rook chest. A shared parts catalogue or a shared supplier would explain it. No maker is on file for either frame.', src: 'OBSERVATION / 09 VISUAL ANALYSIS', badge: 'SPECULATION' }
      ]
    },
    {
      type: 'palette',
      title: 'LACQUER AND GREY',
      kicker: 'MEASURED, TOOLS/MEASURE/DOMINANT.PY',
      groups: [
        { label: 'SPLASH LACQUER', file: 'runners/ref-wiki-bishop-splash.jpg', hexes: ['#712028', '#7F1F1D', '#662231', '#BCA1D7', '#AE43EA', '#A09040', '#4731AC'], note: 'Whole frame, plus the 99 head plate (x 20-30, y 10-25), the face emitter (x 18-27, y 34-52) and the OOJ label (x 42-47, y 53-60). Lacquer red owns a third of the frame. The white head plate measures lavender under the grade, and the yellow label is muted to ochre.' },
        { label: 'CINEMATIC GREY', file: 'runners/bishop-cinematic-yt.jpg', hexes: ['#B4B490', '#8E9371', '#847E69', '#743E2E', '#594187', '#B797B5', '#C0E03A'], note: 'Three greys from the manifest palette, then measured crops of the lower body (x 18-40, y 50-85), the emitter (x 26-38, y 22-38) and the hatched title block (x 60-75, y 55-70). In warm grey light the lacquer drops to a brick brown.' },
        { label: 'TRAILER FOOTAGE', file: 'motion-refs/2026-symbiosis-0PXGV5YuTWo-storyboard.jpg', hexes: ['#69596B', '#922639', '#BC402D', '#362872', '#73678B', '#403263', '#921C47'], note: 'The 88-98 s row (x 40-100, y 51.2-59.7), the 98 s tile and the 100 s tile. In play the frame sits in violet haze, and its red reads closer to crimson than to lacquer.' }
      ]
    },
    {
      type: 'timeline',
      title: 'FILING SCHEDULE',
      rows: [
        { when: '2026-09-14', text: 'A development update promises a new runner shell for Symbiosis, without a name.', src: 'BUNGIE / DEVELOPMENT UPDATE: NIGHTFALL REFRESH AND SYMBIOSIS', badge: 'OFFICIAL' },
        { when: '2026-09-24', text: 'The Future of Marathon names the frame and files the archetype: fast, surgical, melee.', src: 'BUNGIE / THE FUTURE OF MARATHON', badge: 'OFFICIAL' },
        { when: '2026-11-10', text: 'The Symbiosis gameplay trailer gives the frame a NEW SHELL card and about twelve seconds of play. The same week, the Open Play Week post lists the new shell among the 8-15 December content.', src: 'BUNGIE / SYMBIOSIS GAMEPLAY TRAILER; OPEN PLAY WEEK POST', badge: 'OFFICIAL' },
        { when: '2026-11-11', text: 'The Expedition deep dive schedules Dev Insights Part 2 for 1 December.', src: 'BUNGIE / DEV DEEP DIVE: EXPEDITION, PHASE 1', badge: 'OFFICIAL' },
        { when: '2026-11-24', text: 'Bishop Shell Cinematic released. Its thumbnail is the warm grey frame zoomed above.', src: 'BUNGIE / BISHOP SHELL CINEMATIC', badge: 'OFFICIAL' },
        { when: '2026-12-01', text: 'Dev Insights Part 2 due. The kit may be filed here.', src: 'BUNGIE / DEV DEEP DIVE: EXPEDITION, PHASE 1', badge: 'DATA PENDING' },
        { when: '2026-12-08', text: 'Symbiosis ships and the frame enters the field. Kit, maker, series and styles due.', src: 'BUNGIE / THE FUTURE OF MARATHON', badge: 'DATA PENDING' }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-REFERENCE',
      items: [
        { href: '/shells/rook.html', label: 'ROOK', kicker: 'TC4-SH-09', note: 'Shares the MT. and UESC stencils, and an egg-shaped head.' },
        { href: '/shells/vandal.html', label: 'VANDAL', kicker: 'TC4-SH-04', note: 'The other close-range body, built to push rather than cut.' },
        { href: '/zones/perimeter.html', label: 'PERIMETER', kicker: 'ZONE', note: 'Turns fungal in the same Symbiosis update.' },
        { href: '/factions/uesc.html', label: 'UESC', kicker: 'FACTION', note: 'Its initials are printed on the hip plate.' },
        { href: '/story/', label: 'THE STORY SO FAR', kicker: 'TIMELINE', note: 'Where Symbiosis sits in the live record.' }
      ]
    }
  ]
};
