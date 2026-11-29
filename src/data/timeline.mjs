// Story timeline. Shape: src/data/SCHEMA.md. Rows from research/06 §2; confidence per research/13 §1 and G13.
// Extra fields `hero` / `plates` on acts follow DESIGN-SPEC §6.1 as amended by EXPERIENCE-DIRECTION A7 / E7
// (the misc/reveal-cinematic stills are not used).

export default {
  acts: [
    {
      n: 1, key: "arrival", title: "ARRIVAL", fileId: "TC4-ST-01-000",
      hero: {
        file: "environments/tau-ceti-iv-orbit-reveal-cinematic.jpg", focal: [53, 50],
        alt: "Tau Ceti IV seen from orbit, with drifting debris and a wrecked satellite or pod.",
        caption: "CAPTURE: PRESENT ORBIT"
      },
      plates: [
        { file: "factions/ref-site-uesc-landscape.png", focal: [45, 34], alt: "A UESC colony complex at night: a deep-blue hull with a white UESC wordmark, yellow industrial towers and a violet moon with a satellite.", caption: "COLONY // UESC STRUCTURE // AS FOUND" }
      ],
      rows: [
        { year: "2472", event: "The UESC Marathon launches from Mars for the Tau Ceti system.", badge: "OFFICIAL", src: "BUNGIE / CRYO ARCHIVE OVERVIEW" },
        { year: "2773", event: "The ship arrives in the Tau Ceti system, about 300 years after launch.", badge: "OFFICIAL", src: "BUNGIE / CRYO ARCHIVE OVERVIEW" },
        { year: "2779", event: "The first colonists land on Tau Ceti IV, Dr. Clarissa Song among them.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" },
        { year: "2787", event: "The colony of New Cascadia is established.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" }
      ],
      cards: [
        {
          fileId: "TC4-ST-01-001", title: "30,000 COLONISTS",
          body: "Bungie gives the expedition 30,000 colonists, bound to settle an alien world. Contact with them was later lost.",
          badge: "OFFICIAL", sources: ["BUNGIE / CRYO ARCHIVE OVERVIEW"]
        },
        {
          fileId: "TC4-ST-01-002", title: "THE 24,000 DISCREPANCY",
          body: "The original 1994 manual lists 24,000 civilians aboard. Fan archives read the 30,000 figure as the colony's later peak, after growth on the planet. Bungie has not addressed the gap.",
          badge: "COMMUNITY", sources: ["MARATHON.BUNGIE.ORG / STORY", "MARATHONWIKI / LORE:NEW_CASCADIA"]
        },
        {
          fileId: "TC4-ST-01-003", title: "BEFORE LAUNCH",
          body: "Fan archives of the trilogy say the moon Deimos was acquired and converted into the Marathon between 2395 and 2408, and that a MIDA coup failed in 2466.",
          badge: "COMMUNITY", sources: ["MARATHON.BUNGIE.ORG / BEN REITER SYNOPSIS"]
        }
      ],
      gates: []
    },

    {
      n: 2, key: "fall", title: "THE FALL", fileId: "TC4-ST-02-000",
      plates: [
        { file: "environments/ref-artblast-markham-dire-marsh.jpg", alt: "Aerial view of NuCal farming complexes with lime and cobalt numbered blocks and red pressure spheres among trees.", caption: "CAPTURE: AS FOUND, PRESENT DAY" },
        { file: "environments/ref-artblast-mayle-perimeter-lighting.jpg", alt: "A violet and magenta interior with neon-pink tube lights and yellow NuCal hazmat suits.", caption: "CAPTURE: AS FOUND, PRESENT DAY" }
      ],
      rows: [
        { year: "2794", event: "Contact event: an alien attack on the colony, followed in October by orbital bombardment.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" },
        { year: "2795", event: "The UESC logs the loss of contact internally; planning for Project Goliath begins.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:PROJECT_GOLIATH" },
        { year: "2797", event: "The UESC salvage ship Equanimity departs for Tau Ceti.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TAU_CETI_IV" },
        { year: "2804", event: "The loss of contact is made public.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" },
        { year: "2805–09", event: "Sekiguchi's SILKworm technology becomes the WEAVEworm.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" },
        { year: "2811", event: "Trilogy: the S'pht are liberated at Lh'owon (Marathon 2).", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:S'PHT" },
        { year: "2812", event: "A novel contagion appears in the algae and bio-research facilities, then spreads to colonists.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" },
        { year: "2820–23", event: "Shepherd religious pamphlets circulate, later filed as confiscated colonial folklore.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" },
        { year: "2827", event: "The Anomaly erupts from the surface, in the era of colony president Luca Caruso.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:ANOMALY" }
      ],
      cards: [
        {
          fileId: "TC4-ST-02-001", title: "THREE DISASTERS",
          body: "Fan wikis, citing in-game codex entries, describe three successive disasters: the 2794 contact event, a 2812 contagion, and the 2827 Anomaly. No Bungie text gives these dates.",
          badge: "COMMUNITY", sources: ["MARATHONWIKI / LORE:TAU_CETI_IV", "MARATHONWIKI / LORE:ANOMALY"]
        },
        {
          fileId: "TC4-ST-02-002", title: "TRILOGY CONFLICT",
          body: "In the 1994–96 trilogy the colony is destroyed in 2794. The 2026 record has it survive until the contagion and the Anomaly decades later. Bungie has not acknowledged the change, and one fan page gives outlier dates of 2767 for arrival and 2812 for the attack. This dossier stays neutral.",
          badge: "COMMUNITY", sources: ["MARATHON.BUNGIE.ORG / BEN REITER SYNOPSIS", "MARATHONWIKI / LORE:TIMELINE"]
        },
        {
          fileId: "TC4-ST-02-003", title: "QUARANTINE",
          body: "Bungie's own explorer confirms that a quarantine operation began in the Dire Marsh before the colony was abandoned, and that an unidentified anomaly crosses several of its regions. Bungie gives no cause for the disappearance.",
          badge: "OFFICIAL", sources: ["BUNGIE / TAUCETI.WORLD EXPLORER: DIRE MARSH"]
        }
      ],
      gates: [
        {
          id: "gate-durandal-teaser", title: "DURANDAL",
          body: "In the trilogy, the ship AI Durandal leaves the colony in 2794 aboard the alien ship Sfiera. Bungie confirms he is back.",
          badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE"
        },
        {
          id: "gate-pfhor-teaser", title: "PFHOR",
          body: "Fan records name the 2794 attackers as the Pfhor, the alien slavers of the 1994 trilogy.",
          badge: "COMMUNITY", src: "MARATHONWIKI / LORE:PFHOR"
        }
      ]
    },

    {
      n: 3, key: "gold-rush", title: "THE GOLD RUSH", fileId: "TC4-ST-03-000",
      plates: [
        { file: "keyart/reveal-keyart-16x9.jpg", crop: [25, 0, 71, 53], alt: "Key art panel: a hooded Assassin shell.", caption: "KEY ART // ASSASSIN PANEL" },
        { file: "keyart/reveal-keyart-16x9.jpg", crop: [25, 53, 100, 100], alt: "Key art panel: three runner shells side by side.", caption: "KEY ART // RUNNER TRIO" }
      ],
      rows: [
        { year: "2872–85", event: "Runner and shell history: illicit Destroyer shells and Thief-shell heists.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" },
        { year: "2879", event: "The Consequence of Violence amendment bans military shells.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" },
        { year: "2881", event: "Trilogy epilogue: the attackers' home system is sacked. No human sees the S'pht after this.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:S'PHT" },
        { year: "2888", event: "A message reaches Earth, shown in the game's opening cutscene.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" },
        { year: "2893", event: "The game's present year, about a century after contact was lost.", badge: "OFFICIAL", src: "BUNGIE / OFFICIAL ART DATE MARK" },
        { year: "2893", event: "The Equanimity arrives and runner operations begin.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:TIMELINE" },
        { year: "2893", event: "Season 1, FIRST STEP: a new gold rush and a proxy war between rival factions (real date 2026-03-05).", badge: "OFFICIAL", src: "BUNGIE / INTRODUCING SEASONS" },
        { year: "2893", event: "Runners board the Marathon. The Cryo Archive opens (real date 2026-03-20).", badge: "OFFICIAL", src: "BUNGIE / CRYO ARCHIVE OVERVIEW" },
        { year: "2893", event: "UESC operations aboard the ship: First Mile, Winter Walk, Igloo and Primetime, a failed Vault 7 breach.", badge: "COMMUNITY", src: "MARATHONWIKI / LORE:SUBJECT01" }
      ],
      cards: [
        {
          fileId: "TC4-ST-03-001", title: "RUNNERS",
          body: "A runner is a bio-cybernetic mercenary whose mind is uploaded into a fresh shell each time the last one dies. CyberAcme's ONI runs in most shells; Sekiguchi's WEAVEworm silk grows the bodies.",
          badge: "OFFICIAL", sources: ["BUNGIE / THE FUTURE OF MARATHON", "PLAYSTATION / RUNNERS GUIDE"]
        },
        {
          fileId: "TC4-ST-03-002", title: "SIX FACTIONS",
          body: "Six competing factions hire runners: CyberAcme, NuCaloric, Traxus, MIDA, Arachne and Sekiguchi Genetics. Bungie frames their contest as a proxy war for power and for answers about the lost colony.",
          badge: "OFFICIAL", sources: ["BUNGIE / MARATHONTHEGAME.COM", "BUNGIE / INTRODUCING SEASONS"]
        },
        {
          fileId: "TC4-ST-03-003", title: "LOCKDOWN",
          body: "The UESC holds Tau Ceti IV as a restricted zone. Its security bots, commanders and orbital assets oppose every runner crew.",
          badge: "OFFICIAL", sources: ["BUNGIE / WELCOME TO SEASON 2"]
        }
      ],
      gates: []
    },

    {
      n: 4, key: "ongoing", title: "ONGOING", fileId: "TC4-ST-04-000",
      hero: {
        file: "keyart/symbiosis-keyart-16x9.jpg", focal: [43, 45],
        alt: "Symbiosis key art: runners in a magenta and violet overgrown alien marsh, with an alien creature and pink haze.",
        caption: "KEY ART // SYMBIOSIS // PRE-RELEASE"
      },
      plates: [],
      rows: [
        { year: "2026-06-02", event: "Season 2, NIGHTFALL: night deployments in the Dire Marsh, the Sentinel shell and the Cradle. The UESC escalates its lockdown.", badge: "OFFICIAL", src: "BUNGIE / WELCOME TO SEASON 2" },
        { year: "2026-07-21", event: "Vault Breaker, an experimental PvE mode, opens in the Cryo Archive.", badge: "OFFICIAL", src: "BUNGIE / MID-SEASON 2 PREVIEW" },
        { year: "2026-10-06", event: "Nightfall Refresh: progression and economy are wiped. The Codex carries over.", badge: "OFFICIAL", src: "BUNGIE / NIGHTFALL REFRESH AND SYMBIOSIS ROADMAP" },
        { year: "2026-12-08", event: "Symbiosis: a fungal Perimeter, the Tick Queen, the Bishop shell and the Expedition pact. Not yet released.", badge: "DATA PENDING", src: "BUNGIE / DEV DEEP DIVE: EXPEDITION" },
        { year: "2027-03", event: "New zone announced, with new alien combatants and more focused questlines.", badge: "OFFICIAL", src: "BUNGIE / THE FUTURE OF MARATHON" }
      ],
      cards: [
        {
          fileId: "TC4-ST-04-001", title: "NIGHTFALL",
          body: "Bungie says the Anomaly is changing and grows stranger after dark. The night marsh plays as survival horror: dimmed lights, blacked-out patches and new enemies in the dark.",
          badge: "OFFICIAL", sources: ["BUNGIE / WELCOME TO SEASON 2", "XBOX WIRE / NIGHT MARSH SPOTLIGHT"]
        },
        {
          fileId: "TC4-ST-04----", title: "SYMBIOSIS",
          body: "A fungal ecosystem is announced to spread across Perimeter, opening the Reservoir and the Burrows, with the Tick Queen at its summit. Its story is not in the record until release.",
          badge: "DATA PENDING", sources: ["BUNGIE / THE FUTURE OF MARATHON", "BUNGIE / DEV DEEP DIVE: EXPEDITION"]
        },
        {
          fileId: "TC4-ST-04-002", title: "DEEPER INTO THE UNKNOWN",
          body: "For March 2027 Bungie promises an entirely new zone, new alien combatants and stronger ties to the original trilogy. The zone has no name yet.",
          badge: "OFFICIAL", sources: ["BUNGIE / THE FUTURE OF MARATHON"]
        }
      ],
      gates: []
    }
  ],
  interval: { from: 2827, to: 2872 },
  finale: {
    file: "environments/s2-nightfall-02.jpg",
    alt: "A red-pink lightning-lit storm over a dark marsh at night."
  }
};
