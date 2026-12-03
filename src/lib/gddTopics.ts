/*
 * Starting content for the GDD Merge board (Design → GDD merge).
 * Each topic says what the three GDD versions say about it and offers options to vote on.
 * The "merge" option is a suggestion written by Claude from all three versions; the team votes on it like any other.
 *
 * Sources:
 *  v1 = GDD_01 (Game Design Document, Jan 2023 – May 2024)
 *  v2 = Earthlings GDD – New Edition (companion-training RPG)
 *  v3 = Introductory Quest Line (Levels 1-10) draft v5, incl. the eight factions
 */

export interface GddExcerpt {
  text: string;
  ref: string;
}
export interface GddOption {
  key: string;
  label: string;
  text: string;
}
export interface GddTopicSeed {
  chapter: string;
  title: string;
  kind: 'agree' | 'conflict' | 'single' | 'gap';
  summary: string;
  excerpts: Partial<Record<'v1' | 'v2' | 'v3', GddExcerpt>>;
  options: GddOption[];
}

export const GDD_SOURCES = [
  { key: 'v1', name: 'v1 · GDD_01', note: 'Jan 2023 – May 2024, web3 metaverse GDD', url: 'https://docs.google.com/document/d/13G79qQ48xt0bZXKMYJTyjSNWon1CTeCfSIPBfnUNDe0/edit' },
  { key: 'v2', name: 'v2 · New Edition', note: 'Companion-training RPG GDD', url: 'https://docs.google.com/document/d/1JhDxDWBBDURFR3ggr2vAq_o6_loPfNUfRVwp_SJVNIQ/edit' },
  { key: 'v3', name: 'v3 · Intro Questline v5', note: 'Levels 1-10, factions, NPCs', url: 'https://docs.google.com/document/d/1RmbAeT-9sHz9NV-bKOhCivgXQYaIfxgo9_O0KN1qjlk/edit' },
] as const;

const DROP: GddOption = { key: 'drop', label: 'Leave it out', text: '' };

export const GDD_TOPICS: GddTopicSeed[] = [
  // ───────────────────────── 1. Vision ─────────────────────────
  {
    chapter: '1. Vision & pillars',
    title: 'What kind of game Earthlings is',
    kind: 'conflict',
    summary: 'v1 pitches a web3 gaming metaverse with land ownership at its heart, v2 a compact companion-training RPG, v3 an open-world MMO with a hub city and factions.',
    excerpts: {
      v1: { ref: '1.0 Introduction, 3.0 Gameplay', text: 'A web3 gaming metaverse on Hedera that brings quality gameplay to web3. One big open map; core gameplay is exploring and turn-based battle, with land ownership and the economy around it.' },
      v2: { ref: 'Core Gameplay Summary', text: 'A companion-training RPG in a post-apocalyptic Earth: collect and train companions, strategic combat, farm and craft food, UI-driven base building, a light story campaign.' },
      v3: { ref: 'Intro Questline', text: 'Open-world onboarding in New Paris: exploration, gathering, crafting, mining, fishing, companions, housing, parties, a mystery, then faction membership and the main story.' },
    },
    options: [
      { key: 'v1', label: 'v1: web3 metaverse first', text: 'Earthlings.land is a web3 gaming metaverse on Hedera. Exploring and turn-based battle are the core; land ownership and the token economy are built around them.' },
      { key: 'v2', label: 'v2: companion-training RPG', text: 'Earthlings is a companion-training RPG: collect and train companions, fight in strategic battles, farm and cook food for them, and follow a light story campaign.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Earthlings is a family-friendly, stylized steampunk open-world MMO-RPG set on a reclaimed Earth 400 years after the Big War.\n\nPillars:\n1. Explore a hostile, beautiful world (Europe first, New Paris as the hub).\n2. Tame, raise and fight alongside companion animals.\n3. Turn-based battles where the player and their companion fight together.\n4. Gather, craft, cook and farm.\n5. Grow with a faction and follow the main story.\n\nWeb3 (Hedera, STEAM, NFTs, land) supports ownership and trading but is never required to play or progress.',
      },
    ],
  },
  {
    chapter: '1. Vision & pillars',
    title: 'Family-friendly rules',
    kind: 'single',
    summary: 'Only v1 spells the rules out. v3 uses a baton and slingshot and asks the player to "eliminate" the canal beast, which needs a non-lethal framing.',
    excerpts: {
      v1: { ref: '1.3, 1.4, 10.2 Apparatus', text: 'Family friendly: no shooting, spiritual influences, zombies or bad language. Weapons are "apparatus" (anti-gravity gun, rebuilt fire extinguisher, broom, rake), not meant to kill.' },
      v3: { ref: 'Tutorial rewards, The Final Hunt', text: 'Starting gear is a Basic Baton (melee) and a Basic Slingshot (ranged). Seraphine asks the player to "put an end to the threat"; the alligator "must be defeated".' },
    },
    options: [
      { key: 'v1', label: 'Keep v1 rules as written', text: 'Earthlings is family friendly: no shooting, no spiritual influences, no zombies, no bad language. Weapons are apparatus, not meant to kill.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Earthlings is family friendly: no gore, no killing on screen, no zombies, no religion, no bad language. Weapons are improvised "apparatus" (baton, slingshot, broom, freeze gun) that stun, knock out or drive enemies off. Defeated animals flee or faint; bosses are defeated, captured or driven away, never shown dying.',
      },
      DROP,
    ],
  },
  {
    chapter: '1. Vision & pillars',
    title: 'Player types we design for',
    kind: 'single',
    summary: 'Only v1 defines audiences (gamer, passive-income owner, strategic player). v2 and v3 assume a regular player.',
    excerpts: {
      v1: { ref: '4.1 – 4.3', text: 'Three player types: the Gamer (free roaming / dugout), the Passive income player (land owners who set up alliances and earn from others), and the Strategic player (works farms, breeds animals, climbs to owning a town or village).' },
    },
    options: [
      { key: 'v1', label: 'Keep all three player types', text: 'We design for three player types: the Gamer, the Passive-income owner and the Strategic player (see v1 chapter 4).' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'The core game is built for the Gamer: everything fun must work without owning land or NFTs. Land owners (passive income) and strategic players (farming, trading, breeding) get extra layers on top, never a gate in front of the story.',
      },
      DROP,
    ],
  },

  // ───────────────────────── 2. World & lore ─────────────────────────
  {
    chapter: '2. World & lore',
    title: 'How the old world ended',
    kind: 'conflict',
    summary: 'v1 has a war at the end of the 21st century with no Moon. v2 and v3 have the Moon shattered. The comic "Dawning" (2090–91, AI fires the first nuke, moon bases attacked) fits v2/v3.',
    excerpts: {
      v1: { ref: '1.2 Narrative', text: 'Corrupt governments ruined the earth and brought it to destruction in the biggest war ever, at the end of the 21st century. People rebuilt with steampunk 50s–70s technology and upgraded animals with it.' },
      v2: { ref: 'Story Synopsis', text: "After Earth's final wars shattered the moon, fragments rained down, twisting the planet's geography and awakening a feral, fast-evolving wilderness. Four centuries later…" },
      v3: { ref: 'The world after the Big War', text: 'Four hundred years since the collapse. Nature reclaimed cities, deserts expanded, coastlines changed. The destruction of the Moon added strange energy, magnetic disturbances and changes in gravity.' },
    },
    options: [
      { key: 'v1', label: 'v1: war only, no Moon', text: 'A great war at the end of the 21st century destroyed the old world. Survivors rebuilt with steampunk technology and tech-enhanced animals.' },
      { key: 'v3', label: 'v3: the Big War + shattered Moon', text: 'Four hundred years ago the Big War collapsed human civilization and the Moon was destroyed. Nature reclaimed the land and the Moon fragments changed parts of the world.' },
      {
        key: 'merge',
        label: 'Suggested merge (matches the comic)',
        text: 'In 2090–91 tensions between the Western Alliance and the Eastern Allied Nations, stoked by Wishful Industries, became the Big War. AI fired the first nuke; the moon bases were attacked and the Moon shattered. Civilization ended within weeks (the Great Devastation).\n\nFour hundred years later humanity has rebuilt with steam, solar and salvaged tech. Nature took the cities back and grew hostile, Moon fragments created anomalies and floating islands, and people no longer think in nations: they are Earthlings.',
      },
    ],
  },
  {
    chapter: '2. World & lore',
    title: 'What the Moon fragments do',
    kind: 'conflict',
    summary: 'v2: moonstones corrupt wildlife (the enemies you fight). v3: fragments cause magnetic and gravity anomalies that Sky learns to harness; the canal alligator is explicitly unrelated. v1: floating islands, no cause given.',
    excerpts: {
      v1: { ref: '5.1 Floating islands', text: 'Floating islands, reached by airship or portals, on their own server.' },
      v2: { ref: 'Gameplay', text: "Fighting 'corrupted' (affected by moonstones) wildlife. Endgame zones include shattered moon caverns; exotic Moon Goats." },
      v3: { ref: 'Aether Cartographers, Sky', text: 'Moon fragments created unusual magnetic and gravitational phenomena and strange energy. Sky harnesses moon-shard energy with special equipment ("Moonstone"). Hoverboards exist thanks to the shattered moon.' },
    },
    options: [
      { key: 'v2', label: 'v2: moonstones corrupt wildlife', text: 'Moonstones corrupt the wildlife around them; corrupted animals are the main enemies.' },
      { key: 'v3', label: 'v3: anomalies and energy only', text: 'Moon fragments cause magnetic and gravity anomalies and give off a strange energy that can be harnessed (hoverboards, Sky\'s equipment). They do not corrupt animals.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Moon fragments ("moonstones") give off a strange energy. Where they lie they bend gravity and magnetism: floating islands, anomaly zones, and the tech behind hoverboards and Sky\'s gear.\n\nAnimals that live close to large fragments become "moon-touched": tougher variants with extra abilities. They are an elite enemy type and a later-game zone theme (shattered moon caverns), not every enemy. Most wildlife is simply hostile, adapted nature. The Aether Cartographers study it all.',
      },
    ],
  },
  {
    chapter: '2. World & lore',
    title: 'Main villain and main story',
    kind: 'gap',
    summary: 'Only v2 has a villain (Fester and Bloom Rot). v3 hands over to a "main story" that is not written yet. v1 has no main antagonist.',
    excerpts: {
      v2: { ref: 'Story Synopsis, Story & Campaign', text: 'Fester, a brilliant salvager, loses his son to a mysterious plant that entombs him in a living sleep, and creates Bloom Rot, a weapon that could end the world anew. Campaign ~5–10 h: meeting Fester, the origin of Bloom Rot, endgame zones (toxic swamps, shattered moon caverns). Unlocks rare companions, Moon Goats, unique materials.' },
      v3: { ref: 'Quest Rewards, Flags', text: 'intro_questline_complete: all intro quests done and a faction chosen → unlocks the main story. The main story itself is not described.' },
    },
    options: [
      { key: 'v2', label: 'Use v2: Fester & Bloom Rot', text: 'The main story is the hunt for Fester and Bloom Rot (see v2), starting after the intro questline.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'The main story starts after the intro and faction choice. The NGA (Business Tower) gives the player the first leads.\n\nAntagonist: Fester, a brilliant salvager of old tech, whose son was entombed in a living sleep by a mysterious plant. He builds Bloom Rot, a weapon that could end the world again.\n\nEach faction offers its own angle on the same story (the Verdant Circle on the plant, the Aether Cartographers on the moon caverns, and so on). Milestones: meet Fester, uncover the origin of Bloom Rot, open the endgame zones (toxic swamps, shattered moon caverns).',
      },
      { key: 'later', label: 'Decide later (write a new story)', text: 'Main story still to be written.' },
    ],
  },
  {
    chapter: '2. World & lore',
    title: 'Society: Earthlings, regions and the NGA',
    kind: 'agree',
    summary: 'v1 and v3 agree and add to each other: no nationalities, people are Earthlings living in provinces; v3 adds the eight factions and the NGA.',
    excerpts: {
      v1: { ref: '1.2, 1.3', text: 'No nationalities. People live in the Province of Europe with capital New Paris. The world is divided into 11 new continents/regions.' },
      v3: { ref: 'The big rebuild, the NGA', text: 'Humanity did not rebuild as one civilization; communities grew into eight factions. They meet in the Business Tower penthouse in New Paris as the New Global Alliance (NGA), which tracks events, studies old technology and confiscates dangerous items so the past is not repeated.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept (v1 + v3 combined)',
        text: 'People no longer think in nations: everyone is an Earthling living in one of 11 provinces (Europe first, capital New Paris). Eight factions grew out of the communities that survived. Together they form the New Global Alliance (NGA), headquartered in the Business Tower in New Paris, which keeps watch over dangerous old technology and makes sure the mistakes of the past are not repeated.',
      },
      { key: 'v1', label: 'v1 only (no NGA)', text: 'No nationalities; people are Earthlings living in 11 provinces, Europe first with capital New Paris.' },
    ],
  },

  // ───────────────────────── 3. World structure ─────────────────────────
  {
    chapter: '3. World structure',
    title: 'The map, regions and servers',
    kind: 'single',
    summary: 'Only v1 describes the world structure. v3 adds New Paris locations (Grand Station, canals, Deepgate, Harbor, Business Tower, districts).',
    excerpts: {
      v1: { ref: '1.3, 5.0 – 5.6', text: '11 regions, Europe first (well over 450 km²). Open world. Floating islands, cities (5×5 km behind a 2×2 km footprint), the underground and each continent are separate servers with fade transitions. Minimap shows only explored areas. Allocation map on the website shows owned land and train tracks.' },
      v3: { ref: 'Part 2 locations', text: 'New Paris: Grand Station, Copper Kettle, Orchard Promenade Market, Marloe Iron Works, Post Office, Museum, Wagner canal, Gilded Carp, Thistle & Thorn, Deepgate Mine, Blackhand Foundry, Menagerie, Whiskers & Gears, Harbor, Residential quarter, Business Tower, sewers.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'One open world split into 11 provinces; Europe opens first with its 7 regions (Mediterranean, Continental/Atlantic, Alpine, Pannonian, Anatolian, Boreal, Arctic). New Paris (Continental) is the hub city.\n\nLarge spaces are separate levels with a seamless transition: the city interior, floating islands, the underground (sewers, mines) and other continents.\n\nThe minimap shows only explored areas. The allocation map on earthlings.land shows owned land and train lines.',
      },
      { key: 'v1', label: 'Keep v1 as written', text: 'As in v1 chapter 5: 11 regions, Europe first, separate servers for cities, floating islands, underground and continents, explored-only minimap, allocation map.' },
    ],
  },
  {
    chapter: '3. World structure',
    title: 'Mines and dungeons',
    kind: 'single',
    summary: 'v3 introduces Deepgate: shifting tile dungeons, parties and a rescue whistle. v1 has challenges on separate servers and an underground. v2 mentions endgame caverns.',
    excerpts: {
      v1: { ref: '3.6 Challenges, 5.3 Underground', text: 'Challenges on separate servers (puzzles, mazes, fend off animals), some only possible with the right team, vehicle or sidekick. Rebel underground on another server.' },
      v2: { ref: 'Story & Campaign', text: 'Endgame zones: toxic swamps, shattered moon caverns.' },
      v3: { ref: 'Down the Shaft, Strength in Numbers', text: 'Deepgate mines: the layout shifts every dive; the first level is a 2×2 tile tutorial dungeon with no boss. Parties of 2+ from friends or a party board; solo is possible but harder. Mine entrances all over New Paris (sewers, outskirts).' },
    },
    options: [
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Dungeons are instanced, tile-based levels that reshuffle on every entry. Deepgate Mine is the first (tutorial: 2×2 tiles, no boss). Deeper levels and later dungeons (sewers, ruins, shattered moon caverns, toxic swamps) add bosses, puzzles and rarer materials.\n\nThey are designed for parties of 2–4 but can be played solo at a higher difficulty. v1\'s "challenges" become special dungeon variants.',
      },
      { key: 'v3', label: 'v3 as written', text: 'Deepgate mines as described in v3: shifting layouts, tutorial level, party board, solo is harder.' },
    ],
  },
  {
    chapter: '3. World structure',
    title: 'Portals',
    kind: 'single',
    summary: 'Only v1 has portals (colour-coded by danger, Spyglass/Telescope PIN to read them). Not in v2 or v3.',
    excerpts: {
      v1: { ref: '3.14 Portals', text: 'Portals take you anywhere. BLACK: dangerous quest portal. RED: no map, find your way out. ORANGE: doable but dangerous. GREEN: safe transport portal to an unknown destination. The Spyglass PIN shows portal colours on the map. Each region has its own portal design.' },
    },
    options: [
      { key: 'v1', label: 'Keep v1 portals', text: 'Portals as in v1 3.14: four danger colours, Spyglass PIN to read them, unique design per region.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Portals are moon-energy rifts (they tie into the Moon fragments). Green portals are unstable fast travel to an unknown spot. Orange, red and black portals lead into instanced challenge areas of rising difficulty. The Aether Cartographers sell or craft the tool that shows a portal\'s colour on the map. Portals come after the intro (not in levels 1–5).',
      },
      DROP,
    ],
  },

  // ───────────────────────── 4. Character ─────────────────────────
  {
    chapter: '4. Character',
    title: 'Character creation and when you pick a faction',
    kind: 'conflict',
    summary: 'v1: you pick a faction first, at character creation. v3: you earn faction membership at the end of the intro (its own note flags the clash). v2: no factions.',
    excerpts: {
      v1: { ref: '3.1, 3.2, 8.4', text: 'Pick a faction to set your abilities, then customise a male or female character (outfit, skin, hair, eyes). You can change looks later but never your faction. One faction per account.' },
      v3: { ref: 'Final Hunt rewards, Flags', text: "Faction pick unlocked after the boss. Reviewer note: 'factions are picked at the Player create screen, so not sure about this one… either we change the create or we change this'. faction_joined: permanent for now." },
    },
    options: [
      { key: 'v1', label: 'v1: faction at creation', text: 'The player picks a faction leader at character creation, then customises their look. The faction is permanent, one per account.' },
      { key: 'v3', label: 'v3: faction earned at end of intro', text: 'Character creation is looks only. The faction is chosen after the New Paris mystery, in the Business Tower.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Character creation covers name, body type (A/B), face, skin, hair, eyes and starting outfit. No faction yet.\n\nThe player chooses one of the eight factions at the end of the intro questline, after meeting the leaders in the Business Tower. The choice is per character (not per account) and permanent. A paid faction change could come later. Looks can be changed at any time.',
      },
    ],
  },
  {
    chapter: '4. Character',
    title: 'The factions',
    kind: 'conflict',
    summary: 'v1 lists leaders (Pepper, Banks, Sky, Fynn, Kaya, Sanches + a "northern woodcutter" placeholder) with skill bonuses, and owning a leader NFT gives higher stats. v3 defines eight named factions with history and philosophy.',
    excerpts: {
      v1: { ref: '3.1, 7.3.1, 8.4 – 8.5', text: 'Pepper: wild animals attack you less. Banks: stronger, masters the lightning cane. Sky: climbs steep mountains. Storm resistances per faction. Owning the leader NFT gives the leader\'s items, look-alike button and higher starting stats.' },
      v3: { ref: 'The Eight Factions', text: 'Vanguard (Banks): protection. Tidebound (Sanches): waterways. Ironbound (Fynn): machinery. Oasis Keepers (Kaya): resources and food. Verdant Circle (Pepper): wildlife and companions. Aether Cartographers (Sky): exploration and moon energy. Oddfellows (Grelf): odd inventions, chickens and rodents. Freewind Guild (Aero): movement and couriers.' },
    },
    options: [
      { key: 'v3', label: 'v3: the eight factions', text: 'The eight factions and leaders as in v3: Vanguard/Banks, Tidebound/Sanches, Ironbound/Fynn, Oasis Keepers/Kaya, Verdant Circle/Pepper, Aether Cartographers/Sky, Oddfellows/Grelf, Freewind Guild/Aero.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'The eight factions from v3 are canon. Each gives a passive bonus, a skill tree with 5–6 special abilities, and resistances (v1\'s storm resistances move into the trees).\n\nOwning a faction leader NFT gives that leader\'s look (the v1 "flip a button" skin) and their signature item at the start, but no higher stats. That keeps it from being pay-to-win.',
      },
      { key: 'v1', label: 'v1: leader NFT gives higher stats', text: 'Factions as in v3, and owning the leader NFT gives higher starting stats as in v1 8.4.' },
    ],
  },
  {
    chapter: '4. Character',
    title: 'Faction abilities',
    kind: 'agree',
    summary: 'v1 and v3 agree on the idea (each faction has special attacks tied to an item). v3 has the full lists; some are unfinished (Fynn\'s last ability, most of Aero\'s).',
    excerpts: {
      v1: { ref: '3.3.1, 8.4', text: 'Special attack differs per avatar, e.g. stone kick for Fynn, electric cane for Banks. Only Banks followers can use the electricity stick, which you craft, earn, buy or find.' },
      v3: { ref: 'Leader tabs', text: 'Banks: Electric Cane, 5 levels. Sanches: wristband water attacks, Captain\'s Fog, giant squid, Stare of Demotivation. Fynn: Stone Stamp, Sandwich Attack, Shipping Container, Motivation Talk. Kaya: canisters; Sand Burst, Fata Morgana, Oasis Bloom, Mirage, Sandstorm. Pepper: Fatigue Draught, Disorientating Bloom, Calming Mist, Scent of Kin, Panic Pheromone. Sky: moon shard + compass; Magnetic Pulse, Lunar Compass, Gravity attack, Leveling the Odds, Shard Resonance. Grelf: Chicken Rage, Rat Plague Pack, Bomber Chicken, Ultimate Chicken Nuke. Aero: bracelet wind attacks, Moral Team Boost, Death Stare.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept v3 lists + item rule',
        text: 'Each faction has a skill tree of 5–6 special abilities (v3 lists). The first unlocks when you join; the rest unlock with faction rank and need the faction item (Banks\' cane, Sanches\' wristband, Kaya\'s canisters, Sky\'s moon shard and compass, Grelf\'s chickens and rats, Aero\'s bracelet).\n\nOnly members of that faction can use the item. Still to write: Fynn\'s 5th ability and Aero\'s wind attacks.',
      },
    ],
  },
  {
    chapter: '4. Character',
    title: 'Player level, XP and stats',
    kind: 'conflict',
    summary: 'v1: 20 levels with XP = (level/0.07)², plus points spent on stats. v3: the intro grants level 10. Your XP curve doc (Nov 2026): cap 60, intro ends at level 5. v2 only levels companions.',
    excerpts: {
      v1: { ref: '9.3 Leveling up', text: '20 levels max, max XP 81,632. On level-up you get credits to divide among Health, Stamina, Speed, Strength and Resistance.' },
      v2: { ref: 'Companion Progression', text: 'Only companions level up (more abilities, damage, health and energy cost).' },
      v3: { ref: 'Final Hunt, Flags', text: '600 XP for the boss; level_10_unlocked: grants level 10. Title: "Levels 1-10".' },
    },
    options: [
      { key: 'v1', label: 'v1: 20 levels', text: '20 levels; XP = (level / 0.07)²; level-up credits for Health, Stamina, Speed, Strength, Resistance.' },
      {
        key: 'merge',
        label: 'Suggested merge (XP curve doc)',
        text: 'Max level 60. XP to the next level = 100 × L^1.6, rounded to 10 (see Earthlings_XP_Level_Curve). Finishing the intro questline brings the player to level 5 (not 10).\n\nEach level-up gives stat points for Health, Stamina, Speed, Strength and Resistance (v1). Companions level separately.',
      },
      { key: 'v3', label: 'v3: intro ends at level 10', text: 'Max level 60 with the XP curve, but the intro questline grants level 10 as written in v3.' },
    ],
  },
  {
    chapter: '4. Character',
    title: 'Starting gear and traversal',
    kind: 'conflict',
    summary: 'v3 starts you with a baton, slingshot, cloth glider, climbing gloves and grappling hook. v1 and v2 use a broom as the basic weapon; v1 has stamina for running and climbing.',
    excerpts: {
      v1: { ref: '3.3.1, 9.1 Stamina, 17.2', text: 'Basic attack: broom, freeze gun, pin, poison. Stamina limits running and climbing; endurance grows the more you use your avatar.' },
      v2: { ref: 'Combat System', text: 'When companions run out of energy, the player finishes the fight with weak default weapons (e.g. a broom).' },
      v3: { ref: 'Tutorial', text: 'Movement, climbing (free or with climbing gloves), gliding (cloth glider), grappling hook, swimming and diving, interaction, main melee tool, throwables. Rewards: Basic Baton, Basic Slingshot, Cloth Glider, Climbing Gloves, Grappling Hook.' },
    },
    options: [
      { key: 'v3', label: 'v3 starter kit', text: 'Players start with Basic Baton, Basic Slingshot, Cloth Glider, Climbing Gloves and Grappling Hook (v3 tutorial).' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Starter kit from the academy (v3): Basic Baton, Basic Slingshot, Cloth Glider (limited), Climbing Gloves, Grappling Hook. Climbing, gliding, sprinting and swimming use Stamina (v1), which grows with level and stat points.\n\nThe broom stays as a funny cosmetic melee skin and as Pim\'s cleaning tool, not as the default weapon.',
      },
    ],
  },

  // ───────────────────────── 5. Combat ─────────────────────────
  {
    chapter: '5. Combat',
    title: 'Who fights, and how a turn works',
    kind: 'conflict',
    summary: 'The biggest difference. v1: the player fights (10-second turns, 7 actions), animals add abilities. v2: companions fight (3 active, 3 reserve), the player only uses a broom when they run out. v3: turn-based, the player weakens enemies themselves and has faction abilities.',
    excerpts: {
      v1: { ref: '3.3 Turn based battle', text: '10 seconds per turn. Actions: basic attack, chicken/rat attack, special attack, defend an ally, skip (fills special faster), heal, tame. Groups of up to 4 players; enemies scale to the group.' },
      v2: { ref: 'Combat System', text: 'Turn-based small-party battles. Field e.g. 3 active and 3 reserve companions. Each ability costs energy (from food). Out of energy: companions go inactive; retreat or finish with a broom.' },
      v3: { ref: 'A Friend in Need, Down the Shaft, faction abilities', text: 'The player weakens the fox cub in combat, then tames it. Mining introduces turn-based combat. Each faction leader has attacks the player can learn.' },
    },
    options: [
      { key: 'v1', label: 'v1: the player fights', text: 'Turn-based. The player acts each turn (basic, chicken/rat, special, defend, skip, heal, tame) with a 10-second timer; the sidekick adds abilities.' },
      { key: 'v2', label: 'v2: companions fight', text: 'Turn-based. Companions do the fighting (3 active, 3 reserve) using energy from food; the player only steps in with a broom when they run out.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Turn-based battles where the player and their companion fight as a team.\n\nEach round the player picks one action: basic attack, faction special, item (heal, throwable, chicken), defend, tame or flee. Their active companion then picks one of its abilities.\n\n- One companion is active; up to 2 more can be brought along as reserves and swapped in (costs the companion\'s turn).\n- Parties of up to 4 players; enemies scale to the group.\n- Optional 10-second turn timer in parties; solo turns are untimed.\n- Skipping or defending fills the special meter faster (v1).',
      },
    ],
  },
  {
    chapter: '5. Combat',
    title: 'Energy and food as ability fuel',
    kind: 'conflict',
    summary: 'v2\'s core system: five energy types restored by food, with diets. v1 uses food for healing and taming; v3 cooks food to stay healthy and brews stamina potions.',
    excerpts: {
      v1: { ref: '10.2 Food, 19.3', text: 'Food (berries, beef jerky, power drink) restores health; farm food is sold so players can heal.' },
      v2: { ref: 'Energy Types, Food Types', text: 'Strength, Precision, Agility, Focus, Endurance. Each food restores certain energies; companions store 8 of each at first. Ability costs grow with level (Claw: 2 Str +1/level, 1 Prec +1 per 2 levels). Diets (wolf: meat & fish). Food is auto-consumed in a priority order.' },
      v3: { ref: 'Catch of the Day, Herbalist', text: 'Cooking a Grilled Carp "will help keep you healthy". Brewing a stamina potion.' },
    },
    options: [
      { key: 'v2', label: 'v2: full energy system', text: 'Companion abilities cost five energy types restored by food; diets limit what each companion eats; food is consumed automatically in priority order.' },
      {
        key: 'merge',
        label: 'Suggested merge (lighter energy)',
        text: 'Companions run on food. Each companion has an Energy bar (one bar, not five) refilled by feeding it food from its diet. Its abilities cost energy, and better dishes refill more and add buffs (see Cooking). Diets stay (wolf: meat and fish; deer: plants), so what you farm depends on who you raise.\n\nThe player uses Health and Stamina, restored by food, potions and resting at an inn or at home.',
      },
      { key: 'drop', label: 'No energy cost (food only heals)', text: 'Abilities have no food cost. Food heals and tames; companions are fed through pet care only.' },
    ],
  },
  {
    chapter: '5. Combat',
    title: 'Weather and environment in battle',
    kind: 'single',
    summary: 'Only v1: storms and swamps hurt players during battles; animals are adapted; factions resist different storms.',
    excerpts: {
      v1: { ref: '3.3.3, 7.3', text: 'Thunderstorms strike randomly, swamps drain energy. Sandstorms, blizzards and snowstorms by region. Adversaries are used to the climate and take no damage. Faction resistances; dust masks and thermal clothing help.' },
    },
    options: [
      { key: 'v1', label: 'Keep as written', text: 'Weather and terrain effects in battle as in v1 3.3.3 and 7.3.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Some battle arenas have a weather or terrain effect (thunderstorm, swamp, sandstorm, blizzard). Each one hurts or slows players each round, while native animals are immune. Gear (dust mask, thermal coat, rain cape) and faction passives reduce it. Effects are shown before the fight starts, so they feel fair.',
      },
      DROP,
    ],
  },
  {
    chapter: '5. Combat',
    title: 'Losing, dying and what you keep',
    kind: 'agree',
    summary: 'v1 and v3 agree that unsecured finds are lost: v1 when you die away from home, v3 when the mole crew rescues you. v2 only says retreat.',
    excerpts: {
      v1: { ref: '3.3.4, 10.1, 17.1', text: 'Lose a battle: respawn at your home base, empty-handed but restored. New finds must be "locked in" by getting home or posting them from a post office. Inns restore you over time while offline.' },
      v2: { ref: 'Gameplay', text: 'Out of food: flee, or finish with a broom.' },
      v3: { ref: 'Strength in Numbers', text: 'Mole Whistle: the mole crew gets you out of a mine, but everything you gathered inside is lost.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept (v1 + v3)',
        text: 'Being defeated means waking up at your home, or at the inn or rented room in town, with Health restored. Items picked up since you last reached a safe point are lost. Safe points: home, inn, post office (send items home), faction office.\n\nIn dungeons you can blow the Mole Whistle to get out, but you lose what you gathered there. Equipment and companions are never lost; a defeated companion just needs rest.',
      },
      { key: 'v2', label: 'No loss on defeat', text: 'Defeat sends you back to town with no loss of items.' },
    ],
  },
  {
    chapter: '5. Combat',
    title: 'PvP',
    kind: 'conflict',
    summary: 'v1: non-lethal battle royale and 3v3 land battles, and players may NOT use animals on other players. v2: battling other trainers\' companions and PvP is a main goal. v3: none.',
    excerpts: {
      v1: { ref: '3.4, 3.15, 11.4', text: 'Battle royale: steal loot, freeze guns, egg shooter, three strikes and you\'re out. Land battles: towns/villages become a 3v3 arena with weapons placed randomly. Sidekick abilities work on animal opponents only; characters cannot use their animals on other players.' },
      v2: { ref: 'Gameplay, Endgame', text: 'Fighting other trainers\' companions. Endgame: PvP battles.' },
    },
    options: [
      { key: 'v1', label: 'v1: arena modes, no animals', text: 'PvP only in non-lethal arena modes (battle royale, 3v3 land battles); animals can\'t be used against players.' },
      { key: 'v2', label: 'v2: companion PvP', text: 'PvP is companion vs companion battles between trainers.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'No open-world PvP. Two opt-in modes:\n1. Trainer duels: turn-based, player + companion vs player + companion, in arenas and at faction halls, with ranked seasons.\n2. Later, arcade-style events (v1 battle royale, 3v3 land battles) with silly non-lethal apparatus (egg shooter, freeze gun) and no companions.',
      },
    ],
  },

  // ───────────────────────── 6. Companions ─────────────────────────
  {
    chapter: '6. Companions',
    title: 'Getting companions (taming)',
    kind: 'conflict',
    summary: 'v1 and v3 both weaken then feed the animal; v1 adds numbers (30% HP, 75% chance) and an escort home. v3 uses a Taming Treat; the first companion is a fox cub. v2 only mentions buying and trading.',
    excerpts: {
      v1: { ref: '3.3.2, 3.3.4, 11.1 – 11.2', text: 'At 30% HP or less, feed the right food (bigger animals need more); then a 75% chance to tame. Failure means you fed it back to health. The animal must follow you home alive; then daily feeding at home finishes the taming.' },
      v2: { ref: 'Gameplay', text: 'Buy, sell and trade companions with NPC vendors and players for Water.' },
      v3: { ref: 'A Friend in Need', text: 'Weaken the fox cub in combat ("tire it out, don\'t hurt it"), then use a Taming Treat. Reward: first companion, 5 Taming Treats; you name it.' },
    },
    options: [
      { key: 'v1', label: 'v1: full taming with escort', text: 'Weaken to 30% HP, feed the right food, 75% chance, escort it home alive, finish taming with daily feeding.' },
      { key: 'v3', label: 'v3: weaken + Taming Treat', text: 'Weaken the animal in battle, then use a Taming Treat to recruit it.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Weaken the animal to 30% Health or less, then use the Tame action with a Taming Treat or a food from its diet.\n\nThe chance depends on the animal\'s level and rarity, the bait (favourite food gives a bonus), and Pepper / Verdant Circle members tame faster. On a failed attempt the animal eats the bait and regains some health.\n\nA newly tamed animal follows you; once you reach a safe point it is yours. Companions can also be bought, sold and traded (v2), except story companions like the first fox cub.',
      },
    ],
  },
  {
    chapter: '6. Companions',
    title: 'Looking after companions',
    kind: 'agree',
    summary: 'v3 has a full pet-care system (feed, clean, play, train). v1 has daily feeding at home. v2 feeds companions for energy. They fit together.',
    excerpts: {
      v1: { ref: '3.3.4, 11.2', text: 'Daily feeding tames and trains the animal over time.' },
      v2: { ref: 'Companions & Foods', text: 'Companions eat food to power their abilities.' },
      v3: { ref: 'Pet Parent, dependencies', text: 'Four care actions in a care menu: Feeding, Cleaning, Playing, Training (Pet Brush, Training Whistle, Pet Bed voucher). Companions are allowed in property you own and in pet-friendly places (Whiskers & Gears, Menagerie), not in rented rooms or ordinary shops.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept (v3 care + v1/v2 feeding)',
        text: 'Each companion has Hunger, Cleanliness, Happiness and Bond. Feeding (diet food), cleaning, playing and training raise them. A well-kept companion earns more XP and is more likely to use its best moves. Neglect never kills a companion; it just sulks and fights worse.\n\nCompanions can enter property you own and pet-friendly places (Whiskers & Gears, the Menagerie, faction halls). Whiskers & Gears sells care items.',
      },
    ],
  },
  {
    chapter: '6. Companions',
    title: 'The companion roster and their abilities',
    kind: 'agree',
    summary: 'v2 has full ability kits (Bear, Boar, Wolf, Bee, Fox). v1 adds exploration powers (Bear breaks obstacles, Hawk scouts), cheap dogs and cats, and the chicken. v3 starts you with a fox cub.',
    excerpts: {
      v1: { ref: '11.4, 11.6, 15 Dog House', text: 'Bear\'s "Massive Bear Blow" crushes big obstacles; a Hawk in your inventory shows more terrain. Dogs and cats are cheap, weak and don\'t respawn. The chicken can be thrown at predators as a distraction and fights pests.' },
      v2: { ref: 'List of Companions', text: 'Bear (tank: Mauling Strike, Rampaging Swipe, Thick Hide, Last Stand). Boar (Tusk Jab, Gore Rush, Relentless Frenzy, Bloodlust). Wolf (Fang Bite, Pack Tactics, Shadow Pounce, Howl of the Alpha). Bee (spore bombs, Swarm Assault, Honey Drip). Fox (Shadow Fang, Trickster\'s Dash, Vanishing Step, Fade into the Brush).' },
      v3: { ref: 'A Friend in Need', text: 'First companion: a fox cub from the New Paris Menagerie.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept (v2 kits + v1 field powers)',
        text: 'Each companion species has 4 battle abilities (v2 kits for Bear, Boar, Wolf, Bee, Fox; more to come) and 1 field ability used while exploring (v1 idea): Bear smashes obstacles, Hawk reveals the map around you, Fox sniffs out hidden items, Boar digs up roots, Bee finds flowers and herbs.\n\nThe first companion is a fox cub, so the Fox kit must work at level 1. Dogs and cats are cheap starter pets; chickens are an item, not a companion.',
      },
    ],
  },
  {
    chapter: '6. Companions',
    title: 'Companion levels, upgrades and evolution',
    kind: 'agree',
    summary: 'All three agree companions level with use and can be upgraded with tech. v1 adds dynamic NFTs and breeding, v2 evolution by special food.',
    excerpts: {
      v1: { ref: '11.2 – 11.7', text: 'Companions earn XP when taken along. Upgrade them with tech from the Tech Shop, applied at a Pet Shop. Upgrades show on the NFT (Non Fungible Players on Hedera). Breeding at pet shops (concept).' },
      v2: { ref: 'Companion Progression', text: 'Levels give advanced abilities, more damage and health, and higher energy cost. Some companions evolve: tech-shop enhancements or special food.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept',
        text: 'Companions earn XP in battle and from training, up to the player\'s level. Every few levels they unlock their next ability. Tech upgrades (bought at a Tech Shop, fitted at Whiskers & Gears or another pet shop) raise stats and add steampunk parts to the model. Some species evolve at set levels with a special item or food.\n\nTradeable companions can be NFTs that show their level and upgrades (v1 NFP). Breeding comes later.',
      },
    ],
  },

  // ───────────────────────── 7. Economy & production ─────────────────────────
  {
    chapter: '7. Economy & production',
    title: 'Currencies: WATER and STEAM',
    kind: 'conflict',
    summary: 'All agree on WATER (in-game) and STEAM (crypto). They disagree on WATER\'s value: v1 says $0.10, Whitepaper V7 says $0.01, v2 doesn\'t say. v3 sets prices (room 30, apartment 15,000 Water).',
    excerpts: {
      v1: { ref: '6.0 – 6.3', text: 'WATER pegged at $0.10, can\'t leave the game, bought with fiat, hbar or STEAM (at an in-game bank). STEAM is a blockchain token, tradeable on a CEX. Custodial wallet until the player makes their own (e.g. HashPack).' },
      v2: { ref: 'Economy & Trading', text: 'Water is the universal currency. STEAM is crypto earnable and tradeable outside the game, exchangeable with Water at a fixed rate (?).' },
      v3: { ref: 'Quest rewards', text: 'Room 30 Water/night (25 with Barnaby\'s discount). Quest rewards 20–200 Water. Starter apartment 15,000 Water, or buy instantly with a linked NFT wallet.' },
    },
    options: [
      { key: 'v1', label: 'WATER = $0.10 (v1)', text: 'WATER is pegged at $0.10 and stays in the game; STEAM is the tradeable Hedera token.' },
      {
        key: 'merge',
        label: 'Suggested merge (Whitepaper V7)',
        text: 'WATER: soft currency with a fixed value of $0.01 (Whitepaper V7). Earned by playing, bought with fiat, HBAR or STEAM; it never leaves the game.\n\nSTEAM: Hedera token, capped at 1 billion, tradeable outside the game; converted to WATER at banks.\n\nA custodial wallet is created for every player until they link their own.\n\nPrice check: the 15,000 WATER apartment = $150, about 75 intro questlines\' worth of rewards. Rebalance it or keep it as a long-term goal.',
      },
    ],
  },
  {
    chapter: '7. Economy & production',
    title: 'Trading, shops and the marketplace',
    kind: 'agree',
    summary: 'All three have trading. v1: a game-style marketplace (cheapest price first) and rentals. v2: NPC vendors and async player trades. v3: merchants, a produce market, and player trades confirmed by both sides.',
    excerpts: {
      v1: { ref: '6.4, 19, 20.5', text: 'In-game marketplace shows the lowest price per item, not a list like NFT markets. Items can be rented out. Some items are player-bound.' },
      v2: { ref: 'Trading', text: 'Trade with NPC vendors, or directly with players (asynchronously): e.g. a high-level companion for 500 Water + rare seeds.' },
      v3: { ref: 'Forged in Fire, Multiplayer notes', text: 'Sell to a merchant, trade with another player (both confirm), or keep. Tilda\'s produce market, Gus\'s shop, Thistle buys ingredients.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept',
        text: 'Three ways to trade:\n1. NPC merchants buy and sell at fixed prices (produce market, smith, apothecary, pet shop).\n2. Direct player-to-player trade, confirmed by both sides.\n3. The Marketplace (town and city boards): sell orders listed cheapest first, plus a rental section for equipment and vehicles.\n\nSome items are bound to the player and can\'t be traded (keys, story items, the first companion).',
      },
    ],
  },
  {
    chapter: '7. Economy & production',
    title: 'What is an NFT and what isn\'t',
    kind: 'single',
    summary: 'Only v1 sets the policy. v3 lets players with a linked wallet buy the apartment straight away.',
    excerpts: {
      v1: { ref: '19.1 – 19.4, 11.5', text: 'Only high-value items are NFTs: faction leaders, vehicles, plots, rare apparatus. Never every paperclip: it feels like a money grab and floods the market. Food and eggs are never NFTs. NFT upgrades show on the token (NFP).' },
      v3: { ref: 'A Place of Your Own', text: 'Players with linked NFT wallets can buy the apartment immediately.' },
    },
    options: [
      {
        key: 'v1',
        label: 'Keep v1 policy',
        text: 'Only high-value items are NFTs: plots and buildings, faction leader skins, vehicles, rare apparatus, rare companions. Everyday items (food, materials, potions, tools) are normal in-game items. NFTs show their upgrades on-chain (NFP). Owning NFTs never unlocks story content, only faster access or cosmetics.',
      },
      DROP,
    ],
  },
  {
    chapter: '7. Economy & production',
    title: 'Farming',
    kind: 'conflict',
    summary: 'v1: only village landowners can farm (cows, pigs, sheep, wheat, fruit trees). v2: every player farms, clicker style, with offline production. v3: no farming in the intro (the player lives in the city).',
    excerpts: {
      v1: { ref: '3.7, 3.11, 9.1 Farming info, 4.3', text: 'Farming is a privilege of village land plots, via farming NFTs: chickens (eggs, meat), cows (meat, milk, fertilizer), sheep, pigs, farm fields, fruit trees. Hay Day feel, daily upkeep, village delivery competitions.' },
      v2: { ref: 'Farming', text: 'Cookie-clicker style, all through the UI. Start with manual gathering; put a captured chicken on your farm and it lays 1 egg/min, even offline. Hatch more for 30 eggs. Caps on animals and storage, raised by upgrades, plot size, story and challenges.' },
      v3: { ref: 'Part 2', text: 'No farming. The player rents a room, then may buy a city apartment. Tilda sells produce at the market.' },
    },
    options: [
      { key: 'v1', label: 'v1: village landowners only', text: 'Only owners of village land plots can farm, using farming NFTs.' },
      { key: 'v2', label: 'v2: everyone, clicker style', text: 'Every player has a farm run through the UI that keeps producing offline, with caps raised by upgrades.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Every player gets a small farm plot after the intro, through an Oasis Keepers quest open to all, so v3 stays farm-free. It runs the v2 way: UI-driven, keeps producing offline, with caps on animals and storage.\n\nStart with chickens and a vegetable bed; unlock more animals, crops and stations by playing. Village land owners (v1) get bigger plots and extra slots, can keep large animals (cows, pigs, sheep), and sell to towns.',
      },
    ],
  },
  {
    chapter: '7. Economy & production',
    title: 'Cooking, dishes and seasonings',
    kind: 'agree',
    summary: 'v3 unlocks cooking at the Gilded Carp; v2 has the deep system (dishes, synergy, seasonings); v1 has a bakery building. They fit together.',
    excerpts: {
      v1: { ref: '15 Bakery, Mill', text: 'Bring eggs, milk and wheat to a town bakery for bread; wheat to the mill for flour.' },
      v2: { ref: 'Dishes, Seasonings', text: 'Dishes of 4–5 ingredients give more than the sum of their parts, with a bonus for mixing food types. Seasonings add buffs for a few turns (Pepper +10% crit 3 turns, Chili fire damage, Salt +2 defence). Undecided: added while cooking, or slotted in battle.' },
      v3: { ref: 'Catch of the Day', text: 'Chef Marie teaches cooking: Grilled Carp. Unlocks the Cooking Station and recipes. Canal fish must be cooked.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept',
        text: 'Cooking unlocks with Chef Marie (v3). At a Cooking Station you combine up to 5 ingredients into a dish; mixing food types gives a bonus (v2). Dishes feed companions (energy) and the player (health, stamina). A seasoning is added while cooking and gives a buff for a few turns of the next battle. Recipes are learned from NPCs, scrolls and experimenting. Bakeries and mills (v1) are town stations for bread and flour.',
      },
      { key: 'v2', label: 'v2 with seasonings in a battle slot', text: 'As above, but seasonings sit in a special battle slot and apply automatically (v2 open question).' },
    ],
  },
  {
    chapter: '7. Economy & production',
    title: 'Crafting, mining and processing',
    kind: 'conflict',
    summary: 'v1 crafts with collectable "Earth Supply" cards at a factory. v3 uses blueprints at a workbench, mining and smelting. v2 has automatic processing stations on your farm.',
    excerpts: {
      v1: { ref: '3.8, 13.1, 15 Factory/Workshop', text: 'Collect crafting cards (wood, lost tech, glass, oil, metals, scrap, circuits, wiring, rubber, heat, sand, fabric, plastic, stone, concrete) and turn sets in at a factory (city) or workshop (town). Quest chains lead to rare cards (monowheel example).' },
      v2: { ref: 'Processing Stations', text: 'Stations turn farm items into better goods at a rate: Cooking Range (raw egg → boiled egg, 1 per 10 min), Fermenter (berries → berry wine). Inputs and outputs go to the farm inventory.' },
      v3: { ref: 'Tools of the Trade, Down the Shaft, Forged in Fire, Herbalist', text: 'Blueprints are learned in the workbench UI; put materials in, the bench does the rest. Mine coal and copper; smelt ore + coal into ingots; upgrade to a Reinforced Pickaxe. Brewing potions from gathered herbs.' },
    },
    options: [
      { key: 'v1', label: 'v1: crafting cards', text: 'Crafting uses collectable Earth Supply cards turned in at a factory or workshop.' },
      { key: 'v3', label: 'v3: blueprints and workbench', text: 'Crafting uses blueprints and materials at a workbench; mining and smelting provide metals; brewing makes potions.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Crafting works the v3 way: learn a blueprint, gather materials, craft at a station. Stations: workbench, smelter, cooking station, brewing station; later the factory in the city for big items like vehicles.\n\nv1\'s card types become the material families (wood, metal ores and ingots, scrap, circuits, wiring, rubber, glass, fabric, stone, lost tech).\n\nv2\'s automatic stations (Cooking Range, Fermenter) are farm upgrades that slowly process farm goods while you are away.',
      },
    ],
  },
  {
    chapter: '7. Economy & production',
    title: 'Gathering activities',
    kind: 'agree',
    summary: 'All three include gathering. v3 has the tutorials (fishing, mining, herbs, cleaning jobs); v1 adds metal detecting, magnet fishing and treasure; v2 has fishing for fish.',
    excerpts: {
      v1: { ref: '3.2, 3.5, 3.13, 13', text: 'Treasure hunting while exploring. Metal detector for hidden coins and lost tech (swap at antique shops). Fishing, and magnet fishing in the canals. Accidental gameplay: clean up a fallen flower pot, get a coupon. About 10,000 hidden spots with 250 items at any time.' },
      v2: { ref: 'Farming', text: 'Manual gathering first: fishing, picking veggies, hunting.' },
      v3: { ref: 'Part 2 quests', text: 'Cleaning bins (repeatable job), carrying crates, fishing (Steven), herb gathering (Thistle), mining (Dagny), postal deliveries (repeatable).' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept',
        text: 'Gathering skills: Fishing (rod, later magnet fishing in canals), Mining (pickaxe, dungeons), Foraging (herbs, berries, mushrooms), Metal detecting (hidden coins and lost tech, sold at antique shops), Salvaging (scrap from ruins).\n\nOdd jobs (cleaning, deliveries, crate carrying) give steady WATER, and small "accidental" good deeds give surprise rewards. Hidden treasure spots refill at random across the map.',
      },
    ],
  },

  // ───────────────────────── 8. Housing & land ─────────────────────────
  {
    chapter: '8. Housing & land',
    title: 'The player\'s home',
    kind: 'conflict',
    summary: 'v1: your home depends on what land you own (land plot, gamers plot/dugout, or none). v2: a garden plot. v3: rent a room at the Copper Kettle, later buy a city apartment for 15,000 Water.',
    excerpts: {
      v1: { ref: '8.1 – 8.3, 14', text: 'Free roaming players have no home base. Gamers plots (dugouts: containers, parking garages) are given out by land owners. Land plots: unlimited inventory, respawn point, farming in villages, decorate house and garden.' },
      v2: { ref: 'Farming', text: 'Food is farmed in the player\'s garden/plot; a bigger plot raises caps.' },
      v3: { ref: 'Fresh Off the Train, A Place of Your Own', text: 'Room at the Copper Kettle: 30 Water/night. Starter one-bedroom apartment: 15,000 Water from Cornelius Pembroke; furniture placement; pet bed. Players who already own property are taken to their houses.' },
    },
    options: [
      { key: 'v1', label: 'v1: land tiers decide your home', text: 'Your home is your land: free roamer (none), gamers plot (dugout), or an owned plot.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Every player has somewhere to live:\n1. Rented room (Copper Kettle): from day one, cheap, no pets.\n2. Gamers plot (dugout): free, handed out by land owners, gives a home base and vehicle summoning (v1).\n3. City apartment: bought with WATER, decoratable, pets allowed.\n4. Owned land (plot, cabin, village, town, city building): web3 land with the biggest perks.\n\nHome is your respawn point and storage. Its size depends on the tier.',
      },
    ],
  },
  {
    chapter: '8. Housing & land',
    title: 'Land ownership and passive income',
    kind: 'single',
    summary: 'Only v1 (and the whitepaper) cover land tiers, buildings and income. In v3 the shops are run by story NPCs, which raises the question of who owns them.',
    excerpts: {
      v1: { ref: '4.2, 14, 15, 20', text: 'Towns and villages (160×160 m, 25 parcels) with banks, shops, train stations, docks. Owners earn cuts from tech shops, pet shops, train stations, banks and dugout players\' earnings; they form alliances (a town with up to 5 villages) and rent out shops.' },
      v3: { ref: 'NPCs', text: 'Shops in New Paris are run by named NPCs: Gus (Marloe Iron Works), Nelly (Whiskers & Gears), Zip (Calloway Boards), Tilda (market).' },
    },
    options: [
      { key: 'v1', label: 'Keep v1 land economy', text: 'Land tiers, buildings and passive income as in v1 chapters 4.2, 14, 15 and 20.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Land tiers and plot sizes follow the whitepaper: city building 8×8, town 160×160, village 160×160, land plot 32×32, cabin 16×16, gamers plot.\n\nCore services in cities are always run by story NPCs, so the game works for everyone. Player-owned towns and villages add extra buildings (bank, tech shop, pet shop, workshop, bakery, train station, docks) where owners earn a cut of sales and fees, set alliances and rent out shops (v1).',
      },
      DROP,
    ],
  },

  // ───────────────────────── 9. Travel ─────────────────────────
  {
    chapter: '9. Travel',
    title: 'Trains and trams',
    kind: 'conflict',
    summary: 'v1: buy a ticket at the ticket box, watch a short clip, arrive. v2: press E on a stopped train, pay, ride seated with a free camera, press E to get off at any station. v3: a cinematic train ride; the tram pass comes from the Postal quest.',
    excerpts: {
      v1: { ref: '15 Train station, 17.3', text: 'Click the ticket box, pick a destination on the map, pay STEAM or WATER, watch a video of boarding and arriving. Transatlantic airships work the same way.' },
      v2: { ref: 'Public Transport', text: 'Press E on a stopped train or tram. With enough $WATER you pay and are placed inside; you can only move the camera (like a WoW flight path). At each station you can press E to leave.' },
      v3: { ref: 'Departure, Postal Emergency', text: 'Steam train arrives, you board and sit, title sequence and a travel montage. Ameli gives a tram pass: get on the platform and hop on.' },
    },
    options: [
      { key: 'v1', label: 'v1: ticket box + short clip', text: 'Buy a ticket at the ticket box, choose a destination, watch a short transition, arrive.' },
      { key: 'v2', label: 'v2: ride seated, exit at any stop', text: 'Press E on a stopped train or tram, pay, ride seated with a free camera, press E to get off at any station.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Board by pressing E at a stopped train or tram; the ticket is charged automatically. You ride seated with a free camera and can get off at any station (v2). A "Skip ride" button jumps straight to the chosen station with a short transition (v1) for players in a hurry.\n\nTrams need the tram pass (Postal Emergency). Long-distance trains and airships between regions always use the skip transition.',
      },
    ],
  },
  {
    chapter: '9. Travel',
    title: 'Hoverboards and vehicles',
    kind: 'conflict',
    summary: 'v3: hoverboards (moon tech) are the first personal vehicle, with races and upgrades. v1: cars, airships, boats, monowheels with docking stations and despawn rules. v2: none.',
    excerpts: {
      v1: { ref: '12, 16', text: 'Vehicles must be taken from your plot; you can\'t summon them on the road. Leave one more than 100 m away and it returns to the nearest docking station. Airships carry big finds; ships and submarines; land owners charge docking fees.' },
      v3: { ref: 'Hover Dreams', text: 'Zip gives a free starter hoverboard; upgrade speed, handling and brakes; practice ring; race around the Station vs Kestrel; one free upgrade; prize money by rank.' },
    },
    options: [
      { key: 'v3', label: 'v3: hoverboards only for now', text: 'Hoverboards are the personal vehicle; other vehicles come later.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'The hoverboard is the first personal vehicle: summon it anywhere outdoors, upgrade it at Calloway Boards, race it (v3).\n\nLarger vehicles (motorbike, monowheel, boat, airship) come later and follow v1\'s rules: you start a trip with them from home or a docking station; leave one more than 100 m behind and it returns to the nearest dock; docks charge fees; big vehicles carry big loads.',
      },
    ],
  },

  // ───────────────────────── 10. Social & activities ─────────────────────────
  {
    chapter: '10. Social & activities',
    title: 'Parties and multiplayer',
    kind: 'agree',
    summary: 'v1 and v3 agree on group play (v1 up to 4; v3 party board, per-player quest state). v2 doesn\'t cover it.',
    excerpts: {
      v1: { ref: '3.3, 9.1 Communication, 18, 20.6', text: 'Up to 4 players together; enemies scale to the group. Chat with nearby or saved players; voice in range; distress calls; rescue other players for a fee; hire top players.' },
      v3: { ref: 'Strength in Numbers, Multiplayer notes', text: 'Party board at Deepgate. Quest state, flags and rewards saved per character and checked on the server; dialogue runs locally; rented room, apartment, fox cub and quest crates are per-player instances; rewards pay exactly once; both sides confirm trades.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept',
        text: 'Parties of up to 4 (friends or the party board); enemies and loot scale to the party. Text chat (local, party, faction) and proximity voice. Quest progress is per character and checked on the server; story pieces like rooms, the fox cub and quest items are per-player instances.\n\nLater: distress calls and paid rescues, and hiring other players (v1 jobs).',
      },
    ],
  },
  {
    chapter: '10. Social & activities',
    title: 'Side activities and mini-games',
    kind: 'single',
    summary: 'v1 lists many (arcade halls, battle royale, racing, challenges, mobile games, jobs). v3 has hoverboard racing and odd jobs. Needs a priority order.',
    excerpts: {
      v1: { ref: '3.3 – 3.13, 18, 20', text: 'Arcade halls with retro games for STEAM/WATER, family-friendly battle royale, racing (time trials first), challenges, mobile add-on games, accidental gameplay, jobs (rescues), tournaments with entry fees.' },
      v3: { ref: 'Hover Dreams, Postal, Pim', text: 'Hoverboard races with prize money; repeatable postal and cleaning work.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Suggested order',
        text: 'Launch: hoverboard racing, fishing, odd jobs (postal, cleaning), treasure hunting.\nNext: trainer duels and tournaments, arcade hall mini-games, dungeon challenges.\nLater: battle royale and land battles, mobile companion games, player jobs (rescues, hiring).',
      },
      { key: 'v1', label: 'Keep the full v1 list', text: 'All side activities from v1 chapter 3, no priority set.' },
    ],
  },

  // ───────────────────────── 11. Quests & story structure ─────────────────────────
  {
    chapter: '11. Quests & story',
    title: 'Opening and onboarding',
    kind: 'conflict',
    summary: 'v1: you start as a free roamer in the city with pop-up hints. v3: academy graduation in a village, a train to New Paris, then hub quests. v3\'s own notes: villages have no railway and are player-owned.',
    excerpts: {
      v1: { ref: '4.1', text: 'A free roaming player starts in the city, gets a pop-up to visit the city hall, where hints point to their first WATER.' },
      v3: { ref: 'Prologue part 1', text: 'Graduation at the academy (Lucious Murlock\'s speech), optional tutorial, village celebration, collect travel bag, steam train departure, title sequence, montage, arrival at Grand Station. Comments: "Villages don\'t get a railway…", "make a custom town/village for the Prologue".' },
    },
    options: [
      { key: 'v1', label: 'v1: start in the city', text: 'Players start in New Paris and are guided by pop-ups and the city hall.' },
      { key: 'v3', label: 'v3 prologue as written', text: 'Academy graduation in the player\'s village, then the train to New Paris.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Keep the v3 prologue, set in a custom, non-ownable starter settlement: an academy camp beside a railway halt on the line to New Paris. That fixes the "villages have no railway" and "villages are player-owned" problems.\n\nThe tutorial can be skipped. Lucious Murlock\'s academy is an NGA training camp (to be written), which also explains why the NGA notices the player later. Then arrival in New Paris as in v3.',
      },
    ],
  },
  {
    chapter: '11. Quests & story',
    title: 'How quests are structured',
    kind: 'agree',
    summary: 'v3 sets the rules (non-linear hub quests, only real dependencies, flags, a mystery with clues). v2 adds a companion trainer questline across Europe. v1 adds long crafting quest chains.',
    excerpts: {
      v1: { ref: '3.8, 3.9', text: 'Long quest chains to find rare crafting cards (the monowheel: Inn keeper → Village 22 → floating islands, needs levelling and a companion). Storylines are not "slash from A to Z".' },
      v2: { ref: 'Companion Quest Line', text: 'Defeat all pet trainers in Europe, each harder: 1) The Beekeeper (bees, foxes, badgers; park), 2) The Rat King (rats, spiders; sewers, metro), 3) The Hunter (wild goat, boar, deer; farmlands).' },
      v3: { ref: 'General progression rules', text: 'Quests aren\'t in chapters or a fixed order. Only require a previous quest when it gives something needed. Players need not do every tutorial to solve the mystery. Faction recruitment must feel like a consequence of the player\'s actions. Prices don\'t dictate quest order.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Accept',
        text: 'Quest types: Main (story), Required (must do, any order), Side, Faction, Trainer, Repeatable. Rules from v3: hubs are non-linear; a quest only needs another one if it really uses its result; mysteries use clue counters and flags; recruitment follows from what the player did.\n\nThe Trainer questline (v2: Beekeeper, Rat King, Hunter, …) runs across Europe after the intro. Long crafting quest chains (v1 monowheel) are side content.',
      },
    ],
  },

  // ───────────────────────── 12. Interface & inventory ─────────────────────────
  {
    chapter: '12. Interface & inventory',
    title: 'HUD and menus',
    kind: 'single',
    summary: 'v1 lists the HUD. v3 adds the quest log, city map, care menu, housing menu and racing tab. v2 runs farming through the UI.',
    excerpts: {
      v1: { ref: '9.1 – 9.2', text: 'HUD: XP bar, health, stamina, level, sidekick info, chat and voice, small inventory, team info, minimap, compass and x-y coordinates, WATER/STEAM. Back-end panels: stats, skills, storyline.' },
      v3: { ref: 'Rewards and flags', text: 'City Map and Quest Log (from Barnaby), crafting menu, care menu, housing menu, Racing tab, shop UI.' },
    },
    options: [
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'HUD: health, stamina, XP and level, active companion (health, energy, mood), party frames, minimap with compass and coordinates, WATER/STEAM, quest tracker, chat.\n\nMenus: Character (stats, skills, faction tree), Companions (care, abilities, team), Inventory, Quest Log, Map, Crafting, Farm (after unlock), Housing, Racing, Social.',
      },
      { key: 'v1', label: 'v1 HUD as written', text: 'HUD and back-end panels as listed in v1 9.1 – 9.2.' },
    ],
  },
  {
    chapter: '12. Interface & inventory',
    title: 'Inventory and storage',
    kind: 'conflict',
    summary: 'v1: inventory size depends on land owned (unlimited with a plot), backpacks, and finds must be locked in at home. v2: a separate food inventory with priority order, and an automatic farm inventory. v3: a travel bag.',
    excerpts: {
      v1: { ref: '10, 10.1 – 10.2', text: 'Land owners: unlimited inventory; gamers plots: medium; free roamers: least. A backpack expands the hand-held inventory. New items must be locked in at home or sent by post. Categories: plots, pins, vehicles, buildings, apparatus, avatars, animals, sidekicks, factory cards, farming items, food, plot items, stamps, items.' },
      v2: { ref: 'Food Types, Farm Inventory', text: 'Food sits in its own inventory section and is used automatically; reorder it to set priority. Farm production goes to a separate, automatic farm inventory.' },
      v3: { ref: 'Preparing to Leave', text: 'Collect your travel bag before leaving.' },
    },
    options: [
      { key: 'v1', label: 'v1: size by land tier', text: 'Inventory size depends on land owned; finds are locked in at home or by post.' },
      {
        key: 'merge',
        label: 'Suggested merge',
        text: 'Carried inventory: a bag with limited slots (starts as the travel bag; bigger backpacks are crafted or bought). It has a food pouch whose order sets what companions eat first (v2).\n\nHome storage: size depends on your home tier (room < dugout < apartment < owned land, v1).\n\nThe farm has its own automatic storage (v2). Items found on a trip are only safe once you reach a safe point (see "Losing, dying and what you keep").',
      },
    ],
  },
];
