# 05 — Runner Shells & Factions (visual + narrative study)

Research date: 2026-11-29. Scope: Marathon (Bungie, 2026), its runner shells, its six factions, the UESC and its enemies, and character design philosophy, so the fan site can build one themed page per shell.

**Tags:** **[OFFICIAL]** = Bungie text (Steam announcements mirror Bungie.net and the in-game copy). **[REPORTED]** = press, Wikipedia, interviews. **[COMMUNITY]** = fan wiki or guide sites. **[OBSERVATION]** = my own description of an image I downloaded and viewed.

**Source note.** The Bungie.net news pages and marathonthegame.com are rendered by JavaScript. Bungie's announcement bodies were pulled in full from the Steam News API (`api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3065800`), 110 posts from 2025-04 to 2026-11-24. Each one is cited below as `https://store.steampowered.com/news/app/3065800/view/<gid>`. The in-game "UESC threat eval" bios and the faction overview text come from the fandom wiki, which transcribes the in-game copy. They are tagged [COMMUNITY] because I could not see the game client to confirm them.

---

## 0. Baseline corrections (summary)

| Baseline belief | Verdict |
|---|---|
| The game has launched | **Confirmed.** Released 2026-03-05 on PS5, Xbox Series X\|S and PC [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1821922921821531. Season 2 "Nightfall" began 2026-06-02. The Nightfall Refresh landed 2026-10-06. **Symbiosis (2026-12-08) has not shipped yet** [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1845383656397024 |
| Shells: Destroyer, Vandal, Thief, Triage, Recon, Assassin, Rook | **Confirmed** [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1821922921813467. Bungie calls Rook a **"frame"** for "scavenger mode", not a full shell: you bring no loadout and risk nothing. |
| Sentinel, "role unclear" | **Resolved.** Sentinel is the "DEFENSIVE STRATEGIST", added in Season 2 (2026-06-02) [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1833968530885662 |
| (missing from baseline) | **Bishop**, the "HUNTER KILLER", a "high-performance robot samurai". Announced 2026-09-24, cinematic released 2026-11-24, ships with Symbiosis on 2026-12-08. **Its kit is not public yet** [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1844751498222206 , https://store.steampowered.com/news/app/3065800/view/1849827110446825 |
| Factions: CyberAcme, NuCaloric, Traxus, MIDA, Arachne, Sekiguchi Genetics | **Confirmed**: "six competing factions" [OFFICIAL] https://www.marathonthegame.com/ |
| Runners are human consciousnesses in cybernetic shells | **Confirmed, with Bungie's wording:** "moddable **biosynthetic** bodies". "You've sacrificed your physical form and transferred your consciousness into a biosynthetic shell" [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1821922921813467. Elsewhere Bungie says "bio-cybernetic mercenary whose consciousness can be re-uploaded into a new shell after death" [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1844751498222206 |

---

## 1. Roster table

| Shell | Official archetype | Cinematic tagline (official post text) | Prime | Tactical | Traits | Wiki "series" name / voice [COMMUNITY] | Added |
|---|---|---|---|---|---|---|---|
| **Destroyer** | Combat specialist | "Initiating consciousness transfer to DESTROYER SHELL. ///// ARCHETYPE: COMBAT SPECIALIST" | Search and Destroy | Riot Barricade | Thruster; Tactical Sprint | Locus / male | Launch |
| **Assassin** | Shadow agent | "Neural sync initiated with ASSASSIN SHELL. /// ARCHETYPE: SHADOW AGENT" | Smoke Screen | Active Camo | Shadow Dive; Shroud | Void (male); Silhouette (female, date unknown) | Launch |
| **Recon** | Intel specialist | "ECHO SYSTEMS TUNED // INTERROGATION SUBSYS ONLINE // YOU CAN RUN, BUT YOU CAN'T HIDE." | Echo Pulse | Tracker Drone | Interrogation; Stalker Protocol | Blackbird / female | Launch |
| **Vandal** | Combat anarchist | "VANDAL SHELL // COMBAT ANARCHIST — CYBERNETICS TUNED, READY TO RUN" | Amplify | Disrupt Cannon | Microjets; Power Slide | Glitch / female | Launch |
| **Thief** | Covert acquisitions | "THIEF SHELL /// ARCHETYPE: COVERT ACQUISTIONS [sic]" | Pickpocket Drone | Grapple Device | X-Ray Visor; The Finer Things | Icon / female | Launch |
| **Triage** | Field medic | "TRIAGE SHELL // FIELD MEDIC — SURVIVAL IS VIOLENCE" | Reboot+ | Med-Drone | Shareware.exe; Battery Overcharge | Aux / male | Launch |
| **Rook** | Scavenger ("frame") | "ROOK ONLINE // ARCHETYPE: SCAVENGER" | Recuperation | Signal Mask | none listed | unknown | Launch (scavenger mode) |
| **Sentinel** | Defensive strategist | "SENTINEL SHELL // DEFENSIVE STRATEGIST — ZONE CONTROL TECH PREPPED, PRIMED, AND READY" | Defender System | Snare Mine | Prey Tracker; Castle Doctrine | Rampart / unknown | Season 2, 2026-06-02 |
| **Bishop** | **"HUNTER KILLER"** (cinematic), "robot samurai" (blog) | "BISHOP SHELL // HUNTER KILLER — STRIKE ONCE, STRIKE FAST" | not revealed | not revealed | not revealed | unknown | Symbiosis, 2026-12-08 (upcoming) |

Sources for the table:
- Archetypes and one-line descriptions [OFFICIAL]: https://store.steampowered.com/news/app/3065800/view/1821922921813467
- Cinematic post text [OFFICIAL]: Destroyer https://store.steampowered.com/news/app/3065800/view/1822556746167571 · Assassin …/1823191198611706 · Rook …/1825093633198003 · Thief …/1827626365763761 · Recon …/1829528821315698 · Triage …/1833334318566586 · Vandal …/1835871199301049 · Sentinel …/1842212951297272 · Bishop …/1849827110446825
- Ability names and descriptions [COMMUNITY, in-game text transcribed]: https://marathonthegame.fandom.com/wiki/Runners
- Sentinel kit [OFFICIAL]: https://store.steampowered.com/news/app/3065800/view/1833968530885662. Triage's "Reboot+" and "Med-Drone" also appear in Bungie patch notes [OFFICIAL] (Steam News API corpus).
- Series names [COMMUNITY]: https://marathonthegame.fandom.com/wiki/Runners/Combat_Specialist/Series (and the matching `/Series` subpages). The art director's naming of "Glitch" as Vandal's former identity independently backs these names (section 5).

**Ability-name conflict.** One aggregator lists Triage's prime as "Capacitive Gauntlets" [REPORTED] https://tech.yahoo.com/gaming/articles/marathon-runner-shells-abilities-traits-145308327.html. The wiki and Bungie's own patch notes both say **Reboot+**. Treat "Capacitive Gauntlets" as outdated (possibly alpha-era) or wrong.

**Shell manufacturer.** The wiki lists every shell as made by **Sekiguchi Genetics** [COMMUNITY] https://marathonthegame.fandom.com/wiki/Runners/Combat_Specialist. Bungie's official text supports this: the Collector's Edition is "inspired by Sekiguchi Genetics' shell-weaving process", with a miniature "WEAVEworm" [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1821922921821531. Season 2's Cradle lets you "empower the WEAVEworms that create your biocybernetic bodies" [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1833968530885662

---

## 2. Per-shell profiles

**Shared visual frame (applies to all bio-art).** The in-game biography art (wiki copies, viewed) uses one treatment for every shell. A tight, cropped 3/4 portrait sits under a heavy "scan" overlay: horizontal glitch bands, pixel-block mosaic, a fine `+` registration-cross grid, CRT vertical-line texture, film grain, and a small reticle reading "01 Set / ID-P / SN-C / MOD / #". Each shell has **one dominant monochrome wash** behind it [OBSERVATION] (files `assets/official/runners/ref-wiki-bioart-*.png`). Each bio also ends with a fake document ID such as `[excerpt, UESC threat eval: rnnr.dstryr.fileID55430c_p496]`. Officially, then, **shell bios are written as UESC security dossiers on the runner** [COMMUNITY: in-game text via wiki].

### 2.1 Destroyer — Combat specialist
- **Official description:** "Armed with a personal defense barricade, missile systems, and movement thrusters, Destroyer shells are designed to bring the fight to enemy threats." [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1821922921813467
- **Kit** [COMMUNITY, in-game text] https://marathonthegame.fandom.com/wiki/Runners/Combat_Specialist:
  - Prime, **Search and Destroy**: shoulder-mounted missile pods. Sustained damage launches homing missiles that Immobilize.
  - Tactical, **Riot Barricade**: a toggled energy barricade.
  - Traits: **Thruster** (an airborne boost) and **Tactical Sprint** (a double-tap sprint that costs heat).
- **In-game dossier:** "Advanced weapons systems, a personal defense barricade, and increased movement abilities…" (UESC threat eval rnnr.dstryr) [COMMUNITY]
- **Visual design** [OBSERVATION, ref-wiki-bioart-destroyer.png]:
  - **Silhouette:** the bulkiest launch shell. Oversized, boxy shoulder and forearm modules (the missile pods) and a rounded full-face helmet.
  - **Materials:** smooth matte white "appliance" plastic panels over dark undersuit.
  - **Helmet:** a wraparound **red visor band**, a small cyan glyph on the crown, and a circle-and-square icon pair on the brow.
  - **Gear:** a forearm plate printed with a 2×2 grid of rounded-square glyphs, and an "X" cross mark on the shoulder block.
  - **Bio-art wash:** electric cobalt blue.
- **Cosmetics:**
  - MIDNIGHT DECAY Destroyer style in the Deluxe Edition [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1821922921821531
  - A Season 1 Rewards Pass premium style [OFFICIAL] (Steam "Marathon Rewards Pass Update", gid 1826992588589089)
  - A ranked "Gold" Destroyer style [OFFICIAL] (Steam "Ranked in Marathon", gid 1827626365750517)
- **Lore/personality:** No named character is public. The wiki says each series' "vocalization pattern is an amalgamation of combat field leaders" [COMMUNITY] https://marathonthegame.fandom.com/wiki/Runners. That text appears to be series flavor copy; its exact scope is unverified.
- **Marketing:** cinematic YouTube `1_tFPT5X2hs`, framed as a "consciousness transfer" boot sequence.

### 2.2 Assassin — Shadow agent
- **Official description:** "Synthetic smoke deployment and camouflage technology allow Assassin shells to plan unseen strikes or take cover during hostile engagements." [OFFICIAL] (Dev Insights, link above)
- **Kit** [COMMUNITY] https://marathonthegame.fandom.com/wiki/Runners/Shadow_Agent:
  - Prime, **Smoke Screen**: a thrown smoke disc that lays a line of smoke fields.
  - Tactical, **Active Camo**: invisibility.
  - Traits: **Shadow Dive** (an aerial slam that deploys smoke) and **Shroud** (auto-camo inside smoke).
- **Dossier:** "…The ability to move undetected makes Assassins valued allies and lethal enemies." (rnnr.assn) [COMMUNITY]
- **Visual design** [OBSERVATION, ref-wiki-bioart-assassin.png]:
  - **Silhouette:** a deep **hood** over a pale, human-like synthetic face with one **red pinpoint eye light**.
  - **Body:** a dark body with red strap details and an asymmetric shoulder mass.
  - **Bio-art wash:** deep ultramarine/indigo with pink accent bars.
  - This is the most "human face" presentation of the stealth shells.
- **Series:** two series exist, Void (male) and Silhouette (female) [COMMUNITY]. That makes Assassin the only shell with two listed series.
- **Cosmetics:**
  - MIDNIGHT DECAY Assassin style [OFFICIAL]
  - "Assassin Runner Shell Style — Spectral Mist" (Season 2 Steam bundle) [OFFICIAL] (Steam "Marathon Update 1.1.0", gid 1833968530900587)
  - Bungie patch notes say the smoke puck changes appearance with the equipped shell style [OFFICIAL]
- **Marketing:** cinematic `i46lq8NS2JI`, framed as "Neural sync initiated…".

### 2.3 Recon — Intel specialist
- **Official description:** "Recon shells excel at identifying threats and tracking movements using echo pulses, tracker drones, and holographic footstep trails." [OFFICIAL]
- **Kit** [COMMUNITY] https://marathonthegame.fandom.com/wiki/Runners/Intel_Specialist:
  - Prime, **Echo Pulse**: directional sonar pulses.
  - Tactical, **Tracker Drone**: a seeking microbot that causes Overheat.
  - Traits: **Interrogation** (warns you when you are pinged; finishers ping the victim's crew) and **Stalker Protocol** (a holographic trail behind shield-broken targets).
  - Echo Pulse was nerfed on 2026-10-06 [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1845383656397024
- **Visual design** [OBSERVATION]:
  - **Bio-art (ref-wiki-bioart-recon.png):** a profile view. Dark helmet with a **large rounded smoked/red visor dome**, a glowing white-blue face-plate segment, a red horizontal scanner slit at chest height, and a green "X" glyph on the glove. Saturated **orange-red wash**.
  - **Gameplay still (ref-devinsights-recon-lime-helmet-gameplay.png):** a shell with a **stacked, blocky lime-green helmet** studded with red lens arrays, white/grey legs, and lime cuff accents. It walks through red glowing footprints, which reads as the Stalker Protocol trail. I am inferring that this is Recon.
- **Cosmetics:** a Season 1 Rewards Pass free-track Recon style [OFFICIAL].
- **Marketing:** cinematic `6q2A6PLiNMs`. The tagline "YOU CAN RUN, BUT YOU CAN'T HIDE" is the most personality-forward of the shell taglines.

### 2.4 Vandal — Combat anarchist
- **Official description:** "Vandal shells traverse ground at incredible speeds, using their advanced movement and knockback cannon to disrupt combat." [OFFICIAL]. Bungie's example build turns the arm cannon into a self-propel rocket jump [OFFICIAL] (Dev Insights).
- **Kit** [COMMUNITY] https://marathonthegame.fandom.com/wiki/Runners/Combat_Anarchist:
  - Prime, **Amplify**: movement overcharge.
  - Tactical, **Disrupt Cannon**: the arm transforms into a cannon. Press for a push blast, hold to overcharge.
  - Traits: **Microjets** (double jump) and **Power Slide**.
- **Visual design** [OBSERVATION, ref-wiki-bioart-vandal.png]:
  - **Face:** the most "fashion" face in the roster. Exposed synthetic female face with **white blunt-fringe hair** (rendered as stiff plastic strands) and glowing **magenta square pupils**. Graphic face paint: orange chevrons on one cheek, red checker ticks above the brows, a **violet "X" over a cobalt-blue lip**.
  - **Head:** chunky black audio/comm blocks on each side of the head, marked with an "X" and "+" glyph.
  - **Body:** white jacket and black gloves with **hot-pink and cobalt** cuff graphics.
  - **Bio-art wash:** pale steel-blue/grey.
- **Footwear:** the art director singled out Vandal's (then "Glitch") **footwear** as sneaker-culture design [REPORTED] https://www.readergrev.com/p/exit-interview-joseph-cross-marathon. Some fans found the Glitch design "too loud"; Cross replied there's room for both styles [REPORTED] https://www.vice.com/en/article/bungie-marathon-art-director-responds-to-criticism-that-the-game-is-too-bleak-looking/
- **UI reference:** the official loadout screen (ref-devinsights-vandal-loadout-ui.png) shows a grey wireframe body silhouette. Stats run in a left column: Heat Capacity, Agility, Loot Speed, Melee Damage, Prime/Tactical Recovery, Self-Repair Speed, Finisher Siphon, Revive Speed, Hardware, Firewall, Fall Resistance, Ping Duration. Item tiles are coded by rarity color: lime, cyan, magenta, yellow [OBSERVATION]. This is useful for the "spec sheet" module on each shell page.
- **Cosmetics:** MIDNIGHT DECAY Vandal style [OFFICIAL].
- **Marketing:** cinematic `MiAuW_YAlwA`, released mid-Season 2 (2026-06-17).

### 2.5 Thief — Covert acquisitions
- **Official description:** "With enhanced visors and piloted butterfly drone, Thief shells can locate and acquire loot, then use their grapple to push an advantage or make an escape." [OFFICIAL]
- **Kit** [COMMUNITY] https://marathonthegame.fandom.com/wiki/Runners/Covert_Acquisitions:
  - Prime, **Pickpocket Drone**: a piloted drone with a hooked tether that steals the highest-value item.
  - Tactical, **Grapple Device**.
  - Traits: **X-Ray Visor** (highlights containers and hostiles in the color of their best item; can hack optics) and **The Finer Things** (buffs that scale with a full backpack).
- **Visual design** [OBSERVATION]:
  - **Bio-art (ref-wiki-bioart-thief.png):** a female synthetic face framed by a **white padded hood/collar wrap**. Dark hair strands, magenta-green iris lights, and inked line markings on the cheek. A sage/grey-green, desaturated wash. Reads as "streetwear thief".
  - **Gameplay still:** `runners/thief-runner-blog-05.jpg` shows the **Pickpocket Drone**, a blue quadcopter (Bungie's "piloted butterfly drone") flown with a handheld controller [OBSERVED, 09 §2b].
  - The still saved as `ref-devinsights-thief-pickpocket-drone.png` (= `triage-runner-blog-04.jpg`) is **not Thief** (about 95% confidence, 09 §2b). It shows the **Triage** shell: teal-and-black bodysuit with a cream chest rig, small printed tags ("S8"), purple-tinted face and green eye lights. Its twin-cube white object with cobalt "open hand" decals and a speaker-grille face is Triage's **Med-Drone**. The filename is kept but is misleading.
- **Hero shell:** the 1/6-scale Collector's Edition statue is the **Thief** [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1821922921821531. Thief is effectively the hero/mascot shell.
- **Cosmetics:**
  - MIDNIGHT DECAY Thief [OFFICIAL]
  - "Acid Abyss" Thief skin and "Thief Weaverunner" shell (patch notes) [OFFICIAL] (Steam "Marathon Update 1.1.0.x")
  - S1 Rewards Pass premium Thief style [OFFICIAL]
- **Marketing:** cinematic `wr6Q9J4Z8dQ`.

### 2.6 Triage — Field medic
- **Official description:** "Triage shells help keep themselves and allies alive using deployable healing drones, onboard reboot abilities, and combat buffs." [OFFICIAL]
- **Kit** [COMMUNITY] https://marathonthegame.fandom.com/wiki/Runners/Field_Medic:
  - Prime, **Reboot+**: a defibrillator that revives crew from range and EMPs hostiles.
  - Tactical, **Med-Drone**.
  - Traits: **Shareware.exe** (shares consumables through the drone) and **Battery Overcharge** (weapon boost for heat; volt shield-breaks cause EMP).
- **Dossier:** "…Mend health and shields and even reboot crewmates at a distance to survive and fight again and again." (rnnr.trge) [COMMUNITY]
- **Visual design** [OBSERVATION, ref-wiki-bioart-triage.png]:
  - **Face:** a dark synthetic face under a **white faceted mask/helmet** split down the face, with **green eye lights** and a **red cross module** on the temple (the medic signifier).
  - **Body:** a tall black padded collar and a **yellow coiled tube** over the shoulder. A white torso with a red geometric cross-and-arrow emblem, black wave-stripe graphics, and a large black "C" glyph.
  - **Bio-art wash:** **acid lime green**.
- **Drone color:** Med-Drones follow the Triage's cosmetic color scheme [OFFICIAL] (patch notes).
- **Tagline:** "SURVIVAL IS VIOLENCE" [OFFICIAL] is a deliberate subversion of the healer fantasy.
- **Marketing:** cinematic posted 2026-05-20.

### 2.7 Rook — Scavenger "frame"
- **Official description:** "The Rook frame is designed for scavenger mode… drop into a match that's already in progress as a solo player. You won't be able to bring a loadout, but you also aren't risking anything." [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1821922921813467
- **Kit** [COMMUNITY] https://marathonthegame.fandom.com/wiki/Runners/Scavenger:
  - Prime, **Recuperation**: a prototype frame's emergency self-repair.
  - Tactical, **Signal Mask**: a holodisplay mask that hides you from UESC.
  - Rooks spawn with a **Mercy Kit** [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1829528821317890
  - Rooks cannot progress faction contracts [REPORTED] https://en.wikipedia.org/wiki/Marathon_(2026_video_game)
- **Visual design** [OBSERVATION, ref-wiki-bioart-rook.png]:
  - **Silhouette:** a crude, **utilitarian mannequin-robot**. A spherical/egg head with a cross-shaped visor slit in red/green.
  - **Surface:** the torso is a dense **collage of stenciled labels**: "FEED FEED", "CERT", "flek-shar 0158 601 477", "MT", a large kanji-like UESC-style glyph, serial strings, and scrawled marker graffiti on cream panels.
  - **Bio-art wash:** cobalt/violet glitch with red chromatic aberration. Reads as a disposable, tagged, second-hand body.
- **Marketing:** "Rook Cinematic" (`Nertr9Lt9Ic`), released before the Server Slam.

### 2.8 Sentinel — Defensive strategist (Season 2)
- **Official description:** "a new shell built for controlling space and defending areas" [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1833968530885662
- **Kit** [OFFICIAL], same post:
  - Prime, **Defender System**: "an automated laser platform which identifies and destroys incoming enemy grenades and missiles" and boosts nearby crew weapon handling.
  - Tactical, **Snare Mine**: a thrown proximity mine whose submunitions Immobilize.
  - Passive, **Castle Doctrine**: resistances after splash damage, plus faster close-range handling when surrounded.
  - Trait, **Prey Tracker**: a short-range motion tracker.
- **Design commentary:** Bungie framed Sentinel as an answer to rocket-drone barrages and teams rushing you down [OFFICIAL, same post]. A press report says it was designed to answer Season 1's grenade-spam openers [REPORTED] https://www.digitalcitizen.life/marathon-season-2-brings-a-new-progression-system-night-marsh-map-and-sentinel-runner-shell/
- **Dossier:** "…Every gadget in a Sentinel's arsenal is tuned to control encounters." (rnnr.sntnl) [COMMUNITY]
- **Visual design** [OBSERVATION, ref-wiki-bioart-sentinel.png]:
  - **Helmet:** a **red visor/helmet block printed with black organic camo blotches** and the number "0/2".
  - **Body:** a dark armored body with a **backpack column of pink rounded-square "chip" glyphs** plus Greek-ish letters "K", "β", and a partial "ch…" wordmark. White triangle studs on the shoulder and a cross-and-dot torso emblem.
  - **Bio-art wash:** **crimson-to-violet**.
- **Marketing:** Sentinel launched 2026-06-02, but its cinematic only arrived on 2026-08-26 (`4xKp_4mc5HM`).

### 2.9 Bishop — Hunter killer (Symbiosis, 2026-12-08, upcoming)
- **Official description:** "Bishop: Marathon's high-performance robot samurai. Bishop is a fast, surgical hunter-killer built around speed, surprise, and devastating bursts of melee damage." [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1844751498222206
- **Cinematic:** "BISHOP SHELL // HUNTER KILLER / STRIKE ONCE, STRIKE FAST", cinematic `HPpil08YIRc`, posted 2026-11-24 [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1849827110446825
- **Kit:** **Unknown.** Bungie has not published ability names as of 2026-11-29 [COMMUNITY] https://marathonthegame.fandom.com/wiki/Bishop
- **Visual design** [OBSERVATION, ref-wiki-bishop-splash.jpg, 2000×1125, which appears to be the official key art with a "+BISHOP+" serif wordmark]:
  - **Silhouette:** a **lacquer-red, angular, robotic** shell. A **white egg-shaped head plate numbered "99"** in black italic serif.
  - **Kabuto read:** a pair of swept-back **flat translucent fin/blade plates** (a kabuto-like crest, which reads as the samurai cue).
  - **Face/chest:** a glowing white-violet "V/checker" face emitter. Chest and shoulder blocks are stenciled "MT.", "R", "ESC", "3X" and "OOJ" (yellow), with white tiger-stripe/sawtooth graphics.
  - **Treatment:** heavy red motion blur with blue chromatic fringing.
  - **HUD framing:** vertical HUD text runs down the left edge: "GEOLOGICAL SURVEY: INCOMPLETE / FILES MISSING / STATUS: UNKNOWABLE", "UESC MARATHON ARCHIVE ACCESS. CONNECTION TERMINATED", "SHELL PROVISIONING: ACTIVE / DATASET: DOWNLOADING [67%]".
  - **Glyphs:** a **rose** glyph, a "Z" mark, "r:d1", "COL-NET" with a globe glyph, "SHELL [RETAINED]", and "XOR-CODER COMPILING… HANDSHAKE FAILED".
  - **Caveat:** the HUD text is my reading of the image. Its lore meaning is unknown.
- **Unknowns:** manufacturer and personality.

---

## 3. Factions

### 3.1 Factions table

| Faction | What it is (lore) | Wants / sells | Agent (handler) | Agent VA [REPORTED] | Logo (from the 128 px in-game icon) | Agent color identity [OBSERVATION] |
|---|---|---|---|---|---|---|
| **CyberAcme** ("CyAc", CyberAcme Systems, Inc.) | AI-architecture, data and cybersecurity megacorp that powered the Marathon's AI suite. It provides every shell's onboard AI | "Runner Essentials": vault space, inventory and cooldown upgrades. Liaison contracts unlock the other five factions | **ONI** (Onboard Navigational Intelligence) | Donnla Hughes | A large solid disc with its lower-right quadrant removed. In the notch sits a smaller teardrop/quarter-round lobe. Reads as a stylized "C" containing an "a"/droplet | Green-to-cyan digital: a woman made of glowing data strands, with a pixel-mosaic mask over the eyes |
| **NuCaloric** ("NuCal", NuCaloric Agricultural) | Consumer and food megacorp that rose through famine philanthropy in the 2360s, founded by Gus Moraine. Supplied the Marathon's civilian goods | "Health + Safety": shields, patch kits, regen | **GAIUS** | Darin De Paul | Lowercase "nu" in a monoline geometric stroke. The arches are squared, and 45° stepped joints link the letters. Reads as a circuit trace | Hot pink / magenta / red: glossy candy-colored vertical tiles |
| **Traxus** (Traxus OffWorld Industries) | Industrial, tech and space-mining megacorp, "second only to the UESC". Claims reacquisition rights to Marathon tech | "Weapons + Mods" | **VULCAN** | Morla Gorrondona (IMDb/PCGamesN) | A heavy horizontal bar over a "T"-like form. Its central stem falls to a lower bar, and the arms angle down like a roof/chevron (a 木-like glyph) | **Orange** glossy synthetic face on black, with a pixel "TRAXUS" brand mark printed on the face |
| **MIDA** | Anarchist revolutionaries against UESC and corporate control of Mars. Their grievances predate the Marathon's launch | "Fast + Explosive": grenades, sabotage, malware. Its contracts include blowing up a UESC dropship | **_GANTRY** (styled with a leading underscore) | Lee Shorten | Four thick diagonal bars forming an "X". The upper "V" is closed by a concave smile-like arc, leaving a cup notch at top center | **Cobalt blue + orange + white** graffiti, with "DISRUPT" written on the head. Gantry's face is drawn over with white marker strokes and pale green eyes |
| **Arachne** | A registered "784s(g)" spiritual group, i.e. a death cult. It sees sleep, cryo and death as journeys to salvation, and treats death as "the gift of silence". It practices ritual combat and nearly deifies runners. Its wealth's source is unknown | PvP and kill contracts | **CHARTER** | Dave Fennoy | A top horizontal bar with three hanging "legs" that drop and curl at the tips like hooks/drips. Reads as a spider, or a banner with tassels | **Blood red / black / white**: a tall red mitre/headdress, red glowing eyes, Latin script ("MORS VINCIT OMNIA", "INFINITUM"), topographic engraving patterns |
| **Sekiguchi Genetics** ("SekGen", part of Sekiguchi Group) | Biocybernetic shell maker: "second body" experiences, WeaveWorm and Neural Sync tech | Biological upgrades: cooldowns, regen, cores | **NONA** | Tracy Wiles | A pixel/checker composition. Stepped squares cascade diagonally into a down-pointing arrowhead shape and a lightning-like zig. Reads as abstract "SG" pixel art | **Pearl white / porcelain**: an insect-like white form with a red eye and green-tipped claws |

Sources for the table:
- Lore and overview text [COMMUNITY, in-game Faction screen text]: https://marathonthegame.fandom.com/wiki/CyberAcme · https://marathonthegame.fandom.com/wiki/NuCaloric · https://marathonthegame.fandom.com/wiki/Traxus · https://marathonthegame.fandom.com/wiki/MIDA · https://marathonthegame.fandom.com/wiki/Arachne · https://marathonthegame.fandom.com/wiki/Sekiguchi
- Gantry as "the faction agent for MIDA" [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1821922921821531
- MIDA blowing up a UESC dropship [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1818752592133683
- Voice actors [REPORTED] https://www.pcgamesn.com/marathon/voice-actors-cast (the official cast list does not assign roles: https://store.steampowered.com/news/app/3065800/view/1821922921821531)
- Logo and agent descriptions are [OBSERVATION] of `assets/official/factions/ref-wiki-logo-*.png` and `ref-wiki-agent-*.png`.

### 3.2 Faction profiles

**CyberAcme / ONI.**
- **Lore** [COMMUNITY, in-game text]: ONI is "equipped with every Runner shell". It uses CyberAcme's "diffuse communal intelligence" architecture, so there is "no service disruption or loss of data between shell deaths". Tagline: "With ONI, no Runner ever works alone."
- **Goal:** CyberAcme wants to learn the fate of the **New Cascadia colony**.
- **Tone** [OFFICIAL]: ONI is the system voice of the whole game. In the Nightfall Refresh, ONI tells players "fiscal season is over and your credits and equipment have been used as payment for your outstanding balance… you have been reset" (https://store.steampowered.com/news/app/3065800/view/1845383656397024). That is deadpan corporate debt-collection humor.
- **Programs** [OFFICIAL]: the C.A.R.R.I. program ("CyberAcme Runner Reinforcement Initiative", a "new protocol from ONI") pays out in **CyberAcme Commendations** (https://store.steampowered.com/news/app/3065800/view/1829528821317890). Symbiosis adds a "CyAc-sponsored social space… under ONI's watchful eye" (https://store.steampowered.com/news/app/3065800/view/1844751498222206). Expedition is framed as a CyberAcme-brokered "Runner non-aggression pact" (https://store.steampowered.com/news/app/3065800/view/1849192144182991).
- **Contract naming** [COMMUNITY]: contracts are named like memos ("CyAc Guidance: …").
- **ONI's appearance:** a press guide calls the avatar "a large, slightly off-putting head" [REPORTED] https://www.gamereactor.eu/marathon-a-deep-dive-into-factions-and-their-contracts-1691333/

**NuCaloric / Gaius.**
- **Lore** [COMMUNITY]: "This mix of social utility and ruthless optimization" made NuCaloric the dominant consumer-goods provider in Sol, "from hab units to cosmetics". As an original Marathon sponsor, it is a "legal stakeholder". It prefers data-gathering to confrontation.
- **Read:** press reads Gaius's motives as "slightly askew" and suggests the company knows more about the colony's fall [REPORTED] (Gamereactor, above).
- **Pass:** the Nightfall Refresh added a "NuCal inspired" Reward Pass of skins [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1845383656397024
- **Aesthetic:** pink, glossy, food-packaging cheer masking something off [OBSERVATION].

**Traxus / Vulcan.**
- **Lore** [COMMUNITY]: "the most powerful private corporation in human history". It "played a key role in the MARATHON ship's development". It has not publicized its use of runners "in direct opposition of UESC forces".
- **Typography:** the wiki's Traxus text uses ALL-CAPS proper nouns, which suggests the in-game Traxus copy is written in caps-heavy corporate style. This is unverified.
- **Tone:** patch notes contain "Traxus operates beyond scale" and the contract "Return on Investment" [OFFICIAL] (Steam Update 1.1.x notes). The tone is cold, finance-driven and imperial.
- **Original-trilogy link:** "Traxus-class AIs" [COMMUNITY] https://marathonmeta.gg/guides/understanding-factions

**MIDA / _Gantry.**
- **Lore** [COMMUNITY]: "reigniting old fires to burn away a stagnant, corrupt world".
- **Voice:** Gantry's transmissions are fragmented: short declaratives, rhetorical questions, "MIDA is… not your friend." [COMMUNITY, in-game VO transcribed at https://marathonthegame.fandom.com/wiki/MIDA]. Press describes "fragmented and broken submissions" made to evade the UESC [REPORTED] (Gamereactor).
- **Absorbed by Traxus:** one guide says MIDA was "formally absorbed by Traxus" and that younger members reject this [COMMUNITY] https://marathonmeta.gg/guides/understanding-factions. This is unverified, so flag it.
- **Narrated trailer** [OFFICIAL]: Gantry narrated the January 2026 gameplay trailer. MIDA's character render is the main "Character" image on marathonthegame.com.
- **Original-trilogy link:** MIDA is a returning name from the 1990s trilogy (the Martian Independence movement) [REPORTED] https://www.pcgamesn.com/marathon/factions

**Arachne / Charter.**
- **Lore** [COMMUNITY]: the "registered 784s(g) spiritual group" described in the table. "As all deaths are considered progress towards salvation… RUNNERS are almost deified by ARACHNE." "Remark: The source of ARACHNE's considerable wealth is unknown."
- **Charter's appearance:** "a god-like figure whose multiple arms" hold weapons and a UESC soldier's heart [REPORTED] (Gamereactor). Observed: a red headdress plus Latin inscriptions.
- **Cosmetics:** "Disciples of Arachne" shell styles, earnable through the Codex, arrived mid-Season 1 [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1829528821317890
- **Codex:** there is a collectible category called "Arachne Death Hymns" [COMMUNITY] (wiki page list).

**Sekiguchi Genetics / Nona.**
- **Lore** [COMMUNITY, in-game ad copy]: "'second body' experiences designed for naturalistic neural housing and instinctual comfort-of movement, of thought, of emotion". Its "WeaveWorm" and "Neural Sync" tech is trademarked. Shells come with "encrypted neural locks to ensure your life in your new shell remains yours."
- **Nona's appearance:** "a white, winged insect-like figure with red eyes" [COMMUNITY] https://marathonmeta.gg/guides/understanding-factions. A press guide calls Sekiguchi the "most malevolent faction" [REPORTED] (Gamereactor).
- **WEAVEworms:** these are the creatures that grow shells. They show up in the Collector's Edition and the Cradle, and there are "Dexterity WEAVEworm" and "Endurance WEAVEworm" items [OFFICIAL/COMMUNITY]. A Bungie post jokes about something sending you "running back to Nona" [OFFICIAL] (Steam "Launch, Learnings, and What's Next", gid 1832700592790224).

**Faction typography.** In-game agent banners use a **heavy grotesque sans in all caps, set vertically in a black tab** (e.g. "CYBERACME", "NUCALORIC") [OBSERVATION, agent panels]. I found no official per-faction typeface names. Faction tabs use abbreviations such as "CyAc tab" [OFFICIAL].

---

## 4. UESC and enemies

**UESC (Unified Earth Space Council).**
- **Who they are** [OFFICIAL]: the antagonist security force, called "hostile UESC security forces" on the Steam/store blurb (https://store.steampowered.com/news/app/3065800/view/1827626365763761). The Marathon left Mars in 2472, arrived 300 years later, and then went silent, with 30,000 colonists lost (https://store.steampowered.com/news/app/3065800/view/1827626365755485).
- **Unit types** [COMMUNITY] https://marathonthegame.fandom.com/wiki/PvE:
  - Recruit, Assault Trooper, Grenadier, Scout and Ghost (cloaks).
  - CMDR minibosses.
  - **Wardens** (bosses): Frost, Scorch, Tox, Tranquility, UESC and Wraith.
  - Turrets, Surveillance/Cargo/Rocket Drones, dropships, Scan Mines and spawn devices.
- **Tier colors** (wiki convention, likely in-game nameplate colors): Recruit grey, Elite dark blue, Miniboss lilac, Boss red [COMMUNITY].
- **Visual design** [OBSERVATION, ref-wiki-enemy-uesc-assault-trooper.png and ref-wiki-enemy-uesc-assault-cmdr.png]:
  - **Build:** chunky, toy-like **block-built robots/armored troopers**.
  - **Trooper:** **royal/cobalt blue** gloss panels. A big white "UE/SC" stacked wordmark and the small text "Unified Earth Space Council". Unit codes N1/N3/N4, "AA2", "ff", "load", "ABD", "AC 0/4". A helmet with a vertical "O-C-S" ladder visor. Translucent blue hands.
  - **Commander:** **lavender/periwinkle** with black blocks, a "UESC" wordmark, the number "6", "118" and "5M". **Yellow-black chevron hazard** back-fins and a big kanji-like pictogram on the chest shield.
  - **Overall read:** consumer-product graphic design applied to riot police.
- **Environment** [OBSERVATION, ref-site-uesc-landscape.png, official site image]: a deep-blue UESC-branded hull/structure with a white "UESC" wordmark, yellow industrial towers, and a violet planet/moon hanging in the sky with a satellite.

**Aliens and "anomaly".**
- **Pfhor** [OFFICIAL]: "It's not a Marathon game unless you're shooting the Pfhor... even if they've undergone a transformation of their own since the fandom saw them last." This is promised as future "new alien combatants" for the March 2027 update (https://store.steampowered.com/news/app/3065800/view/1844751498222206). **No Pfhor design has been shown publicly as of this date.**
- **S'pht Compiler** [OFFICIAL]: the Cryo Archive boss is "the Compiler"; codex challenges include "Requiem for a Compiler/Cyborg" (patch notes, Vault Breaker post https://store.steampowered.com/news/app/3065800/view/1838407329266906). The wiki calls it the "S'pht Compiler", type "Cyborg" [COMMUNITY].
  - Visual [OBSERVATION, ref-wiki-enemy-spht-compiler.png]: a **glossy black-chrome, blobby, organic-mechanical torso**. It is etched with thin white contour lines and **white concentric "target" discs**, with a **glowing green pod/sac** at its base. The source image has a red tint.
- **Durandal:** the rogue AI aiding the S'pht [REPORTED] https://en.wikipedia.org/wiki/Marathon_(2026_video_game)
- **Anomalous fauna/flora** [COMMUNITY]: on Night Marsh, Anomalous Reverb, Anomalous Husk and Anomalous Cargo Drone. Also Skrac bird flocks, Tick Nests and toxic plants. "Anomaly" is also an official map event [OFFICIAL] (Update 1.0.9 notes).
- **Tick Queen** [OFFICIAL]: "our largest combatant yet". It is a pinnacle encounter on fungal Perimeter in Symbiosis (https://store.steampowered.com/news/app/3065800/view/1844751498222206) and is not shown yet.
- **NULL//TRANSMIT.ERR:** an unknown AI signal in the Cryo Archive ARG [OFFICIAL] (Cryo post).

---

## 5. Character design philosophy

- **Readable silhouettes** [OFFICIAL]: "With distinct silhouettes, shells allow you to evaluate player threats and strategize your next steps on the fly." https://store.steampowered.com/news/app/3065800/view/1821922921813467
- **Synthetic bodies** [OFFICIAL]: "moddable biosynthetic bodies… dying isn't a permanent affliction". The ex-art director says that making the runner a shell "largely removed death from the fiction", which allowed a more cynical take on combat [REPORTED] https://www.readergrev.com/p/exit-interview-joseph-cross-marathon
- **From fleet to hero** [REPORTED, same interview and https://kotaku.com/marathon-bungie-development-runner-art-2000661234]: the early concept was modular, interchangeable cyborgs, "a kit of parts". Mid-development they became named characters, "a pretty profound evolution" that "changed the visual psychology". Cross likens it to going from one ship in a fleet to designing the Millennium Falcon.
- **Product and industrial design** [REPORTED, ReaderGrev via Kotaku; the IKEA/Nike points are Kotaku's framing, not verified direct quotes, see 02 §2]:
  - Cross treated helmets, weapons and loot boxes as product design.
  - **IKEA** modular furniture was in the style guide.
  - **Sneaker culture/Nike** influenced the work, especially Vandal/Glitch's footwear.
  - Materials are deliberately minimal: **no screws or bolts, little rust, very little metal**.
- **Playful color** [REPORTED, ReaderGrev]: Cross said color moved toward a "more playful space". He accepted the risk of comparisons to LEGO or Roblox.
- **Stylization** [REPORTED, VICE]: the team first aimed for "high fidelity realism", then moved to a more stylized, simplified look, which Cross called the biggest art-direction change.
- **Corporate branding** [REPORTED, ReaderGrev]: runners are contractors for competing corporations. Runners want sponsorship visibility, but the work is illegal, which shaped the labels and branding on their gear. Cross cited *The Running Man* and *The Most Dangerous Game*.
- **Antireal credit** [REPORTED]: artist Fern "Antireal" Hook's 2017 work was used without permission. Bungie settled, and she is credited as "visual design consultant" https://en.wikipedia.org/wiki/Marathon_(2026_video_game)
- **Cinematic short** [OFFICIAL]: the reveal short was directed by Alberto Mielgo https://store.steampowered.com/news/app/3065800/view/1796631172320822
- **Self-expression** [OFFICIAL]: "Over time, you'll build an arsenal of shells that reflects your individual aesthetic and playstyle." (Future of Marathon)
- **Observed common grammar across shells** [OBSERVATION]:
  1. Exposed human-like synthetic faces, or full helmets, with glowing pixel/square eye lights.
  2. Large flat-color appliance panels.
  3. Stenciled micro-typography, serials and pictograms.
  4. A single high-chroma accent per shell.
  5. Toy-like chunky modules for ability hardware (missile pods, comm blocks, drone cubes).

---

## 6. Implications for the per-shell themed pages

Global rules:
- Make every page a **UESC threat-eval dossier** on the runner. Bungie's own bio format supports this: excerpt text, then `rnnr.<abbr>.fileID…` (in-game text).
- Open with a **consciousness-transfer boot line**, like the cinematic copy ("Initiating consciousness transfer… ///// ARCHETYPE: … ///// complete"). Use `//` and `/////` dividers.
- Use the scan-overlay bio-art treatment: a registration `+` grid, glitch bands, pixel-mosaic blocks, film grain, and a small reticle labeled "01 Set / ID-P / SN-C / MOD".
- Use a stat-sheet module modeled on the loadout screen (stat names above).
- Do **not** invent personalities or backstories. None are official.

| Shell | Theme draws on |
|---|---|
| Destroyer | White appliance panels, **red visor band**, cobalt wash. Missile-pod blocks as UI modules, barricade as a hard shield frame. Copy: "COMBAT SPECIALIST", "bring the fight". Weighty, slow, heavy-grid layout. |
| Assassin | Ultramarine/indigo wash with pink bars. Hooded silhouette with a single red eye pinpoint. **Smoke** as a masking transition, sections that de-cloak on scroll. "SHADOW AGENT", "Neural sync initiated". Note the two series (Void/Silhouette). |
| Recon | **Orange-red** wash vs. a lime blocky-helmet variant. Sonar **pulse rings**, red **holographic footprint trails** as cursor/scroll motif, ping markers. Tagline "YOU CAN RUN, BUT YOU CAN'T HIDE". |
| Vandal | Fashion/sneaker energy: white hair fringe, **magenta square eyes**, orange chevrons, violet "X" over a blue lip, hot-pink/cobalt cuffs. Speed lines, knockback "cannon" burst, jump arcs. "COMBAT ANARCHIST", "CYBERNETICS TUNED, READY TO RUN". Reference "Glitch" heritage only as a dev note. |
| Thief | Hero shell (Collector's statue). Teal/black suit, cream rig, white hood wrap. **Three-cube drone with cobalt hand decals**. X-ray loot highlighting in rarity colors. Grapple-line motion. "COVERT ACQUISITIONS". |
| Triage | **Acid-lime** wash, white split mask, red medical cross module, yellow coiled tube, black wave stripes. Defibrillator pulse motion. Tagline "SURVIVAL IS VIOLENCE" (play against healer cliché). Copy flavor: "Shareware.exe". |
| Rook | Low-budget, second-hand "frame": egg head, cross visor, **collaged stencils/marker graffiti** ("FEED FEED", "CERT"), cobalt/violet glitch. "ROOK ONLINE // ARCHETYPE: SCAVENGER". Lowest-fi, most collage-y page; nothing to lose. |
| Sentinel | **Crimson/violet**, red camo-blotch visor "0/2", pink chip-glyph column. Zone-control rings, laser intercept lines, mine-grid layout. "DEFENSIVE STRATEGIST", "ZONE CONTROL TECH PREPPED, PRIMED, AND READY". Season 2 / Night Marsh context. |
| Bishop | Lacquer red + white **"99" egg head**, translucent kabuto fins, tiger-stripe graphics, motion blur. Serif "+BISHOP+" wordmark, vertical HUD strings ("STATUS: UNKNOWABLE", "SHELL PROVISIONING: ACTIVE… [67%]"). "HUNTER KILLER", "STRIKE ONCE, STRIKE FAST". Mark the kit as "[DATA PENDING 2026-12-08]". |

Faction theming for contract and lore pages:

| Faction | Theme |
|---|---|
| CyberAcme | Green/cyan data strands, ONI's polite system voice, invoice/"fiscal season" humor |
| NuCaloric | Glossy pink packaging cheer |
| Traxus | Orange-on-black, ALL-CAPS corporate imperium |
| MIDA | Cobalt/orange marker graffiti, "DISRUPT", fragmented transmissions |
| Arachne | Red/black/white liturgy, Latin inscriptions, topographic engraving |
| Sekiguchi | Porcelain white, insect/WEAVEworm biology, luxury med-tech ad copy |
| UESC | Cobalt + white "UE/SC" stacked wordmark, lavender/hazard-chevron commanders |

---

## 7. Open questions / uncertainties

1. **Bishop's kit, manufacturer, voice and series name** are unknown until Symbiosis (2026-12-08). Dev Insights Part 2 is scheduled for 2026-12-01 [OFFICIAL] https://store.steampowered.com/news/app/3065800/view/1849192144182991
2. The **ability text and "UESC threat eval" bios** come from the fandom wiki's transcriptions. They need checking against the game client or Bungie's site. Wording may lag behind patches; for example, Recon's Echo Pulse was reworked on 2026-10-06.
3. The **series names** (Locus, Void, Silhouette, Blackbird, Glitch, Icon, Aux, Rampart) and the voice genders are community data. When Silhouette was added is unknown.
4. **Shell identification** in the gameplay stills is partly my inference: the lime-helmet image is labeled Recon, and the shells in "Death Dealers" are unnamed.
5. **Handler VA mapping** is reported by press and IMDb. Bungie did not assign roles.
6. **MIDA's absorption by Traxus** comes from a single community source.
7. **Official logo vector files** were not found. The logos here are the wiki's 128 px raster icons, which look like in-game UI extractions. Higher-resolution versions may exist in the press kit or the Bungie Store.
8. **Pfhor redesign, Tick Queen and March 2027 aliens** have not been revealed.
9. **Default-vs-cosmetic look:** the bio-art may show default styles, but this is not confirmed. Named styles found are MIDNIGHT DECAY, Spectral Mist, Acid Abyss, Weaverunner, Disciples of Arachne, Cryo Archive styles, ranked styles and NuCal-inspired skins. I have no images of them yet.
10. **Agent avatar descriptions** are based only on the 317×1012 wiki panel crops.

---

## 8. Downloaded reference images (all prefixed `ref-`)

**`assets/official/runners/`**

| File | Source |
|---|---|
| `ref-devinsights-recon-lime-helmet-gameplay.png` | https://clan.akamai.steamstatic.com/images/45276530/455ee246b22ab77bfce9d62970941b03f8676c4f.png (Bungie Dev Insights post) |
| `ref-devinsights-vandal-loadout-ui.png` | …/430281060affeb48b6beea479d4d3f7d846b51d9.png |
| `ref-devinsights-thief-pickpocket-drone.png` | …/c0dca8754bcfbc6d9788b3d3cbd40848fd17e146.png |
| `ref-devinsights-cryo-corridor-downed-runner.png` | …/b9b71c42e6020c457cacf6822d9517bece7fae00.png |
| `ref-site-death-dealers.jpg` (5760×3240) | https://images.contentstack.io/v3/assets/blt15f7b5c0d43ed112/blt2e4284984df61e07/69806b6b69244c6e668dce47/Marathon.bungie.death.dealers1.jpg (marathonthegame.com) |
| `ref-wiki-bioart-{destroyer,assassin,recon,vandal,thief,triage,sentinel,rook}.png` (~1410×945) | `https://static.wikia.nocookie.net/marathonthegame/images/<hash>/<Shell>_Biography_Art.png` (official in-game art, rehosted by fandom) |
| `ref-wiki-bishop-splash.jpg` (2000×1125) | https://static.wikia.nocookie.net/marathonthegame/images/f/f3/Bishop_Splash_Art.jpg |
| `ref-wiki-bishop-portrait.png` | https://static.wikia.nocookie.net/marathonthegame/images/2/28/Bishop_Portrait.png |
| `ref-wiki-enemy-spht-compiler.png` | https://static.wikia.nocookie.net/marathonthegame/images/e/ea/S%27pht_Compiler.png |
| `ref-wiki-enemy-uesc-assault-trooper.png` | https://static.wikia.nocookie.net/marathonthegame/images/e/e5/Assault_Trooper.png |
| `ref-wiki-enemy-uesc-assault-cmdr.png` | https://static.wikia.nocookie.net/marathonthegame/images/8/83/Assault_CMDR_Miniboss.png |

**`assets/official/factions/`**

| File | Source |
|---|---|
| `ref-site-character-gantry-mida.png` (2864×1424) | https://images.contentstack.io/v3/assets/blt15f7b5c0d43ed112/blt0656353348a074b8/69806a3998d6ebf4e5ca3676/marathon.bungie.character.png |
| `ref-site-uesc-landscape.png` (6666×3273) | https://images.contentstack.io/v3/assets/blt15f7b5c0d43ed112/blt021b3b473bfef4ff/69806a57a740fb3aec7fa2fc/marathon.bungie.uesc.landscape.png |
| `ref-wiki-logo-{cyberacme,nucaloric,traxus,mida,arachne,sekiguchi}.png` (128×128, white on black) | `https://static.wikia.nocookie.net/marathonthegame/images/<hash>/<Faction>_Icon.png` |
| `ref-wiki-agent-{…}.png` (317×1012) | `https://static.wikia.nocookie.net/marathonthegame/images/<hash>/<Faction>_AI.png` |

These are copyrighted Bungie materials. Use them as internal reference only, and check fan-content policy before publishing any of them.
