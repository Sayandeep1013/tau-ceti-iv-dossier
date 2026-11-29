// MIDA: UESC brand audit of a faction that has no typesetter. Vandalism read as an identity system.
export default {
  lede: {
    kicker: 'FILE SUMMARY',
    text: "An anti-corporate fringe group that pays runners to break UESC property. Its identity system is marker over print: an agent whose face is a tagged wall, a slogan that turns up on corridor walls unsigned, and a handler who transmits in fragments.",
    src: "BUNGIE / PLAYSTATION.COM RUNNER'S GUIDE; GAMEREACTOR / 2026-03-16",
    badge: 'OFFICIAL'
  },
  sections: [
    {
      type: 'brief',
      title: 'OLD FIRES',
      kicker: 'PROVENANCE AND STANDING',
      lede: 'A returning name, not a new company.',
      paras: [
        {
          text: "Of the six contract holders, MIDA is the only one that is not a company. Bungie's runner guide files it as a radical, anti-corporate fringe group. Its stated aims are to wear down UESC influence on Tau Ceti IV and to unsettle the other powers competing for the planet. The guide pairs the cause with a kit: explosives, deployable gadgets and aggressive play aimed at UESC forces.",
          src: "BUNGIE / PLAYSTATION.COM RUNNER'S GUIDE",
          badge: 'OFFICIAL'
        },
        {
          text: "The name predates the 2026 colony. In the 1990s trilogy MIDA was a Martian political party that turned to terror after a long conflict with the UESC. Press coverage of the factions treats the 2026 group as that movement returned, and gives it a contract profile built around destruction: malware that ends with a UESC dropship exploding.",
          src: 'PCGAMESN / MARATHON FACTIONS',
          badge: 'REPORTED'
        },
        {
          text: "Fan records give the in-fiction history. MIDA seized Mars in 2466 and held it for about three months, a period remembered for purges of suspected UESC loyalists. After the UESC retook the planet the group went underground and smuggled combat robots and other military hardware aboard the Marathon, aiming at the colony itself. A later split set an older guard that accepted Martian independence against younger radicals who called them traitors.",
          src: 'MARATHONWIKI / LORE: MIDA; MARATHON.BUNGIE.ORG / STORY SYNOPSIS',
          badge: 'COMMUNITY'
        },
        {
          text: "The same fan page states that Traxus OffWorld Industries formally absorbed MIDA after the smuggling. The archive holds this claim at arm's length: it traces to one family of fan sources, and no Bungie text seen for this file repeats it. It is recorded here so that it is not repeated elsewhere as fact.",
          src: 'MARATHONWIKI / LORE: MIDA; MARATHONMETA / FACTIONS (SINGLE SOURCE)',
          badge: 'COMMUNITY'
        },
        {
          text: "The handler is _Gantry, named by Bungie as MIDA's faction agent and styled with a leading underscore, like a file handle. Gantry narrated the January 2026 pre-order trailer, and the MIDA render is the main character image on the official site. Of the six agents, only this one has a confirmed name in Bungie's own copy.",
          src: 'BUNGIE / STEAM NEWS; MARATHONTHEGAME.COM',
          badge: 'OFFICIAL'
        }
      ]
    },
    {
      type: 'style',
      title: '_GANTRY, TAGGED',
      kicker: 'AGENT CHANNEL STRIP // UNCROPPED',
      image: {
        file: 'factions/ref-wiki-agent-mida.png',
        alt: "The tall MIDA agent strip: a teal-cobalt face with an orange panel down one cheek, orange DIS letters on the crown, pale green eyes, white marker strokes tearing down from the eyes, cyan dash ticks at top left and a blurred pixel X below the chin.",
        caption: 'IN-GAME FACTION ART, REHOSTED // 317 PX STRIP'
      },
      pins: [
        { x: 62, y: 20, label: 'DIS', note: "Orange block capitals across the brow, cut off by the frame after the S. On the site render the same band reads DISRUPT. Here the word is painted in the house orange on teal rather than stencilled black on navy." },
        { x: 20, y: 25, label: 'EYES', note: "Pale green irises with dark pupils inside a white marker outline. They are the only rendered, photographic detail on the face. Everything around them is flat paint." },
        { x: 25, y: 37, label: 'ORANGE PANEL', note: "A broad orange field runs down the left cheek to the jaw, scored with thin vertical lines. Beside the nose, a column of short orange dashes may be the render's static lettering at strip resolution: SPECULATION." },
        { x: 47, y: 46, label: 'MARKER TEARS', note: "White marker strokes drip from the eye sockets and break into a jagged band over the mouth. The edges are ragged and uneven, like a dry pen dragged over a textured surface. The shapes match the render, so this is one face in two colourways." },
        { x: 18, y: 12, label: 'DASH TICKS', note: "Rows of cyan rectangles step across the crown like a level meter or a perforated strip. They sit under the white marker loops, so the print was laid down first and the tag second." },
        { x: 36, y: 79, label: 'PIXEL X', note: "Below the chin, a soft-focus field of blue vertical bars carries a pale pixel X. It is the same chest block as the render, pushed out of focus so the face reads first." }
      ],
      notes: [
        { k: 'LAYERS', v: 'Three passes, in order: teal and cobalt print, orange paint, white marker. The marker always sits on top.' },
        { k: 'EDGE', v: 'A lime rim runs down the left side of the jaw and flares at the shoulder line. Measured near #F9FF73 in the face box.' },
        { k: 'TYPE', v: 'No typeset word appears on the face. The only set type on the strip is the MIDA tab, which belongs to the game interface, not the agent.' },
        { k: 'READING', v: 'The other agents are presented as products. This one is presented as a surface someone has written on.' }
      ]
    },
    {
      type: 'details',
      title: 'MARKER ON PRINT',
      kicker: 'MARATHONTHEGAME.COM RENDER // ZOOMED',
      file: 'factions/ref-site-character-gantry-mida.png',
      items: [
        {
          crop: [36, 0, 60, 20],
          ratio: '12/5',
          caption: 'DISRUPT BAND',
          note: "The word is knitted or printed in black block capitals on a navy cap, like the band of a beanie. Over it, white marker loops start at the brow and climb the skull, crossing the letters without regard for them. A single thin line runs straight up the centre."
        },
        {
          crop: [38, 14, 62, 62],
          caption: 'STATIC ON THE CHEEKS',
          note: "Below the eyes, small blue lettering repeats across both cheeks: KHHHH, SSHHH, UH, SK. It reads as the sound of a bad channel printed onto the skin. A dark blue zigzag crosses the bridge of the nose, and the white tear marks run down through the lettering to the chin."
        },
        {
          crop: [26, 38, 44, 74],
          caption: 'HANG-TAG 19/0',
          note: "An ochre-orange plastic tag hangs from the left shoulder. It has a rounded top, a raised stamped 19/0 and a bracket base with slots and two violet rivets. Its twin on the right shoulder carries a stamped circle. They hang like luggage or price tags on stock, not insignia."
        },
        {
          crop: [49, 82, 66, 100],
          ratio: '2/1',
          caption: 'LIME HIP TAG',
          note: "A lime sticker or tag at the hip with heavy dark glyphs that cannot be read at this angle, and a small violet and white swatch at one corner. It is the only lime element on the render and the closest match to the game's interface colour."
        }
      ]
    },
    {
      type: 'palette',
      title: 'THREE PAINTS',
      kicker: 'MEASURED // DOMINANT.PY',
      groups: [
        {
          label: 'AGENT STRIP',
          file: 'factions/ref-wiki-agent-mida.png',
          hexes: ['#1E5880', '#244A87', '#1C439E', '#407F9E', '#2F4F84', '#DA8046', '#F9FF73'],
          note: "Teal-cobalt dominates, with one hot orange and a lime rim. The site's MIDA spot colour, #1E5880, is the strip's main measured hue."
        },
        {
          label: 'SITE RENDER',
          file: 'factions/ref-site-character-gantry-mida.png',
          hexes: ['#161832', '#1B235A', '#252E6B', '#312386', '#C18826', '#9D5520', '#C1D732'],
          note: 'Navy and violet in place of teal. The orange of the strip turns ochre on the hang-tags, and lime survives only on the hip tag.'
        },
        {
          label: 'PRE-ORDER THUMBNAIL',
          file: 'motion-refs/2026-preorder-UbNhSVj6WZM.jpg',
          hexes: ['#03032C', '#192159', '#0F0254', '#512A92', '#C48931', '#237E90', '#3AA11D'],
          note: 'Measured with the title band cropped off. A deeper blue-black ground, with teal from the glitch spray and green from the neck straps added.'
        }
      ]
    },
    {
      type: 'gallery',
      title: 'THE BROADCAST PAINT',
      kicker: 'PRE-ORDER THUMBNAIL // AGAINST THE WORLD PLATE',
      layout: 'wide',
      plates: [
        {
          file: 'motion-refs/2026-preorder-UbNhSVj6WZM.jpg',
          crop: [0, 0, 78, 100],
          caption: 'YOUTUBE THUMBNAIL, 2026-01-19 // TITLE BAND CROPPED',
          alt: 'The _Gantry figure in a bluer grade, with a burst of teal pixel lines sprayed beside the head, green straps at the neck and a lime ring mark in the corner.'
        }
      ],
      note: "Read this beside the character render in this page's world plates. The pose, the tags and the marker strokes are identical, so the thumbnail is the site render reworked, not a new shot. Three things are added. A spray of teal pixel lines bursts out beside the head like a corrupted signal. Green straps appear at both sides of the neck. The grade shifts from violet-black to a saturated cobalt. The site keeps the agent in shadow; the trailer art marks it as broadcasting."
    },
    {
      type: 'notes',
      title: 'WORK ORDERS',
      kicker: 'ORDERS AND PAY',
      items: [
        {
          kicker: 'WORK',
          title: 'Uploads and demolition',
          body: "Contracts ask runners to destroy assets and upload malware to systems across Tau Ceti IV. Bungie's own example is a job that ends with a UESC dropship blown up. Other factions pay for retrieval. This one pays for damage.",
          src: 'GAMEREACTOR / 2026-03-16; BUNGIE / STEAM NEWS',
          badge: 'OFFICIAL'
        },
        {
          kicker: 'TEMPERAMENT',
          title: 'EMP and contact',
          body: "Press describes EMPs and PvP as central to MIDA, and advises runners who want a defensive, loot-safe run to work for someone else. The original revolutionary cause has become sabotage carried out through cybercrime.",
          src: 'GAMEREACTOR / 2026-03-16',
          badge: 'REPORTED'
        },
        {
          kicker: 'CHANNEL',
          title: 'Broken transmissions',
          body: "Gantry speaks in fragments so that the UESC cannot pick up the channel. The render applies the same idea to the face: the KHHHH and SSHHH lettering on its cheeks reads as static. Reading the lettering as the visual form of the broken channel is SPECULATION.",
          src: 'GAMEREACTOR / 2026-03-16',
          badge: 'REPORTED'
        },
        {
          kicker: 'STAMP',
          title: 'No livery on file',
          body: "Every corporate sponsor leaves its mark on the colony: crates, prefabs, suits. No official image seen for this file shows a MIDA logo on any object, and no MIDA logo larger than the 128 px icon is in the archive. The faction's only marks are its agent's face and its slogan.",
          badge: 'SPECULATION'
        }
      ]
    },
    {
      type: 'gallery',
      title: 'WALLS THAT ANSWER',
      kicker: 'UNSIGNED GRAFFITI // OFFICIAL PLATES',
      layout: 'pair',
      plates: [
        {
          file: 'weapons-gear/bully-inspect-ranked.jpg',
          crop: [70, 40, 100, 96],
          caption: 'RESIST / SUBSIST / SURVIVE // RANKED BULLY INSPECT',
          alt: 'A pale blue corridor wall with RESIST, SUBSIST, SURVIVE written in black marker, with asterisk stars beside two of the lines, over a red base band and a stencilled R-11 code, with the checkered edge of a white weapon at left.'
        },
        {
          file: 'environments/launch-trailer-still-02.jpg',
          crop: [0, 8, 32, 48],
          caption: 'UESC LIES // LAUNCH TRAILER STILL',
          alt: 'A yellow wall block in a corridor with UESC LIES stencilled under two drawn eyes, a dotted scrawl repeating lies, a red PATCH label and SEAL tape along the base.'
        }
      ],
      note: "Neither wall carries a signature, a logo or a faction mark. The first is a three-word chant in black marker, punctuated with asterisk stars. Its rhythm echoes MIDA's slogan, but reading it as MIDA's work is SPECULATION. On the second, UESC LIES sits under a pair of drawn eyes beside a dotted scrawl. Both walls carry the same kind of red PATCH CCJJJ label, so the graffiti appears on standard colony wall panels. The same hand-mark register as Gantry's face appears on the walls, without anyone claiming it."
    },
    {
      type: 'quotes',
      title: 'TRANSMISSION FRAGMENTS',
      kicker: 'ON RECORD',
      items: [
        { quote: 'Resist. Disrupt. Destroy.', src: 'MARATHONWIKI / LORE: MIDA (ARG MATERIAL)', badge: 'COMMUNITY' },
        { quote: 'radical, anti-corporate fringe group', src: "BUNGIE / PLAYSTATION.COM RUNNER'S GUIDE", badge: 'OFFICIAL' },
        { quote: 'fragmented and broken submissions', src: 'GAMEREACTOR / 2026-03-16', badge: 'REPORTED' }
      ]
    },
    {
      type: 'timeline',
      title: 'MIDA ON FILE',
      kicker: 'CHRONOLOGY',
      rows: [
        { when: '1994', text: 'MIDA appears in the backstory of the original Marathon trilogy as a Martian political party in conflict with the UESC.', src: 'PCGAMESN / MARATHON FACTIONS', badge: 'REPORTED' },
        { when: '2466', text: 'In-fiction: MIDA seizes Mars and holds it for about three months before the UESC retakes the planet.', src: 'MARATHONWIKI / LORE: MIDA; MARATHON.BUNGIE.ORG / STORY SYNOPSIS', badge: 'COMMUNITY' },
        { when: 'PRE-LAUNCH', text: 'ARG documents attribute the slogan to MIDA and expand the acronym several ways, some of them jokes. Its meaning stays unfixed.', src: 'MARATHONWIKI / LORE: MIDA', badge: 'COMMUNITY' },
        { when: '2026-01-19', text: 'The pre-order trailer, narrated by Gantry, is published. Its thumbnail shows the tagged face with DISRUPT on the brow.', src: 'BUNGIE / MARATHON YOUTUBE; STEAM NEWS', badge: 'OFFICIAL' },
        { when: '2026', text: 'The MIDA render serves as the main character image on marathonthegame.com.', src: 'BUNGIE / MARATHONTHEGAME.COM', badge: 'OFFICIAL' },
        { when: '2026-03-16', text: 'Press guides describe MIDA as a cybercrime faction built around EMPs and PvP, with a handler who transmits in fragments.', src: 'GAMEREACTOR / 2026-03-16', badge: 'REPORTED' }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-REFERENCES',
      items: [
        { href: '/codex/#mida', label: 'MIDA', kicker: 'CODEX', note: 'The short record and the acronym question.' },
        { href: '/factions/traxus.html', label: 'TRAXUS', kicker: 'FACTION FILE', note: 'The single-source absorption claim.' },
        { href: '/factions/uesc.html', label: 'UESC', kicker: 'OPPOSING FORCE', note: 'The authority every MIDA contract targets.' },
        { href: '/shells/vandal.html', label: 'VANDAL', kicker: 'SHELL FILE', note: 'The combat anarchist frame, another face treated as print.' },
        { href: '/shells/rook.html', label: 'ROOK', kicker: 'SHELL FILE', note: 'The frame that takes no contracts at all.' }
      ]
    }
  ]
};
