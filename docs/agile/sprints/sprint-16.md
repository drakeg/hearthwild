# Sprint 16: The free edition

- **Dates:** 2026-12-01 → 2026-12-08
- **Goal:** Turn the demo into a free edition that gets players excited without letting them finish: levels 1–10, the first talent and the first mount. Record the editions decisions, check the trademark, and bring the docs in line with the MIT license.
- **Planned release:** v0.26.0

| ID | Story | Points | Status |
|---|---|---|---|
| HW-137 | Free edition: the Stillwood and the Amber Downs, levels 1–10, two dungeons, professions to 50, joining (not founding) guilds | 5 | Done |
| HW-121 | Record the editions decisions | 1 | Done |
| HW-142 | Preliminary trademark search for "Hearthwild" | 1 | Done |
| HW-144 | Bring docs and `package.json` in line with the MIT license (#30) | 1 | Done |
| HW-145 | CI: test on Node 22 and 26; setup-node v7 (replaces Renovate #24) | 1 | Done |

**Committed:** 9 points

## Acceptance criteria

**HW-137: Free edition.** *As a new player, I want a free edition long enough to fall for the game, so that I want the rest of it.*
- **Zones:** the Stillwood and the Amber Downs. Walking toward any other zone stops at the border, with a message saying what's included.
- **Levels:** capped at 10, so the first talent (level 10) and riding (level 10) both arrive before the cap.
- **Dungeons:** the Hollow Crypt and the Barrow of Harrow Hill, in person or through the Dungeon Finder. No raids, and no world boss.
- **Caravans:** between Wayfarer’s Camp and Harrowford only.
- **Quests:** every quest whose giver, and anyone it sends you to, is in the free zones. The letter to Reedwatch is left out because it can't be delivered.
- **Professions:** all four, up to skill 50.
- **Guilds:** free players can join any guild; founding one is part of the full game.
- **The switch** is the same (`HEARTHWILD_DEMO=1`, and the "Hearthwild Demo" desktop build), so existing demo saves carry on. The banner reads "Free edition · the Stillwood and the Amber Downs, up to level 10".

## Progress log
- **2026-12-01:** merged Renovate #25 (Node 26) and #26 (CodeQL v4). Closed #24 (setup-node v7) because it conflicted with #25; its change is in this sprint (HW-145). All releases through v0.25.1 are published.
- **2026-12-01:** PO decisions on editions recorded in [editions.md](../../business/editions.md). Free scope: levels 1–10.
- **2026-12-01:** trademark search ([trademark.md](../../business/trademark.md)): **another game called *Hearthwild* is on Steam** (app 4760320, MONKE), and Blizzard's HEARTHSTONE is a famous mark in the same field. Recommend renaming before any paid launch (HW-143, waiting on the PO).
- **2026-12-01:** HW-137 built. Tests caught a crash: the caravan message read the free-edition settings in the full game too. Fixed. 141 tests pass.

## Review
- **2026-12-01:** PR #31 merged; v0.26.0 released (9 downloads). All 9 points done. The PO also asked for the PRs to be merged directly from now on, and picked a new name, Wayhallow (Sprint 17).

## Retrospective
- **Went well:** the tests caught a crash in the full game that only the free-edition change could cause (a message reading free-edition settings).
- **To improve:** the trailer's source captures were lost when the workspace was reset. The trailer tools now live in `tools/trailer/` and build from the screenshots in the repo.
