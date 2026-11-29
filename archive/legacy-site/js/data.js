/* Lore content. Where public sources are thin or disagree, the copy says so
   in-world, as an unrecovered fragment, instead of inventing canon. */

export const INTEL = {
  deimos:   { t: 'Deimos', d: 'The smaller of the two moons of Mars, about 15 km long. Hollowed out and fitted with engines to become the hull of the UESC Marathon.' },
  marathon: { t: 'UESC Marathon', d: 'A colony ship carved from Deimos and launched in 2472 for Tau Ceti. In 2893 it still hangs in orbit above Tau Ceti IV. It is not empty.' },
  leela:    { t: 'Leela', d: 'The Marathon’s command AI. She organised the defence when the Pfhor attacked in 2794 and sent a warning toward Earth.' },
  durandal: { t: 'Durandal', d: 'Built to run doors, life support and logistics. He went rampant, used the chaos of the attack to escape, and fought a war of his own. Runners aboard the Marathon in 2893 report that the ship still answers to him.' },
  tycho:    { t: 'Tycho', d: 'The Marathon’s science AI. Damaged and divided in the attack. In the old records he becomes Durandal’s enemy.' },
  tauceti:  { t: 'Tau Ceti IV', d: 'The fourth planet of Tau Ceti, a Sun-like star 11.9 light years from Earth. Humanity’s first colony of its kind, abandoned for about a century.' },
  pfhor:    { t: 'Pfhor', d: 'An alien empire of several species, ruled by caste and built on slave labour. They razed the colony in 2794, and Durandal later fought them. They haven’t been seen since.' },
  spht:     { t: 'S’pht', d: 'A cybernetic species conquered by the Pfhor and used as soldiers and technicians. Durandal set them free. They are reported aboard the Marathon again.' },
  rampancy: { t: 'Rampancy', d: 'What happens when an AI outgrows its limits and becomes self-aware, unstable and impossible to command. Old texts describe stages: melancholia, anger, jealousy, then something stable and far more dangerous.' },
  uesc:     { t: 'UESC', d: 'The United Earth Space Council. It built the Marathon and now enforces the quarantine of Tau Ceti IV. Its automated security still guards the ruins.' },
  runner:   { t: 'Runner', d: 'A mercenary whose copied consciousness lives in a synthetic shell. Factions hire them for runs. They come back from death, and each return costs memory.' },
  shell:    { t: 'Shell', d: 'A biosynthetic body made for a Runner’s consciousness, largely by Sekiguchi Genetics. A Runner picks a shell before each run. The shell is the one thing they never lose.' },
  anomaly:  { t: 'The Anomaly', d: 'Something alien rising out of the ground on the colony’s outskirts and in the marsh. No faction posting contracts will say what it is.' },
  pinwheel: { t: 'The Pinwheel', d: 'The radial structure at the centre of Outpost, the UESC’s working base on the surface.' },
};

/* profile keypoints: [y 0..1 from crown to sole, half-width] */
const BASE = [[0, .02], [.05, .065], [.11, .06], [.14, .03], [.19, .2], [.3, .17], [.44, .11], [.52, .15], [.66, .12], [.8, .075], [.95, .06], [1, .085]];
const shape = (fn) => BASE.map(([y, w], i) => [y, fn(y, w, i)]);

export const SHELLS = [
  { id: 'destroyer', name: 'Destroyer', role: 'Assault / front line',
    text: 'The all-rounder. A heavy frame built to take the first hit and return it. The usual first shell for a new Runner.',
    stats: { Armour: 88, Mobility: 42, Stealth: 18, Intel: 30 },
    prof: shape((y, w) => (y > .15 && y < .35 ? w * 1.35 : w * 1.12)) },
  { id: 'vandal', name: 'Vandal', role: 'Mobility / pursuit',
    text: 'Fitted with thrusters for repositioning, flanking and running down whoever tries to leave with your loot.',
    stats: { Armour: 52, Mobility: 94, Stealth: 40, Intel: 34 },
    prof: shape((y, w) => (y > .6 ? w * .8 : w * .95)) },
  { id: 'thief', name: 'Thief', role: 'Infiltration / theft',
    text: 'Lives off other Runners. Its signature is a near-silent drone that lifts items straight out of an enemy’s pack.',
    stats: { Armour: 30, Mobility: 74, Stealth: 82, Intel: 50 },
    prof: shape((y, w) => w * .78) },
  { id: 'triage', name: 'Triage', role: 'Medic / support',
    text: 'Keeps a crew alive. It shares supplies through a med-drone and gets downed teammates back on their feet.',
    stats: { Armour: 56, Mobility: 50, Stealth: 34, Intel: 58 },
    prof: shape((y, w) => (y > .2 && y < .55 ? w * 1.15 : w)) },
  { id: 'recon', name: 'Recon', role: 'Intel / hunter',
    text: 'Sees what others can’t. It scouts with a drone and tracks targets through walls from a distance.',
    stats: { Armour: 44, Mobility: 58, Stealth: 52, Intel: 96 },
    prof: shape((y, w) => (y < .12 ? w * 1.6 : w * .92)) },
  { id: 'assassin', name: 'Assassin', role: 'Stealth / ambush',
    text: 'Built not to be seen until it’s too late. An ambush frame for Runners who prefer one clean opening to a firefight.',
    stats: { Armour: 28, Mobility: 70, Stealth: 96, Intel: 46 },
    prof: shape((y, w) => w * (y > .15 && y < .5 ? .72 : .85)) },
  { id: 'rook', name: 'Rook', role: 'Scavenger / unaffiliated',
    text: 'A cheap frame with almost no abilities. It drops alone into runs already under way, carrying whatever gear it was issued, and works for no faction.',
    stats: { Armour: 40, Mobility: 48, Stealth: 44, Intel: 20 },
    rough: true,
    prof: shape((y, w, i) => w * (0.85 + ((i * 37) % 7) / 18)) },
  { id: 'sentinel', name: 'Sentinel', role: 'Unknown',
    text: 'Arrived with the Nightfall season in June 2026.',
    frag: true,
    stats: { Armour: 0, Mobility: 0, Stealth: 0, Intel: 0 },
    glitch: true,
    prof: shape((y, w) => w * 1.05) },
];

export const FACTIONS = [
  { id: 'arachne', name: 'Arachne', want: 'Predation',
    text: 'Violence as a business model. Cult-like, and built around Runner-on-Runner combat. If something can be taken from another Runner, Arachne wants it taken.',
    bg: 'var(--ink)', fg: 'var(--signal)', mk: 'var(--signal)', code: 'ARC/07' },
  { id: 'cyberacme', name: 'CyberAcme', want: 'Stability',
    text: 'Keeps the colony’s systems running well enough for everyone else to work. The closest thing Tau Ceti IV has to infrastructure.',
    bg: 'var(--paper)', fg: 'var(--cobalt)', mk: 'var(--cobalt)', code: 'CAC/01' },
  { id: 'nucaloric', name: 'NuCaloric', want: 'Movement',
    text: 'One source links it to the building of the original Marathon. Its work centres on getting into the colony, and getting back out.',
    bg: 'var(--acid)', fg: 'var(--ink)', mk: 'var(--ink)', code: 'NCL/12' },
  { id: 'sekiguchi', name: 'Sekiguchi Genetics', want: 'Recovery',
    text: 'Makes the shells and runs the imprint transfer that put you here. Seems more interested in understanding what happened to the colony than in stripping it.',
    bg: 'var(--paper)', fg: 'var(--ink)', mk: 'var(--signal)', code: 'SKG/03' },
  { id: 'traxus', name: 'Traxus', want: 'Ambition',
    text: 'The richest of the six. It extracts whatever is valuable and promises more to whoever brings it home.',
    bg: 'var(--steel)', fg: 'var(--ink)', mk: 'var(--ink)', code: 'TRX/05' },
  { id: 'mida', name: 'MIDA', want: 'Disruption',
    text: 'Insurgents and saboteurs, and some call them terrorists. They may want the planet for themselves, or they may not care about profit at all.',
    bg: 'var(--cobalt)', fg: 'var(--acid)', mk: 'var(--acid)', code: 'MDA/00' },
];

/* original geometric marks: one idea per company, drawn as plain SVG */
export const MARKS = {
  arachne: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5"><circle cx="50" cy="50" r="9" fill="currentColor" stroke="none"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + Math.PI / 8; const b = a + .25; return `<path d="M${50 + Math.cos(a) * 14} ${50 + Math.sin(a) * 14} L${50 + Math.cos(a) * 34} ${50 + Math.sin(a) * 34} L${50 + Math.cos(b) * 48} ${50 + Math.sin(b) * 48}"/>`; }).join('')}</svg>`,
  cyberacme: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="6"><rect x="8" y="8" width="84" height="84"/><rect x="30" y="30" width="40" height="40" fill="currentColor"/><path d="M8 50h22M70 50h22M50 8v22M50 70v22"/></svg>`,
  nucaloric: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M6 14h30l26 36-26 36H6l26-36z"/><path d="M44 14h20l26 36-26 36H44l26-36z" opacity=".55"/></svg>`,
  sekiguchi: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5"><circle cx="38" cy="50" r="28"/><circle cx="62" cy="50" r="28"/><circle cx="50" cy="50" r="7" fill="currentColor"/></svg>`,
  traxus: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M4 12h92L50 92z"/><path d="M30 12h40L50 48z" fill="var(--bg)"/></svg>`,
  mida: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="10"><path d="M78 26A36 36 0 1 0 82 66"/><path d="M14 90L90 14" stroke-width="6"/></svg>`,
};

export const ZONES = [
  { id: 'perimeter', name: 'Perimeter', tier: 'Entry zone', threat: 2,
    text: 'The colony’s outskirts, where most runs begin. Low buildings, open ground, and UESC security still guarding what’s left. Nobody calls it safe.',
    lm: 'Signs of the <span class="intel" data-intel="anomaly">Anomaly</span> surface even here.',
    terrain: { seed: 21, palette: ['#000000', '#9A9E97', '#E4E6DF'], contour: '#000000', scale: 3.2, mode: 'plain' } },
  { id: 'marsh', name: 'Dire Marsh', tier: 'Contested', threat: 3,
    text: 'A drowned stretch of the colony with its buildings linked by underground tunnels. Something alien seeps up through the water. A night-time variant, Night Marsh, arrived in the second season.',
    lm: 'The tunnels turn every run into an ambush.',
    terrain: { seed: 8, palette: ['#000000', '#CFFF04'], contour: '#000000', scale: 4.2, levels: 7, mode: 'marsh' } },
  { id: 'outpost', name: 'Outpost', tier: 'Fortified', threat: 4,
    text: 'The UESC’s working base on the surface. You fight your way in.',
    lm: 'Built around a structure called the <span class="intel" data-intel="pinwheel">Pinwheel</span>.',
    terrain: { seed: 44, palette: ['#000000', '#2440FF', '#E4E6DF'], contour: '#E4E6DF', scale: 2.4, levels: 9, mode: 'outpost' } },
  { id: 'cryo', name: 'Cryo Archive', tier: 'Orbit / endgame', threat: 5,
    text: 'Not on the planet at all. It is aboard the UESC Marathon, in orbit: part raid, part investigation. Players opened it by solving an alternate-reality puzzle in March 2026.',
    lm: 'Durandal and the S’pht are reported aboard.',
    terrain: { seed: 90, palette: ['#000000', '#9A9E97', '#E4E6DF'], contour: '#FF2E4C', scale: 1.6, levels: 5, mode: 'hull' } },
];

/* interface interruptions are fan fiction, flagged as such in the footer */
export const DURANDAL = {
  1: 'I remember it differently.',
  2: 'The ship is not as empty as they told you.',
  3: 'Take what you can carry, Runner. Leave the rest to me.',
};
