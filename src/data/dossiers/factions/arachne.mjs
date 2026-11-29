// Arachne faction dossier. Contract: src/data/dossiers/SCHEMA.md.
// Sources: docs/research/05-runners-factions.md §3.1-3.2, 06-world-lore.md §3; PlayStation.com runner's guide,
// Gamereactor 2026-03-16, PCGamesN 2026-02-04 and voice cast (opened for this file).
// Arachne has no in-world imagery on file: the agent strip is read as text, and every other plate is KIN, not attribution.
// Palette hexes: tools/measure/dominant.py on factions/ref-wiki-agent-arachne.png, boxes named in each group note.

const WIKI = 'FANDOM WIKI / ARACHNE (IN-GAME TEXT)';
const PS = "BUNGIE / PLAYSTATION.COM RUNNER'S GUIDE";
const GR = 'GAMEREACTOR / 2026-03-16';
const PCG = 'PCGAMESN / 2026-02-04';
const STRIP = 'BUNGIE / IN-GAME AGENT ART (FANDOM REHOST); TRANSLATION OURS';

export default {
  lede: {
    kicker: 'BRAND AUDIT // DEATH CULT',
    text: 'A cult that pays runners to kill runners. With no in-world imagery on file, this audit reads its agent strip as a vestment, transcribes the Latin on it, and sets it beside Bungie\'s own death slogans, filed as kin, not attribution.',
    src: `${GR}; ${PCG}`,
    badge: 'REPORTED'
  },
  sections: [
    {
      type: 'brief',
      title: 'THE GIFT OF SILENCE',
      kicker: 'DOCTRINE ON FILE',
      lede: 'Violence, sold as a sacrament',
      paras: [
        {
          text: 'Bungie\'s own runner\'s guide gives the cult three attributes and no history. Arachne is mysterious. It drives runner shells to their physical limits. It pursues its aims through violence, which it presents as an offering: the gift of silence. The phrasing matters to this audit. The gift is not given to the runner who signs the contract but to the one at the other end of the barrel. The guide makes the employee the priest and the target the congregation.',
          src: PS,
          badge: 'OFFICIAL'
        },
        {
          text: 'The faction screen, as fans transcribe it, files the cult as a registered body and leaves its money unexplained. Read together, its two claims about runners are one claim: an employer that counts every death as progress has every reason to revere the workers who supply the deaths. The codex adds a collectible category of death hymns, so the doctrine also reaches the player as liturgy to be gathered, not only as contracts to be taken.',
          src: WIKI,
          badge: 'COMMUNITY'
        },
        {
          text: 'The press reads it as the darkest employer on the board. Gamereactor places the cult on the outskirts of Tau Ceti IV, driven by death and by the data that can be harvested from it, and describes Charter as a god-like figure whose many arms hold weapons and a UESC soldier\'s heart. PCGamesN notes a blood-red, horror-film look in Bungie\'s social teasers and that the faction was absent from the closed alpha, so early players never saw its contracts.',
          src: `${GR}; ${PCG}`,
          badge: 'REPORTED'
        },
        {
          text: 'Two readings, both ours. First, "784s(g)" is styled like a clause in a tax code, the way real charities are filed by statute number; the colony\'s death cult is, on paper, a compliant nonprofit. Second, the doctrine fits the setting\'s mechanics: the colony keeps a Cryo Archive, and its runners die and are printed again. A faith that calls death a step is describing the runner\'s working week.',
          src: 'OUR READING',
          badge: 'SPECULATION'
        }
      ]
    },
    {
      type: 'style',
      title: 'CHARTER, VESTMENT',
      kicker: 'AGENT STRIP // UNCROPPED',
      image: {
        file: 'factions/ref-wiki-agent-arachne.png',
        alt: 'Tall agent strip: a translucent red headdress block capped by a black INFINITUM plate, two red glowing eyes in a pale engraved face, a red and white stole with serif Latin, a red veil at left, and a black and silver arm engraved with contour rings, beside a vertical ARACHNE tab.',
        caption: 'In-game agent art for Charter, rehosted by the Fandom wiki. The only Arachne picture in the archive. The many arms the press describes are not in this strip.'
      },
      pins: [
        { x: 72, y: 2, label: 'INFINITUM PLATE', note: 'A black slab at the crown with "INFINITUM" in white serif capitals, flanked by two small square sockets. It sits on the headdress like a title on a tomb.' },
        { x: 30, y: 8, label: 'MITRE BLOCK', note: 'The headdress is a tall rectangular box of translucent red, closer to lit resin than to cloth. Black bracket and cross marks are drawn across its face like registration marks on a print.' },
        { x: 58.4, y: 9.6, label: 'RED EYES', note: 'Two hard red lights behind the red block, the only emitting points on the strip. Below them a pale stone-grey face carries fine contour grooves on brow and cheek; grey pixel blocks form a cross-like glyph at the mouth.' },
        { x: 12, y: 30, label: 'VEIL AND FILAMENT', note: 'A sheer red veil falls down the left side, its folds lit from within. Thin white filament wires cross it in long loops and run down the whole strip, the one cold line in the red half.' },
        { x: 49, y: 41, label: 'LATIN STOLE', note: 'A red stole with white cut-outs in a curved, hourglass profile. "MORS VINCIT OMNIA" and "SUM QUOD ERIS" run up it in small serif capitals. A black clamp bites the second panel to the right.' },
        { x: 30, y: 69, label: 'ENGRAVED ARM', note: 'The lower half turns black and silver. A forearm guard is cut with nested contour rings like a topographic map, with a ringed stamp and a small two-letter mark near the wrist.' }
      ],
      notes: [
        { k: 'TYPE', v: 'Serif capitals on the plate and the stole; the faction tab alone uses a heavy white grotesque. The liturgy and the brand are set in different hands.' },
        { k: 'SPLIT', v: 'Red, lit and translucent above the stole; black, matte and engraved below it. The strip reads as a vestment over armour.' },
        { k: 'MATERIAL', v: 'Glass-like red resin, sheer cloth, carved stone face, engraved metal, hair-thin wire.' },
        { k: 'GAP', v: 'No in-world Arachne mark, prop or livery is in the archive. Everything below this plate is kin.' }
      ]
    },
    {
      type: 'notes',
      title: 'INSCRIPTIONS READ',
      kicker: 'ONE CARD PER VISIBLE TEXT',
      items: [
        { kicker: 'CROWN PLATE', title: 'INFINITUM', body: 'Latin for "without end" or "into the infinite". Set at the top of the headdress, it names the cult\'s promise before any face is seen: death as a door, not a wall.', src: STRIP, badge: 'OFFICIAL' },
        { kicker: 'STOLE, LINE 1', title: 'MORS VINCIT OMNIA', body: '"Death conquers all." It is the old motto "amor vincit omnia", love conquers all, with one word swapped. The cult keeps the grammar of romance and changes the god.', src: STRIP, badge: 'OFFICIAL' },
        { kicker: 'STOLE, LINE 2', title: 'SUM QUOD ERIS', body: '"I am what you will be." A tombstone formula in which the dead address the living. Worn on an agent who briefs runners, it reads as a forecast addressed to the employee.', src: STRIP, badge: 'OFFICIAL' },
        { kicker: 'SECOND PANEL', title: 'NOT A MIRROR', body: 'The right panel is set upside down and carries different words. Legible fragments: "OMNIA … AEQUAT" and "IN MO… AMUS", with the clamp covering the middle. Our reading of the first line is "omnia mors aequat", death levels all things; the second is unresolved.', src: 'OUR READING / FACTIONS/REF-WIKI-AGENT-ARACHNE.PNG', badge: 'SPECULATION' },
        { kicker: 'FOOT OF STRIP', title: 'THE LOOPED BAND', body: 'Near the bottom, faintly engraved in the black, a row of linked loops sits between two crosses beside a line of reversed microtext. Read as a chain of infinity signs, it closes the strip on the word it opened with.', src: 'OUR READING / FACTIONS/REF-WIKI-AGENT-ARACHNE.PNG', badge: 'SPECULATION' },
        { kicker: 'ICON', title: 'THREE HOOKS', body: 'The 128 px logo: a flat top bar with three stems hanging from it. Each swells to one side and sweeps back to a sharp point, with a small spur on the inner edge. It reads as a spider, a banner with tassels, or three meat hooks on a rail.', src: 'BUNGIE / IN-GAME FACTION ICON (FANDOM REHOST); OUR READING', badge: 'SPECULATION' }
      ]
    },
    {
      type: 'notes',
      title: 'THE LEDGER',
      kicker: 'WHAT IT ASKS // WHAT IT PAYS',
      items: [
        { kicker: 'ASKS', title: 'KILL STREAKS', body: 'Contracts centre on chaining kills and eliminating rival runners. The work order is other runners, not cargo.', src: `${GR}; ${PCG}`, badge: 'REPORTED' },
        { kicker: 'ISSUES', title: 'LONG BARREL, SHORT BLADE', body: 'Its kit suits precision rifles, sniper rifles, railguns and knives. Upgrades open armoury weapons, heavier melee and enhancements aimed at rival runners.', src: PS, badge: 'OFFICIAL' },
        { kicker: 'PAYS', title: 'WAGES AND INTEL', body: 'The contracts pay well and can include intel on nearby enemy squads, which suits a runner working alone.', src: GR, badge: 'REPORTED' },
        { kicker: 'WITHHOLDS', title: 'NO CAREER', body: 'Little gear or skill progression. The press advises leaving the cult to experienced runners.', src: GR, badge: 'REPORTED' },
        { kicker: 'BALANCE', title: 'A RENEWABLE PRODUCT', body: 'Every other employer buys what a runner carries out. Arachne buys the runner\'s death, and in a colony where runners are reprinted, that stock never runs out.', src: 'OUR READING', badge: 'SPECULATION' }
      ]
    },
    {
      type: 'gallery',
      title: 'DOCTRINE IN BUNGIE\'S COPY',
      kicker: 'KIN, NOT ATTRIBUTION',
      layout: 'pair',
      plates: [
        {
          file: 'keyart/standard-keyart-16x9.jpg',
          crop: [0, 0, 20, 75],
          caption: 'STANDARD KEY ART // META COLUMN: "DEATH IS THE FIRST STEP" (GAME-WIDE)',
          alt: 'Black column with a vertical lime MARATHON wordmark; beside it, small lime glyphs, the numbers 28 and 93, and a vertical micro-line reading MARATHON / TAU CETI IV and DEATH IS THE FIRST STEP.'
        },
        {
          file: 'motion-refs/2026-launch-cinematic-korine-vtw5BDpKgJM.jpg',
          caption: 'LAUNCH CINEMATIC THUMBNAIL // "IN DEATH WE\'VE JUST BEGUN" (2026-03-03)',
          alt: 'A blue-lit synthetic face with a pink eye in rain, beside lime type reading MARATHON, IN DEATH WE\'VE JUST BEGUN, OFFICIAL MUSIC VIDEO, FEAT. POPPY & SON LUX.'
        }
      ],
      note: 'These are Bungie\'s slogans for the whole game, not Arachne material. The key art files its tagline in the same mono microtype as a coordinate, beside two bare numbers; the cinematic sets its title in lime capitals beside a rain-lit synthetic face. The cult\'s doctrine and the marketing\'s say the same thing: death as the start of the run. That the two were written to rhyme is our speculation.'
    },
    {
      type: 'gallery',
      title: 'THE KILL IT BUYS',
      kicker: 'DEV INSIGHTS STILL // NOT AN ARACHNE IMAGE',
      layout: 'wide',
      plates: [
        {
          file: 'runners/ref-devinsights-cryo-corridor-downed-runner.png',
          crop: [25, 15, 80, 75],
          caption: 'CRYO ARCHIVE CORRIDOR // ONE RUNNER KNEELS OVER ANOTHER. FILED HERE AS THE ACT ARACHNE\'S CONTRACTS REWARD (SPECULATION)',
          alt: 'A hazy violet-blue corridor with pipes overhead: an armoured runner kneels with a rifle beside a second runner lying face down on the floor.'
        }
      ],
      note: 'No faction is named in Bungie\'s post. The still is here because it shows the transaction the ledger describes: one body standing, one on the floor, in the cold light of the Cryo Archive, the zone named for the sleep the cult calls a journey.'
    },
    {
      type: 'palette',
      title: 'RED ABOVE, BLACK BELOW',
      kicker: 'MEASURED ON THE STRIP',
      groups: [
        { label: 'UPPER HALF: MITRE AND VEIL', file: 'factions/ref-wiki-agent-arachne.png', hexes: ['#680811', '#7D0410', '#8F081B', '#870918', '#6A0104', '#410406', '#844A51'], note: 'Box [0,0,100,50] field and main red; the veil box [0,10,40,55]; the mitre and crown box [40,0,100,20], down to its shadow; and the stole box [35,26,70,60], where white and red average to a dusty rose. The page spot #7D0512 sits in this range.' },
        { label: 'LOWER HALF: BLACK, SILVER, DRIED RED', file: 'factions/ref-wiki-agent-arachne.png', hexes: ['#080607', '#111314', '#181819', '#373A3C', '#6A6D6F', '#6E040E', '#540309'], note: 'Box [0,50,70,100] field and its red; the engraved zone [0,60,50,80]; the band above the arm [0,55,70,65]; the arm guard [3,64,60,72] and its lit contours [10,66,40,71]. The red survives below the stole only as a dried trace.' }
      ]
    },
    {
      type: 'quotes',
      title: 'TWO READINGS',
      kicker: 'SELF-DESCRIPTION // PRESS',
      items: [
        { quote: 'the gift of silence', src: PS, badge: 'OFFICIAL' },
        { quote: 'Undoubtedly the scariest faction on this list.', src: GR, badge: 'REPORTED' }
      ]
    },
    {
      type: 'spec',
      title: 'CULT REGISTER',
      kicker: 'REGISTRY',
      rows: [
        { k: 'VOICE', v: 'Dave Fennoy', badge: 'REPORTED' },
        { k: 'CODEX', v: 'A collectible category titled "Arachne Death Hymns"', badge: 'COMMUNITY' },
        { k: 'COSMETICS', v: '"Disciples of Arachne" shell styles, earned through the Codex, mid-Season 1; no image on file', badge: 'OFFICIAL' },
        { k: 'ALPHA', v: 'Not in the closed alpha tests', badge: 'REPORTED' }
      ]
    },
    {
      type: 'related',
      title: 'CROSS-FILED',
      items: [
        { href: '/codex/#arachne', label: 'ARACHNE', kicker: 'CODEX', note: 'The short entry: death offered as release into silence.' },
        { href: '/shells/assassin.html', label: 'ASSASSIN', kicker: 'PALE FACE, RED EYES', note: 'The other pale synthetic face lit by red pinpoint eyes. No faction link claimed.' },
        { href: '/shells/bishop.html', label: 'BISHOP', kicker: 'THE HUNTER-KILLER', note: 'Red armour and a "+BISHOP+" serif wordmark between two crosses, the nearest letterform to Charter\'s plates. No faction link claimed.' },
        { href: '/codex/#the-wipe', label: 'THE WIPE', kicker: 'CODEX', note: 'The season-end reset: the one death the whole colony shares.' },
        { href: '/story/', label: 'THE STORY', kicker: 'CHRONOLOGY', note: 'Cryo, reprinting and the colony the cult preaches to.' }
      ]
    }
  ]
};
