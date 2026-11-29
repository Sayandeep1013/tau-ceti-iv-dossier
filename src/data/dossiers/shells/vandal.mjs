// Vandal: UESC body-inspection file. The face is read as a printed garment.
export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: 'A fast, close-range frame that pushes bodies out of the fight with an arm cannon. The examiner logs it as hardware dressed like streetwear: a printed face, a moulded crest and a sneaker sole.',
    src: 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS',
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'SPEED AND PUSH',
      kicker: 'ARCHETYPE AND PROVENANCE',
      lede: 'Speed first. Then the push.',
      paras: [
        {
          text: 'Bungie files the frame for disruption rather than kills. Where the heavier bodies on the roster hold a line, this one is meant to reach a fight first, break it apart and be gone before anyone settles. It is built to arrive, shove and leave, and everything on the body below follows from that order of operations.',
          src: 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS',
          badge: 'OFFICIAL'
        },
        {
          text: 'The same Dev Insights post gives an example build that turns the arm cannon\'s knockback into a self-propelled rocket jump. The weapon doubles as a movement tool. That fits the rest of the kit, where every listed ability either adds speed or moves something: the shell itself, or whoever stands in front of it.',
          src: 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS',
          badge: 'OFFICIAL'
        },
        {
          text: 'Community records give the series name as Glitch, with a female voice. The name has a second source: the former art director used "Glitch" when talking about this design before launch, and the interview later notes that the shell shipped as Vandal. The file therefore treats Glitch as the frame\'s development and series name, not a person.',
          src: 'FANDOM WIKI / RUNNERS; READERGREV / EXIT INTERVIEW: JOSEPH CROSS',
          badge: 'COMMUNITY'
        },
        {
          text: 'The design drew an argument before release. After the April 2025 reveal, a fan called the Glitch runner too loud to like. Art director Joseph Cross answered that people were entitled to that view and that the game had room for more than one look. In a later exit interview he named the frame\'s footwear as his favourite piece, as a self-described sneaker fan.',
          src: 'VICE / 2025-04-18; READERGREV / 2026-01-20',
          badge: 'REPORTED'
        }
      ]
    },
    {
      type: 'style',
      title: 'THE FACE AS PRINT',
      kicker: 'REVEAL KEY ART // TOP-RIGHT PANEL',
      image: {
        file: 'keyart/reveal-keyart-16x9.jpg',
        crop: [71, 0, 100, 53],
        alt: 'Close-up of the Vandal face in cobalt light: a white ribbed fringe, magenta square pupils, a stepped faceplate seam across the nose, a black checker comm block at the side and white microtype on a dot grid at left.',
        caption: 'GAMEPLAY REVEAL KEY ART, 2025-04-12 // FACE PANEL, CROPPED'
      },
      pins: [
        { x: 37, y: 10, label: 'FRINGE', note: 'The fringe is a row of ribbed vertical strands cut straight across the brow. It reads as moulded plastic, not hair. Light rakes down each ridge.' },
        { x: 22, y: 38, label: 'PUPIL', note: 'A square magenta pupil with a white-hot core and a thin yellow rim: a pixel, not an iris. A small black socket sits at the outer corner of the eye.' },
        { x: 31, y: 57, label: 'SEAM', note: 'A dark stepped line runs across the cheeks and over the nose bridge. The face is a panel set into the head, and the seam is drawn in steps like a cut pattern piece.' },
        { x: 79, y: 44, label: 'COMM BLOCK', note: 'A rounded black block at the side of the head carries a two-tone checker strip. The same block reads as a headset in the bio art.' },
        { x: 36, y: 81, label: 'LIP', note: 'The lips are glossy and catch hard highlights. Under this blue grade their own cobalt cannot be separated from the light. A paler square sits on the lower lip; whether it is the taped X is SPECULATION.' },
        { x: 6.5, y: 40, label: 'MICROTYPE', note: 'Vertical white type on the field: Identity, Retinal Fix, S9 K9 Y3 M25, High. The panel files the face as a scanned ID record.' }
      ],
      notes: [
        { k: 'PUPILS', v: 'Square, emissive, magenta with a white core. Measured near #FF00DD against a #296EFE field.' },
        { k: 'LIP', v: 'Glossy, high specular. The colour is lost to the grade on this plate; the bio art shows cobalt with a violet X.' },
        { k: 'GRID', v: 'White dots at about 2.75% of frame width over heavy grain, with microtype on the grid lines. Not halftone (09 §1).' },
        { k: 'READING', v: 'The examiner reads the face as a print surface: flat graphic marks laid over a sculpted head, like a garment over a body.' }
      ]
    },
    {
      type: 'details',
      title: 'CREST, CUFF, SOLE',
      kicker: 'RUNNER SHELL DEV INSIGHT PLATE // ZOOMED',
      file: 'runners/vandal-runner-blog-03.jpg',
      items: [
        {
          crop: [56, 37, 69, 60],
          caption: 'CREST AND HEAD',
          note: 'Five to six white spikes rise from a ribbed cap above the blunt fringe. Black comm blocks frame both sides of the face. The violet lip is the darkest mark on the head. The oversized white jacket carries large pink swash graphics across the chest and sleeve.'
        },
        {
          crop: [58, 44, 72, 69],
          caption: 'CUFF, CANNON, HIP BLOCK',
          note: 'A hot-pink cuff band with a white glyph meets a glossy violet-cobalt forearm. The right hand has become a white mechanical fist throwing sparks at point-blank range. A white hip block carries a black checker X.'
        },
        {
          crop: [53, 71, 66, 94],
          caption: 'SNEAKER SOLE',
          note: 'The planted foot is a lime knit-look upper on a thick black cupsole with a cobalt heel tab. It is a trainer, not a boot. This is the piece the art director singled out.'
        },
        {
          crop: [64, 38, 90, 53],
          caption: 'SEAL-SEAL WINDOW TAPE',
          ratio: '3/1',
          note: 'Behind the shell, a cracked lab window is edged with repeating SEAL-SEAL tape. A mono spec block on the wall reads UC CARBON and VW 350 MM. The room is labelled like the body is.'
        }
      ]
    },
    {
      type: 'quotes',
      title: 'ON THE LOOK',
      items: [
        { quote: 'I love her footwear. I\'m a sneaker head, and I love the way we\'ve designed those shoes.', src: 'JOSEPH CROSS / READERGREV EXIT INTERVIEW, 2026-01-20', badge: 'REPORTED' },
        { quote: 'There is room for both and more.', src: 'JOSEPH CROSS, REPLYING TO A FAN ON X / VICE, 2025-04-18', badge: 'REPORTED' }
      ]
    },
    {
      type: 'compare',
      title: 'CREST AND TAPE',
      kicker: 'SHARED VOCABULARY, NOT AN ID',
      a: {
        file: 'keyart/deluxe-edition-showcase-steam.jpg',
        crop: [15, 33, 30, 66],
        label: 'DELUXE // SQUAD',
        caption: 'Spiked white crest and fringe, red eyes, dark suit, cobalt glove. Matching this to the MIDNIGHT DECAY Vandal style is SPECULATION.',
        alt: 'A runner with a spiked white crest and white fringe, red glowing eyes and a dark bodysuit, aiming a rifle in blue light.'
      },
      b: {
        file: 'misc/reveal-cinematic-02.jpg',
        crop: [20, 0, 80, 100],
        label: 'MIELGO SHORT // 2025',
        caption: 'Spiked crown helmet with cream glyph type, a blue X taped over the lips, a pink hand with orange fingertips. Identity unconfirmed.',
        alt: 'A runner in a spiked black crown helmet printed with cream glyphs, a blue X taped over blue lips and a patterned jacket, holding a card out in a pink hand.'
      },
      note: 'Three devices recur across both plates and the Vandal bio art: crest spikes, an X taped over the mouth, and a hot-pink hand. The deluxe figure keeps the crest and fringe but swaps magenta pupils for red and white cloth for black, which is what a night-coloured style would do. The Mielgo figure shares the tape and the hand, not the face. Reading either figure as Vandal is SPECULATION; the file records a shared vocabulary only.'
    },
    {
      type: 'notes',
      title: 'KIT IN MOTION',
      items: [
        { kicker: 'PRIME', title: 'AMPLIFY', body: 'A movement overcharge. The shell runs faster for its duration; this is the speed the archetype is built around.', src: 'FANDOM WIKI / COMBAT ANARCHIST', badge: 'COMMUNITY' },
        { kicker: 'TACTICAL', title: 'DISRUPT CANNON', body: 'The arm transforms into a cannon. A press fires a push blast; holding charges it further. The blog plate shows the fist mid-shot at contact range.', src: 'FANDOM WIKI / COMBAT ANARCHIST', badge: 'COMMUNITY' },
        { kicker: 'TRAITS', title: 'MICROJETS, POWER SLIDE', body: 'A double jump and a slide. Both keep the frame moving between pushes rather than standing to trade fire.', src: 'FANDOM WIKI / COMBAT ANARCHIST', badge: 'COMMUNITY' },
        { kicker: 'BUILD', title: 'CANNON AS ROCKET JUMP', body: 'Bungie\'s example build uses the cannon\'s knockback to throw the shell itself, as a rocket jump. Weapon and traversal share one part.', src: 'BUNGIE / DEV INSIGHTS: RUNNER SHELLS', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'palette',
      title: 'FACE AND LAB',
      kicker: 'MEASURED, TOOLS/MEASURE/DOMINANT.PY',
      groups: [
        { label: 'REVEAL FACE PANEL', file: 'keyart/reveal-keyart-16x9.jpg', hexes: ['#2C7CFE', '#251CAA', '#3AB6FE', '#FF00DD', '#262A89', '#44F1FE'], note: 'Panel x 71–100%, y 0–53%; pupil magenta from a crop of the left eye, deep indigo from the comm block. The face is graded into one cobalt family with a single magenta signal.' },
        { label: 'BIO ART WASH', file: 'runners/ref-wiki-bioart-vandal.png', hexes: ['#2F4462', '#224259', '#112950', '#99357D', '#571789', '#503873'], note: 'Whole frame plus the face and cuff areas. Steel blue carries the field; the violet X and the pink cuff supply the only warm notes.' },
        { label: 'MIELGO SHORT', file: 'misc/reveal-cinematic-02.jpg', hexes: ['#09352D', '#04633E', '#88203C', '#932242', '#DED569', '#1ADBC5', '#02525A'], note: 'Crop x 20–80%. Teal pod, crimson-pink hand, cream helmet type. The same pink-on-cool contrast, in a greener key.' }
      ]
    },
    {
      type: 'timeline',
      title: 'ON FILE',
      rows: [
        { when: '2025-04-12', text: 'Gameplay reveal. The key art gives the face its own panel, and Alberto Mielgo\'s cinematic short premieres.', src: 'BUNGIE / GAMEPLAY REVEAL PRESS KIT', badge: 'OFFICIAL' },
        { when: '2025-04-18', text: 'Press reports a fan calling the Glitch design too loud, and the art director\'s reply.', src: 'VICE / 2025-04-18', badge: 'REPORTED' },
        { when: '2026-01-20', text: 'Exit interview: the former art director singles out the frame\'s sneaker design.', src: 'READERGREV / EXIT INTERVIEW: JOSEPH CROSS', badge: 'REPORTED' },
        { when: '2026-03-05', text: 'Launch. Vandal is on the starting roster; a MIDNIGHT DECAY Vandal style is sold with the Deluxe and Collector\'s editions.', src: 'BUNGIE / DELUXE AND COLLECTOR\'S EDITIONS', badge: 'OFFICIAL' },
        { when: '2026-06-17', text: 'Vandal Shell Cinematic released, mid-Season 2.', src: 'BUNGIE / VANDAL CINEMATIC', badge: 'OFFICIAL' }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-REFERENCE',
      items: [
        { href: '/shells/thief.html', label: 'THIEF', kicker: 'TC4-SH-05', note: 'The other exposed face, with cheek ink instead of print.' },
        { href: '/shells/destroyer.html', label: 'DESTROYER', kicker: 'TC4-SH-01', note: 'Shares the reveal key art and the deluxe squad plate.' },
        { href: '/factions/nucaloric.html', label: 'NUCALORIC', kicker: 'FACTION', note: 'Its nu mark is on the lab counters in the cannon plate.' },
        { href: '/zones/dire-marsh.html', label: 'DIRE MARSH', kicker: 'ZONE', note: 'Placing the NuCal lab plate in this zone is SPECULATION.' }
      ]
    }
  ]
};
