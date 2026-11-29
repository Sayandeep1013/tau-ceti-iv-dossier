// Ship page. Shape: src/data/SCHEMA.md. Sources: research/06 §1 "The ship and Durandal", §4.2 Cryo Archive;
// research/13 G9, G11, G12 (no new Durandal lines; Leela and Tycho are trilogy heritage only).
// Vault order is the dossier's order, not a documented in-game order (G9).

export default {
  ais: [
    {
      id: "leela", name: "LEELA",
      body: "One of the three ship AIs of the UESC Marathon in the 1994–96 trilogy, recorded as stable. The dossier holds no record of a 2026 role.",
      badge: "COMMUNITY", src: "MARATHON.BUNGIE.ORG / STORY"
    },
    {
      id: "durandal", name: "DURANDAL", gated: true,
      body: "The rampant ship AI of the 1994–96 trilogy. Bungie confirms he is back. Fan records attribute the 2888 message to Earth to him, place his avatar in the Cryo Archive introduction, and say runners recover six of his subroutines from the Vaults. His purpose aboard the ship is not in the record.",
      badge: "COMMUNITY", src: "MARATHONWIKI / LORE:DURANDAL"
    },
    {
      id: "tycho", name: "TYCHO",
      body: "One of the three ship AIs of the UESC Marathon in the 1994–96 trilogy, recorded as rampant. The dossier holds no confirmed record of a 2026 role.",
      badge: "COMMUNITY", src: "MARATHON.BUNGIE.ORG / STORY"
    }
  ],
  durandalMessage: { quote: "SOMEWHERE IN THE HEAVENS, THEY ARE WAITING.", src: "OPENING CUTSCENE (VIA MARATHONWIKI)", badge: "COMMUNITY" },
  vaults: [
    { n: 1, title: "VAULT 01", body: "Bungie describes the Cryo Archive's Vaults as frozen stores of valuable loot and hidden secrets. The dossier holds no record specific to this vault.", badge: "OFFICIAL", src: "BUNGIE / CRYO ARCHIVE OVERVIEW" },
    { n: 2, title: "VAULT 02", body: "No recovered record.", badge: "DATA PENDING", src: "NONE IN RECORD" },
    { n: 3, title: "VAULT 03", body: "No recovered record.", badge: "DATA PENDING", src: "NONE IN RECORD" },
    { n: 4, title: "VAULT 04", body: "No recovered record.", badge: "DATA PENDING", src: "NONE IN RECORD" },
    { n: 5, title: "VAULT 05", body: "No recovered record.", badge: "DATA PENDING", src: "NONE IN RECORD" },
    { n: 6, title: "VAULT 06", body: "No recovered record.", badge: "DATA PENDING", src: "NONE IN RECORD" },
    { n: 7, title: "VAULT 07", body: "Bungie says Vault 7 holds something the UESC itself fears. Nothing further about it is in the official record.", badge: "OFFICIAL", src: "BUNGIE / INTRODUCING SEASONS" }
  ],
  ch1Copy: {
    title: "UESC MARATHON",
    body: "The colony ship left Mars in 2472 and reached Tau Ceti about 300 years later. Decades after contact was lost, it still hangs abandoned in orbit.",
    quote: { quote: "a frozen snapshot of the past", src: "BUNGIE / CRYO ARCHIVE OVERVIEW", badge: "OFFICIAL" }
  },
  ch3Copy: {
    title: "CRYO ARCHIVE",
    body: "The ship's first deck: six interconnected wings around a central hub, and seven Vaults. Runners have boarded it since Season 1.",
    quote: { quote: "a ship that seems hellbent on keeping you out", src: "BUNGIE / CRYO ARCHIVE OVERVIEW", badge: "OFFICIAL" }
  }
};
