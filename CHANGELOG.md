## 0.29.0 — Day and night (Sprint 19)

- **Day and night** (HW-152): a real sky over the world. The sun rises in the east, crosses the sky and sets in the west; dawn and dusk glow warm; at night the moon and stars come out and the world turns a deep, playable blue. A day lasts 48 minutes and everyone in the world shares it. Each zone keeps its own air.
- A hundred and fifty-five checks, including new tests for the day's timing and light.

## 0.28.2 — Smooth movement (fix)

- **Fix** (HW-151): your own character moved in small jumps, because it only moved when the server's next update arrived (about seven times a second). It now moves the instant you press a key, every frame, at the server's speed, sliding along walls and houses as the server does. The server still decides where you are: any difference is eased away over a few frames, and big ones (waystones, caravans, respawning) jump straight there.
- Because your character now travels exactly the way it faces, it no longer looks like it's running slightly sideways while you turn.

## 0.28.1 — Bring Hearthwild saves across (fix)

- **Fix** (HW-150): on some Macs the first launch as Wayhallow started with an empty world, because a Wayhallow folder already existed and the app took that to mean the move was done. It now checks for a world instead: if the Wayhallow folder has none, your Hearthwild world, accounts, characters and settings are copied in. A world already in the Wayhallow folder is never replaced, and the Hearthwild folder stays as a backup.
- Desktop sign-ins don't carry over (the system keeps them per app name): sign in once with your usual account name and password.

## 0.28.0 — Sound (Sprint 18)

- **Wayhallow has sound** (HW-148). Until now the game was silent.
  - **Music** is composed by the game as you play. Every zone has its own mood (the Stillwood bright and warm, Frostmere cold and spacious, the Emberwaste dark), dungeons and raids sound darker, and a drumbeat rises when you're in combat. Moving between zones crossfades the music.
  - **Ambient sound** for each place: birdsong in the woods and downs, wind on the peaks and dunes, crickets and frogs in the marsh, a rumble near the lava, dripping water underground.
  - **Sound effects** for your swings and spells, being hit, a creature falling, gold and loot, quests, levelling up, achievements, boss warnings and death.
  - **Volume, music, ambient sound and effects** each have a slider in the game menu (**Esc**). Sound starts with your first click or key press.
  - Every sound is made in code; there are no recordings or licensed assets.
- **Fix** (HW-149): the character-name field's check works again in current browsers.
- **Press kit:** a 70-second sound sample, and the trailer now uses the game's own music.
- A hundred and forty-eight checks, including new tests for the music (every note in its key, repeatable seeds), the effects and the volume settings.

## 0.27.0 — Wayhallow (Sprint 17)

- **Hearthwild is now Wayhallow** (HW-143). Another game already uses the old name, so the game has a new one before it goes on sale. You'll see it on the opening screen, in the window and app names, the downloads (`Wayhallow-…` and `Wayhallow-Free-…`), the Server Manager, the docs, the press kit and the trailer.
- **Nothing is lost:** the first time the desktop app starts as Wayhallow, it copies your Hearthwild world, Server Manager settings and sign-ins, and keeps the old folder as a backup. Browser sign-ins, Docker worlds (the `hearthwild-data` volume) and `HEARTHWILD_*` settings carry on; new `WAYHALLOW_*` settings work too. On a Mac, Wayhallow installs beside the old Hearthwild app, which you can delete afterwards.
- **For contributors:** the trailer can be rebuilt from the press-kit screenshots with `tools/trailer/assemble.sh`.
- A hundred and forty-three checks, including new tests for the folder migration and the old settings.

## 0.26.0 — The Free Edition (Sprint 16)

- **The free edition** (HW-137) replaces the demo. It now covers the Stillwood **and the Amber Downs**, up to **level 10**, so your first talent and your first mount arrive before the cap. It includes the Hollow Crypt and the Barrow of Harrow Hill (on foot or through the Dungeon Finder), caravans between Wayfarer’s Camp and Harrowford, every quest that can be finished there, and all four professions up to skill 50. You can join any guild; founding one is part of the full game. Your demo characters carry on.
- **License:** Hearthwild's code is now under the **MIT License** (#30). The README, contributing guide, terms, opening screen and `package.json` now say so. Releases up to 0.25.1 keep the AGPL.
- **For contributors** (HW-145): CI now tests on Node 22 and Node 26.
- **Business notes:** the editions decisions and a preliminary trademark check are in `docs/business/`.
- A hundred and forty-one checks, including new tests for the free edition's borders, caravans, dungeons, quests, profession cap and guild rules.

## 0.25.1 — Demo polish (Sprint 15)

- **The demo's quest log** (HW-134) now offers only the Stillwood's quests: *A thorn in the wood*, *A remedy for the grove* and the Hollow Crypt. Quests from other zones belong to the full game.
- **Release fix** (HW-135): v0.24.0 was never published. #20 and #22 merged together, and the catch-up job built 0.24.0 with the new workflow, which tried to package a demo that 0.24.0 can't build. The workflow now builds the demo only for versions that support it.
- **Privacy policy and terms** (HW-126): [PRIVACY.md](PRIVACY.md) says exactly what a Hearthwild server stores (a username, a hashed password, your characters and letters) and what it doesn't (no email, chat logs, saved IP addresses or tracking). [TERMS.md](TERMS.md) sets the rules for play. Both are linked from the opening screen. They're drafts, to be reviewed before any paid or hosted service.
- **Trailer and press kit** (HW-123): a gameplay trailer, screenshots of every zone, dungeon and raid, the wordmark, and ready-to-use descriptions in [`docs/press/`](docs/press/README.md).
- **Free and paid editions** (HW-121): a proposal for a limited free edition and a more polished paid one, in [`docs/business/editions.md`](docs/business/editions.md).
- **A new README** (HW-133) describes the game as it is today: zones, dungeons, raids, professions, controls, and hosting with the app, Docker or source.

## 0.25.0 — Try Before You Buy (Sprint 15)

- **A free demo** (HW-122): every release now also includes **Hearthwild Demo** for macOS, Windows and Linux. It covers the whole Stillwood and the Hollow Crypt, up to level 6, and installs alongside the full game with its own save. A banner links to the full game. Anyone hosting a server can also run it as a demo with `HEARTHWILD_DEMO=1`.
- **For hosts and contributors** (HW-131): run a server for your home network with `docker compose up -d --build`. The project now has CI on every change (tests plus a Docker build), CodeQL security scanning, README badges, and AGENTS, SPRINTS, BACKLOG and RELEASES guides at the top level.
- A hundred and thirty-nine checks, including new tests for the demo's level cap, its borders and the server's demo setting.

## 0.24.0 — The Molten Crown (Sprint 14)

- **A second raid** (HW-108): **The Molten Crown**, beneath the Emberwaste, for groups of up to ten at level 28 and up. Flamewarden Oriel waits at the door with the raid's quest, and the Dungeon Finder can fill it.
  - Fight down from the Caldera gate to the Molten Throne past three bosses: **Emberjaw the Furnace-Warden**, **Cindra the Flame-Speaker** and **Vulcaris, the Molten King**. Each has attacks to dodge, a cast to interrupt or heal through, reinforcements, and an enrage timer.
  - Each boss drops one of three Epics of its own: nine new raid Epics.
- **New achievement:** **Unbroken** (title *the Unbroken*) for defeating the final boss of both raids.
- A hundred and thirty-six checks, including new tests that cover every raid, keep dungeon doors and instance spaces apart, and run the Molten Crown through to Unbroken.

## 0.23.0 — Deeds and Titles (Sprint 13)

- **Achievements** (HW-111): 24 to earn across Adventure, Dungeons & Raids, Exploration, Professions and Social: reach level 30, clear every dungeon, bring down the world boss, discover every zone, master a profession, make a trade, and more. Open them with **Y** (or **Achievements** in the menu) to see your progress, the date you earned each one, and your points. Characters made before this release earn the ones they already qualify for.
- **Titles:** nine achievements unlock a title, such as *the Wayfarer*, *the Delver* or *Colossus-Slayer*. Choose one in the Achievements window and it shows on your nameplate for everyone to see.
- **Trading fix** (HW-117): while you're trading, other windows no longer open over the trade window, and opening one no longer cancels the trade. Escape or **Cancel** still ends it.
- A hundred and thirty-four checks, including new tests for earning achievements, titles, and the new counters.

## 0.22.0 — Hands and Hammers (Sprint 12)

- **Mining and blacksmithing** (HW-107): Smith Bran Hollis at Wayfarer’s Camp teaches both, free.
  - **Ore:** six ores, each in its own zones: Copper (Amber Downs, Saltreed Marsh), Iron (Frostmere Vale, Greyspire Crags), and Emberite, Duskiron, Sunsteel and Starmetal in the Outer Ring. Look for rocks with glinting veins, or turn on **Herbs & ore** on the map (M).
  - **Forging:** open Professions (K) to forge a Rare weapon or chest piece from each ore, levels 6 to 30. Mining and Blacksmithing both improve as you use them.
- **A world boss** (HW-112): **Gharrowmaw, the Wandering Colossus** roams the Outer Ring. Everyone is told when it wakes, and it shows on the map with its health. In a fight it stomps the ground: get out of the red ring. Everyone who helps bring it down earns their own Epic and 220 gold. It wakes again 45 minutes after it falls.
- **Trading** (HW-116): right-click a player and choose **Trade**, or type `/trade Name`. Each of you puts up to six items and some gold on the table; nothing changes hands until both confirm, and changing an offer clears both confirmations. Worn gear and boss treasure can’t be traded.
- **Hearthwild is now free software** under the GNU AGPL v3 or later (HW-114). See `LICENSE`. The opening screen links to the source code, and contributions are welcome under the same terms (see `CONTRIBUTING.md`). This was decided in Sprint 11 but missed that release.
- A hundred and thirty-one checks, including new tests for ore veins, mining, forging, the world boss and trading.

## 0.21.0 — Letters and Talents (Sprint 11)

- **Mail** (HW-106): every provisioner now keeps a mailbox. Talk to one and open the **Mailbox** tab to:
  - read your letters and take the gold and items attached;
  - send a letter, gold and one item to any character by name, for 1 gold postage.

  Friends are told at once when mail arrives, and an on-screen notice shows unread letters until you read them. Treasure from dungeon and raid bosses stays with whoever won it, and worn gear must come off before it can be sent. Mail is saved with the world.
- **Talents** (HW-109): at levels 10, 20 and 30, every class chooses one of two talents in the spellbook (**P**). For example, a warrior picks between more health or more damage, then armor or harder-hitting finishers, then a longer Thunder slam stun or more of both. Talents change stats or specific abilities, and the spellbook and hotbar show the new numbers. **Forget talents** (5 gold per level) to choose again.
- The Hollow Crypt's Epics now count as boss treasure, like every other dungeon's.
- The backlog now has a **Monetization** epic (HW-120 to HW-130), planned behind game development.
- A hundred and twenty-three checks, including new tests for talents (choosing, stats, abilities, healing, forgetting) and mail (sending, mailboxes, taking, deleting, boss treasure, saving).

## 0.20.0 — Open doors (Sprint 10)

- **Host tools in the Server Manager** (HW-103):
  - **Announcements** to everyone online, shown in chat as *[Server]*.
  - **Kick:** a player is sent back to their character list with a note saying why, and can come straight back in.
  - **Ban:** an account (all its characters), with an optional reason. A banned account is signed out at once and can't sign back in until you **Lift ban**. Bans are saved with the world.
  - **Password resets** for any account; the player is signed out everywhere.
  - Every action is recorded in the Activity log.
- **Contributing** (HW-115): [`CONTRIBUTING.md`](CONTRIBUTING.md) covers the ground rules, setup, the flow from issue to release, the Definition of Done and the house style. Also new: a [Code of Conduct](CODE_OF_CONDUCT.md), a [security policy](SECURITY.md) with private reporting, and issue templates for bugs and ideas.
- **No more missing releases** (HW-101): after each release, the workflow also releases any version a merge skipped (as happened with 0.13.0 and 0.17.0 when stacked pull requests were merged together).
- **Simpler client files** (HW-102): every file in `public/` is served automatically and safely, with no hand-kept list to update.
- A hundred and eighteen checks, including new tests for the host tools and for serving files safely.

## 0.19.0 — Server Manager (Sprint 9)

- **Server Manager** (HW-090): a friendly window in the desktop app for running the server. Open **Server → Server Manager…** (⇧⌘M or Ctrl+Shift+M). It shows:
  - whether the server is running, and for how long;
  - the players online, with level, class and where they are;
  - Start, Stop and Restart buttons (the game window reconnects by itself);
  - an activity log of starts and stops, players joining and leaving, and errors.
- **Easy sharing setup** (HW-091): turn on **Share with my network**, choose the port and an HTTPS certificate and key with file pickers, and set guild charter signatures.
  - Settings are checked before saving and take effect on restart.
  - The window shows the address to give friends, with a Copy button, and explains why sign-in needs HTTPS.
  - If the port is taken, the game keeps running privately and the window says why.
- **Save tools:** open the save folder, or back up the world now to a timestamped file.
- **Agile process** (HW-092, HW-093):
  - [`docs/agile/`](docs/agile/README.md) documents the process: roles, one-week sprints, ceremonies, the Definition of Ready and the Definition of Done.
  - The prioritized [backlog](BACKLOG.md) lives there, with one file per sprint (Sprints 1–8 reconstructed from 0.11–0.18).
  - A pull request template asks for story IDs and the Definition of Done.
- A hundred and thirteen checks, including new tests for the server settings and for the Server Manager refusing requests from anywhere but its own window.

## 0.18.0 — Raids: The Sundered Spire

**The first raid, for ten adventurers at level 30.** The Sundered Spire stands in the far north-east of Starfall Reach. Inside, three bosses wait in turn, each with its own fight and its own Epics.

- **Grimward the Gatekeeper** stomps the ground around him (*Warden’s Stomp*), brings down *Falling Masonry* on four of you at once, and calls Spire wardens to hold the gate.
- **Seraphel the Lightbinder** rains *Lightfall* on five of you, channels *Binding Light* (interrupt it!), and erupts in a *Prism Burst*. At 40% her light-bound acolytes join the fight.
- **Nythera, Heart of the Void** opens *Void Rifts* under the raid, pulls everything in with *Collapse Inward*, and channels *Unmaking*. She calls void spawn at half health, and she enrages after seven minutes.
- **Raid groups:** a group leader can type **/raid** to turn a group into a raid of up to ten. Raids need a group, and level 28 or higher to enter. Boss health and damage scale with the number of raiders.
- **Raid loot:** each boss drops one of its own three Epics for every raider, and they're stronger than any dungeon's. Bosses also drop 150 gold each.
- **Quest:** Archon Maelis at the Spire's door gives a quest to close the Heart of the Void.
- **The Dungeon Finder fills raids:** queue for the Spire, and the Finder builds a raid of two tanks, two healers and six damage dealers. After three minutes in the queue, five with a tank and a healer is enough. Finder raids get the Finder satchel too.
- **Under the hood:** dungeons can now hold several bosses, each fighting, resetting and dropping loot on its own. Only the final boss clears the instance and completes its quest.
- The death message now says "the entrance" instead of "the crypt entrance" in every dungeon.
- A hundred and ten checks, including new tests for the raid's bosses and loot, raid groups, entry rules, separate boss fights, clearing, and Finder raids.

## 0.17.0 — Herbs of the Wide World

- **Nine herbs, one native to every zone:** Starleaf (Stillwood), Amberroot (Amber Downs), Bog myrtle (Saltreed Marsh), Frostbloom (Frostmere Vale), Stonemoss (Greyspire Crags), Emberthorn (Emberwaste), Gloamcap (Gloamwood), Sunpetal (Sunscar Dunes) and Starglass lily (Starfall Reach). Each has its own colours and glow.
- **464 herb patches across the whole world**, up from 32. Starleaf also grows throughout the Downs and the Marsh. Wild patches regrow near where they were picked.
- **Anyone can gather any herb.** Herbalists improve with every pick and, as their skill rises, often find a second sprig.
- **The herb finder:**
  - Open the map (**M**) and press **Herbs** to see every patch ready to pick in the zone, or across the whole world.
  - The legend lists each herb with a count; click one to show only that herb.
  - On a zone map, click a patch to mark it as a waypoint.
  - Nearby herbs always show on the minimap in their own colours.
- **Eight new alchemy recipes** use the new herbs, from Amberroot tonic (Alchemy 12, restores 150) to Starlight elixir (Alchemy 80, restores 480).
- **Herbs sell at merchants**, from 1 gold (Starleaf) to 9 gold (Starglass lily) each. The herb pouch holds up to 99 of each herb.
- A hundred and six checks, including new tests for herb placement in every zone, gathering, the herbalist's bonus, selling, brewing and the herb finder.

## 0.16.0 — The Dungeon Finder

With nine dungeons across the world, there's now a Dungeon Finder to put groups together.

- **Open it with O** (or the *Dungeon Finder* menu button). Pick your role — **Tank** (warriors), **Healer** (druids) or **Damage** (everyone) — and tick the dungeons you want. You can queue for any dungeon from one level below its first creatures.
- **Queue alone or as a group.** A group leader queues the whole group, and each member keeps the role they picked. A group can't bring two tanks or two healers.
- **Matching:** the Finder builds groups of one tank, one healer and three damage dealers from your faction, oldest in the queue first. After 90 seconds in the queue, a tank, a healer and one more is enough.
- **Ready check:** when a group is found, everyone sees who's in it and has 40 seconds to accept. Anyone who declines or doesn't answer leaves the queue; everyone else keeps their place.
- **Straight in:** when all accept, you're formed into a group led by the tank and carried into a fresh copy of the dungeon. Walking out through the portal, or leaving the group, takes you back to where you queued. Released spirits still return to the dungeon door so they can run back in.
- **Finder satchel:** killing the boss with a Finder group pays each member a bonus of gold and experience that grows with the dungeon's level.
- While you wait, a small banner under the minimap shows your time in the queue.
- Names of adventurers standing right beside the camera now fade out instead of filling the screen.
- A hundred and three checks, including new tests for matching, the ready check, declining and timing out, smaller groups after a long wait, group queues, role and level rules, the satchel, and returning home.

## 0.15.0 — Rank II

New rewards for levels 21–30: each class sharpens five of its abilities to **Rank II**, one each at levels 22, 24, 26, 28 and 30.

| Class | 22 | 24 | 26 | 28 | 30 |
|---|---|---|---|---|---|
| Warrior | Crushing blow | Earthbreaker | Rally | Thunder slam | Titan’s strike |
| Warlock | Cinder bolt | Wither | Siphon | Dread wave | Cataclysm |
| Druid | Mending | Thorn bolt | Wild bloom | Sunlance | Verdant tide |
| Rogue | Venom edge | Bleeding gash | Recuperate | Shadow flurry | Heartseeker |

- Each rank makes the ability stronger: more damage or healing, a longer stun, or a shorter cooldown, cast or cost.
- The spellbook (**P**) lists every ability's rank and when it arrives, with the new numbers. Reached ranks show in gold.
- Levelling up names the ability that ranked up, and chat shows exactly what changed.
- Hotbar tooltips and cooldowns use the ranked numbers.
- Ninety-eight checks, including new tests that every class gets five ranks, every rank is an improvement, and a ranked ability hits harder in play.

## 0.14.0 — The Outer Ring

**The world doubles in size, to about 4 km across.** Beyond the first four zones lies the Outer Ring: four new zones for levels 20–30, each with its own town, people, quests, creatures, gear and dungeon.

- **The Emberwaste** (north-west, levels 20–23): grey ash flats under black ridges, with glowing lava pools that burn anyone who wades in. The forge-town of **Cinderhold** stands at the end of the road from Cragmoor Hold. Cinder hounds, Emberbacks, Cinderhold reavers and Ashbound zealots roam the waste.
- **Gloamwood** (south-west, levels 22–25): an old, dark forest of twisted trees, giant mushrooms and the bog of Murkmere, around the lantern-lit village of **Duskhollow**. Gloam stalkers, Duskfangs, Thornweavers and Hollow wardens hunt here.
- **The Sunscar Dunes** (south-east, levels 24–27): wind-combed dunes, glaring light and the Oasis of Sunmere, beside the town of **Sunmere**. Watch for Dune jackals, Sunscale prowlers, Sandreavers and Dune mystics.
- **Starfall Reach** (north-east, levels 27–30): high meadows tinged violet, strewn with glowing starstone crystals and the Starglass Tarn, around **Starfall Rest**. Star lynxes, Voidmaws, Astral seekers and Starfall sentinels roam the Reach.
- **Each zone has its own light and air**: ash haze, forest gloom, desert glare or starlight, blending as you cross the borders.
- **Four new dungeons**, each with its own look and a boss fight with two or three mechanics:
  - **The Cinderforge** (levels 22–24): **Forgelord Ashkar** unleashes *Molten Burst* and *Slag Rain*, and calls forge hounds.
  - **Thornheart Hollow** (levels 24–26): **Morwen the Briar Queen** grows *Grasping Roots* and channels *Sap the Living*.
  - **Tomb of the Sun-King** (levels 26–28): **Sun-King Azhar** casts *Solar Flare*, *Sandstorm* and the long *Judgement of the Sun*.
  - **The Shattered Observatory** (levels 29–31): **Astromancer Velia** calls *Starfall*, opens a *Gravity Well* and channels *Collapse*.
- **Characters grow to level 30.**
- **24 new gear items** (an Uncommon and a Rare weapon, chest piece and charm for each zone) and **12 new Epics** from the new bosses.
- **21 new quests:** four quest givers in each new town (zone hunts, collection quests, chains), courier runs that carry you from Cragmoor Hold around the Outer Ring to Starfall Rest, and a boss quest at each dungeon door.
- **New roads:** one from Cragmoor Hold to Cinderhold, another from Cragmoor Hold to Duskhollow, one from Reedwatch to Sunmere and one from Harrowford to Starfall Rest, plus an outer ring road joining the four new towns. Caravans run to every new town, and Cinderhold has a stablemaster.
- About 440 new creatures. Thanks to 0.13's sleeping creatures, the server still spends under a millisecond per update with 670 creatures and 20 players.
- The world map shows the whole Outer Ring, and each new zone has its own zone map.
- Ninety-six checks, including new tests for the Outer Ring's zones, towns, dungeons, gear, creature levels, roads, quest chains, the level-30 cap and lava.

## 0.13.0 — Room to Grow

Groundwork so the world can keep getting bigger without slowing down.

- **Zone maps.** **M** now opens a map of the zone you're in, with its town, houses, lakes, dungeon (and its levels) and quest givers. Switch to **World** for the whole world, and click any zone there to open its map. Zone maps are painted in finer detail than the world map, and the minimap uses the sharper painting too.
- **Smoother maps.** Maps are painted a few milliseconds at a time in the background, so they never stall the game.
- **Smaller, faster updates.** The server now sends each player only what's around them: creatures, herbs and loot within 200 m, and other adventurers within 160 m. Before, other adventurers vanished beyond 40 m. Content that never changes (shop, quests, classes, abilities, people) is sent once instead of several times a second, so updates are 50–85% smaller.
- **Sleeping creatures.** Creatures with nobody within 230 m stop wandering until someone arrives. Fights, effects over time and respawns carry on as before. The server's work no longer grows with the size of the world, only with where players are.
- Ninety checks, including new tests for nearby-only updates, content sent once, sleeping creatures and zone map views.

## 0.12.0 — Dungeons of the Wider World

- **A dungeon in every zone**, each with its own layout, look and boss. A watcher stands at every door with a quest to bring the boss down, and each dungeon has its own creatures. Like the Hollow Crypt, every group (or solo adventurer) gets a private copy, and health scales with group size.
  - **The Barrow of Harrow Hill** (Amber Downs, levels 9–11): a bandit hideout dug into an old barrow, with earthen floors and warm torchlight. **Gorran Blackhook** spins his *Whirling Hook* around him (step away), scatters *Caltrops* and calls his cutthroats at half health.
  - **The Drowned Chapel** (Saltreed Marsh, levels 12–14): a sunken chapel under murky water. **Mother Sallow** raises *Bog Mire* under your feet, channels an interruptible *Drowning Hex* that heals her, and calls lurkers from the deep.
  - **Glassmere Depths** (Frostmere Vale, levels 15–17): ice caverns beneath the frozen lake. **Hrimgar the Frostbound** unleashes *Frost Nova* around himself and rains *Ice Shards*, and the pale wolves answer his call.
  - **The Hollow Peak** (Greyspire Crags, levels 19–21): the hollowed heart of the mountain, lit by ember-glow. **Stonecaller Varkesh** brings down *Rockfall* in threes and channels an interruptible *Mountain’s Wrath*, and her guards hold the summit.
  - Every boss enrages if the fight drags on, and resets on a wipe.
- **12 new Epic items**: three from each boss (weapon, chest and charm), such as *Blackhook’s cleaver*, *Vestments of the Drowned*, *Shard of the Frozen Heart* and *Varkesh’s runeblade*.
- Dungeon entrances appear on the world map, and the minimap shows each dungeon’s rooms inside.
- Boss nameplates are wider, so long names fit.
- Under the hood, bosses are described as data (ground circles, area blasts, interruptible channels, adds and enrage), so new dungeons are quick to add. The Hollow Crypt plays exactly as before.
- Eighty-five checks, including new tests for every dungeon’s door, layout, levels, boss mechanics, loot and quest.

## 0.11.0 — Roads and Riches

- **Gear for every zone.** Each new zone drops its own Uncommon and Rare weapon, chest piece and charm, 24 new items in all, from the *Harrowford militia sword* to the *Eye of the Tarn*. Gear now has a level requirement, and creatures drop gear close to their own level, so every few levels brings an upgrade. Zone gear sells to merchants but isn’t in their shops.
- **Abilities up to level 20.** Every class learns four more abilities at levels 6, 10, 14 and 18, on action bar keys **9, 0, - and =**, each with new artwork. They bring three new effects:
  - **Shields** absorb damage: *Shield wall*, *Bone ward*, *Oakhide*, *Smoke veil*.
  - **Damage over time:** *Wither* and *Bleeding gash* keep hurting after the hit, even if you fall.
  - **Stuns** freeze a creature and break its spell: *Thunder slam*, *Paralysing hex*, *Thornsnare*, *Hilt strike*. Bosses are immune.
  - And big finishers: *Cleaving sweep*, *Titan’s strike*, *Cataclysm*, *Sunlance*, *Verdant tide*, *Heartseeker*.
- **Four quest givers in every town, with 16 quests in all.** As well as each town’s zone hunt, there are collection quests (seed grain, bog-oak idols, wolf pelts, runestones…), hunts for particular creatures, and quest chains that unlock as you go. Courier quests send you down the road to the next town to deliver a letter, report or map. Quests you can’t take yet (an earlier step, or your level) show why.
- **Riding.** Stablemasters at Wayfarer’s Camp and Harrowford teach riding from level 10 for 50 gold. Press **U** (or the Mount button) to ride a great amber fox at 60% more speed. You dismount when you fight, take a hit or go underground.
- **Caravans.** A caravan master at the camp and in every town will carry you along the roads to any town you’ve already discovered, for a small fare. Creatures leave caravan passengers alone.
- **Waystone.** Talk to any provisioner to make their town your home. Press **H** (or the Waystone button) to return home after a 10-second channel. Moving or taking a hit breaks it, and it recharges over 15 minutes.
- Eighty-two checks, including six new tests for gear tiers, abilities and their effects, quest chains and deliveries, riding, caravans and the waystone.

## 0.10.2 — Facing forward

- **Characters no longer run sideways.** The character models were turned a quarter turn away from the direction they moved, so your hero (and NPCs and humanoid enemies) ran with their body side-on. Running forward now shows your character’s back, strafing leans the body toward the direction of travel, and enemies face you as they charge.

## 0.10.1 — Random loot and no Documents prompt

- **Loot is random again.** Each kill rolls its own drop: often just coin, sometimes an Uncommon item, now and then a Rare, and occasionally a draught, bread or water. Gold now scales with the creature’s level. (Before, the item was picked by your total kill count, so after five kills every drop was the same.)
- **The Mac app no longer asks to access your Documents folder.** It only uses its own save folder, or a development copy in `~/Sources`. It never looks in Documents, Desktop or Downloads, even if an older version saved a location there.
- Seventy-six checks, including a new test that kills vary their loot.

## 0.10.0 — The Wider World

- **The world is now about two kilometres across**, up from 160 metres. Running from Wayfarer’s Camp to the edge of the world takes three to four minutes, and a mountain wall rings it all.
- **Four new zones surround the Stillwood**, each with its own landscape, creatures and level range:
  - **The Amber Downs** (east, levels 6–10): golden rolling grassland and Miller’s Pond. Gorsefield hounds, Bristlebacks, Harrow bandits and Downs poachers.
  - **Saltreed Marsh** (south, levels 9–13): flat bog, reed-lined Blackwater Pools and twisted trees. Bog lurkers, Reedfangs, Mire cultists and Mire witches.
  - **Frostmere Vale** (north, levels 12–16): snowy hills, pine forest and the frozen Glassmere. Rime wolves, Frostfang alphas and Hollowfrost reavers.
  - **Greyspire Crags** (west, levels 15–20): rocky ridges, boulder fields and Greyspire Tarn. Crag stalkers, Greyspire brigands and Stonecallers.
  - The Stillwood itself now reaches out to about 250 metres, with tougher creatures (levels 5–6) in its outer woods.
- **Four towns**, built from timber-framed and stone houses: **Harrowford**, **Reedwatch**, **Hollowfrost Lodge** and **Cragmoor Hold**. Each has a provisioner, a quest giver, a market corner, lamp-lit streets and a graveyard shrine. Towns are sanctuaries: creatures won’t follow you in, and you heal faster there. You can’t walk through the houses.
- **Roads** run from Wayfarer’s Camp to every town, and a ring road links the towns to each other.
- **When you die, your spirit returns to the nearest graveyard**: the camp or a town.
- **New quests:** *Trouble on the Downs*, *Fog over the Pools*, *The Pale Hunt* and *Brigands of Greyspire*. Each asks you to defeat eight creatures of its zone.
- **Exploration:** the first time you reach a new zone, town or lake you gain experience, and a “Discovered” message appears.
- **Maps:** the world map shows the whole world, with its zones, level ranges, roads, towns and lakes. The minimap now shows roads and houses around you.
- **Zone banners** show the zone you’re entering, and mark towns as sanctuaries.
- The terrain streams in around you as you travel, with finer detail up close. Lower graphics quality loads less of it.
- Seventy-five checks, including new tests for zones, creature levels, house collisions, graveyards, town quests and exploration.

## 0.9.0 — Guilds

- **Found a guild.** Registrar Corwin Hale, beside the campfire at Wayfarer’s Camp, sells a guild charter for 10 gold. Name your guild, ask two adventurers of your faction to sign it (click them and choose *Ask to sign charter*), then bring it back to found the guild. You become its Guild Master and the signers become Members.
- **Ranks:** Guild Master, Officer, Member and Initiate.
  - Officers and the Guild Master invite new members (who start as Initiates), promote, demote and remove lower ranks, and set the message of the day.
  - Only the Guild Master can pass on leadership (*Make GM*) or disband the guild.
  - If the Guild Master leaves, the highest-ranked, longest-serving member takes over automatically. When the last member leaves, the guild disbands.
- **Guild window (J, or the Guild button):** roster with level, class, rank, location and online status; the message of the day; invitations; and member management.
- **Guild chat** with `/g`, and **officer chat** with `/o`. Both are also in the chat channel menu. Commands: `/ginvite`, `/gpromote`, `/gdemote`, `/gkick`, `/gleader`, `/gmotd`, `/gquit`, `/groster`.
- Your guild’s name appears in angle brackets under your name for everyone nearby. Members see the message of the day and a note when guildmates come online.
- Guilds are saved with the world and survive restarts. Server hosts can change the number of charter signatures with `HEARTHWILD_CHARTER_SIGNATURES`.
- Builds for macOS (Apple Silicon and Intel), Windows and Linux.
- Seventy checks.

## 0.8.0 — Groups and the Hollow Crypt

- **Groups of up to five.** Click another adventurer and choose *Invite to group*, or type `/invite Name`. The invitee gets an Accept/Decline popup. Party frames appear under your portrait. The leader can `/kick` and `/promote`; anyone can `/leave`. Party chat with `/p`. Groups are same-faction only.
- **Shared credit.** Group members within 40 paces share kill experience (with a 25% group bonus) and quest credit, and each gets their own loot roll.
- **The Hollow Crypt, an instanced dungeon.** Scout Haldren, beside the sealed door in Amberwatch Ruins, gives the quest *Ashes beneath Amberwatch*. Each group (or solo adventurer) gets its own copy of the crypt: an entry hall, passages, a ruined chapel, an ossuary and the Warden's Sanctum, built from the CC0 KayKit Dungeon pack with flickering torchlight.
  - Linked trash packs: pull one and its friends come too.
  - **Boss: Vorlath the Ashen Warden.** Move out of the red Ashfall circles, interrupt *Soul Drain* (it heals him), and deal with the acolytes he calls at half health. He enrages after four minutes. A wipe resets the fight. He drops Epic loot: the Ashbound greatblade, Mantle of the Ashen Warden or Ember of Vorlath.
  - Health scales with group size, so the crypt can be explored solo, but the boss is meant for a group.
  - Interrupt abilities: Crushing Blow, Soul Scorch, Feral Rake and Venom Edge also interrupt enemy casts. The target frame shows a cast bar marked "interrupt!".
  - The minimap shows a dungeon map inside. Dying inside returns your spirit to the crypt entrance.
- Fixed: entering a new area could trip the request limiter and leave some models missing.
- Sixty-four checks.

## 0.7.1 — Classic MMO controls, food and drink

- Classic MMO movement: A/D and the arrow keys turn your character (the camera turns too), Q/E strafe, and holding the right mouse button makes A/D strafe while you face the camera’s direction. Interact moves from E to **F**; right-click still interacts.
- Food and drink: Torren sells Traveler’s bread (health) and Stillwood spring water (mana or energy). You sit while eating or drinking, and the amount refills over 18 seconds. Not usable in combat; moving, attacking or being hit stops it.
- Healing draughts and food now have proper icons and stack in one bag slot (20 per stack). Right-click any consumable in your bags to use it. Action-bar keys 6, 7 and 8 drink your best draught, eat and drink, with counts and the potion cooldown sweep.
- Every release now ships with a Mac installer.
- Fifty-eight checks.

## 0.7.0 — Realistic characters and a hand-made world

- **Characters:** heroes, NPCs and human enemies use realistic proportions, built from Quaternius's CC0 Universal Base Characters, Modular Fantasy Outfits and Universal Animation Library. Each is assembled at runtime from an outfit, head, hairstyle and held weapons on a shared skeleton.
  - Every class has a distinct look: crimson warriors with sword and shield, shadow-clad hooded rogues with twin daggers, moss-green druids with staves, and violet-hooded warlocks with wand and tome. Cloth colours come from a shader that shifts only the outfit's cloth.
  - Character creation now has a masculine or feminine body choice.
  - Animations include idle, jog, backpedal, strafe, jump, sword attacks, punches, spellcasting, hit reactions, death and talking idles for NPCs.
- **Enemies:** the Ashen are human raiders (cutthroats, raiders, stalkers and hexers) who hold Amberwatch Ruins, Moonwell Grove and the far reaches. Fox-bodied beasts are scaled to wolf size.
- **Nature:** the woods use the Stylized Nature MegaKit: five broadleaf trees, five pines, red-leaved twisted trees in Moonwell Grove, dead trees around Amberwatch Ruins, bushes, ferns, flowers, mushrooms, grass clumps and rocks. Instances are chunked so off-screen areas aren't drawn.
- **Camp:** Wayfarer’s Camp is furnished from the Fantasy Props and Medieval Village kits. Torren has a market cart and supplies, Mira a cauldron and potion table, and the Warden a weapon stand, training dummy and anvil. There are also benches round the fire, a wagon and a split-rail fence.
- **The 0.7 preview also included:** the repainted world (sky, clouds, water, mountains, lighting), the campfire, tents and banners, and green NPC names with titles.
- **Settings:** a new Graphics quality setting in the Escape menu. Low turns off shadows and thins the foliage for older computers.
- Fifty-four checks, with new tests for body type and creature placement.

## 0.6.0 — Classic MMO combat feel

- Combat follows familiar MMO conventions: a 1.5-second global cooldown (1 second for Rogues), auto-attack on weapon swing timers, Rage from swings and hits that fades out of combat, slower Mana regeneration for five seconds after spending, critical hits and heals, and out-of-combat health regeneration.
- Creatures have levels 1–5 by distance from camp, level-scaled health, damage, aggro radius and experience, and a threat table. They leash and evade home at 32 paces, and the camp sanctuary drops pursuit.
- Players can die, with a grey world and a Release Spirit prompt that returns them to camp.
- New interface: player, target and target-of-target frames; hostile name plates with level colouring; floating combat text; a cast bar; red error text; zone titles; a segmented XP bar; level-up banner; large ! and ? quest markers; red target ring; dying creatures topple; a hit-flinch.
- Controls: right-click to attack or interact, a 5 / ⚔ auto-attack slot, both mouse buttons to run, Space to jump, Num Lock or R for autorun, front-facing Tab targeting, and layered Escape. The action bar tints for out-of-range and low resource.
- Fifty-two checks, including nine new combat tests for the global cooldown, swing timers, threat, leashing and evading, death and release, sanctuary, level scaling and save hygiene.
- All code and art are original to Hearthwild; no game client data, assets or protocol is used.

## 0.5.0 — Trade, professions, wilderness and controls

- Torren and Mira buy and sell gear, draughts and herbs; per-character ten-item buyback, server-owned prices and proximity checks.
- Free Herbalism and Alchemy training from Mira, skill progression, two Starleaf healing recipes and usable draughts with a shared cooldown.
- Expanded 160×160 map with three wilderness landmarks, 32 scattered monster slots and 32 gathering patches. Monsters relocate on random 45–180 second timers, away from online players. Positions and schedules persist.
- Escape menu for character selection, logout, resume and native quit. Leaving clears movement/presence. Browser quit signs out.
- Orbit, follow-behind and first-person views; mouse tilt/zoom/sensitivity, camera-relative movement and attack-facing. V cycles views.
- Forty-three checks cover trade validation, crafting/consumption/persistence, random spawns, expanded movement, camera math and existing gameplay.

## 0.4.1 — Starleaf gathering and quest feedback

- Clicking a plant closes blocking panels, tolerates small hand motion and uses a larger picking target; overlapping name labels no longer steal physical plant clicks.
- Starleaf appears as a counted, searchable reagent stack in Bags and updates accepted-quest credit from the actual pouch count.
- Sixteen patches cover the playable map and relocate after random 30–90 second delays. Positions/timers persist; gathering never respawns a patch beside an online player.
- Quest givers show available/in-progress/ready markers; gold ? and Ready for turn-in text identify completed objectives. Map markers also show quest status.
- Five regression tests cover click picking, reagent display, resource distribution/timers, persistence and turn-in consumption.

## 0.4.0 — Accounts, equipment and desktop packaging

- Username/password accounts, persistent sessions, twelve-character rosters and offline owner password reset. First local account recovers legacy characters.
- Dedicated Character statistics/equipped-slot screen; Bags focuses on inventory and equipping.
- Responsive HUD layout with compact chat/objective drawers.
- Visible chest plates, capes, charms and upgraded weapon sizes; class headgear details.
- Apple Silicon Mac desktop app with bundled server/runtime, save import and save-folder access.
- Thirty tests cover account isolation/recovery and existing gameplay; no private saves in packages.

# Changes

## 0.3.0 — 2026-10-27

- Added a compact 12-slot painted-icon action bar, unit frames, minimap and micro-menu.
- Added searchable slot-based bags with item comparisons, a class spellbook and a linked map/quest journal.
- Slowed monster respawns to 90 seconds, deferred them near players and preserved dead timers across restart.
- Added original forest-beast models and character face/clothing details; final world-art quality remains unfinished.

## 0.2.0 — 2026-10-27

- Replaced the generic Strike control with four starter classes, numbered abilities, resources, XP/level growth and skill unlocks. Abilities approach into range when needed.
- Added two NPC conversations, explicit quest acceptance/turn-in and renewable local gathering objectives.
- Added personal loot chests, persistent bags, equipment slots and real stat bonuses.
- Added an initial environment/animation pass, combat feedback and tree camera occlusion checks.
- Migrated existing characters to Warrior while retaining saved character data. Existing automatic quest/gold behavior is replaced by NPC quests and collectible loot.
- Recorded dungeon, raid, boss and guild requirements as future dedicated milestones; they are not implemented yet.

## 0.1.0 — 2026-10-27

- Added an original shared forest zone with server-owned movement, enemies, combat, gold and a starter quest.
- Added nearby, faction and private whisper text chat, with server-enforced faction separation.
- Added character return keys and local saves, including recovery after server restarts.
- Added a browser client and opt-in trusted-LAN server hosting.
- Recorded the requirement for substantially improved graphics; current art remains placeholder geometry.
