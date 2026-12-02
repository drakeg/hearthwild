# Sprint 17: Wayhallow

- **Dates:** 2026-12-01 → 2026-12-08
- **Goal:** Rename the game from Hearthwild to **Wayhallow** before any paid launch, without anyone losing a world, a setting or a sign-in.
- **Planned release:** v0.27.0

| ID | Story | Points | Status |
|---|---|---|---|
| HW-143 | Rename the game to Wayhallow | 5 | Done |

**Committed:** 5 points

## Acceptance criteria

**HW-143: Wayhallow.** *As the Product Owner, I want the game to have a name that isn't already taken, so that it can be sold and protected.*
- **What players see:** the window and app names, opening screen, game menu, Server Manager, installers and download names (`Wayhallow-…`, `Wayhallow-Free-…`), release titles, docs, the press kit and the trailer all say Wayhallow.
- **What doesn't change:** internal identifiers that keep people signed in and their worlds found. These are browser storage keys, the session cookie, the save files' product tag and lock, the desktop app's sign-in storage, the Docker volume, and the old `HEARTHWILD_*` settings (the new `WAYHALLOW_*` settings take precedence). The repository's address stays the same for now (HW-146).
- **Desktop upgrade:** on its first launch, Wayhallow copies the Hearthwild app folder (world, settings, sign-ins) into its own, skipping stale locks, and leaves the old folder as a backup with a note. It runs once.
- **History:** the CHANGELOG and earlier sprint files keep the old name.

## Progress log
- **2026-12-01:** name chosen by the PO after a quick check of three candidates (Wayhallow, Mossborne, Thistlereach): none had an existing game, app or trademark.
- **2026-12-01:** renamed across 33 files, with internal identifiers protected. Tests cover the desktop migration (it copies the world, settings and sign-ins, skips locks, keeps a backup and runs once) and the old settings. 143 tests pass. The trailer, wordmark and title cards were rebuilt with `tools/trailer/assemble.sh` (61 seconds; the Sundered Spire shot was lost with the old workspace, so it was dropped).

## Review
- **2026-12-01:** PR #32 merged; v0.27.0 released as "Wayhallow 0.27.0" with `Wayhallow-…` and `Wayhallow-Free-…` downloads for every system. All 5 points done.

## Retrospective
- **Went well:** protecting internal identifiers and testing the folder migration kept the rename safe for existing players.
- **To improve:** a blanket find-and-replace also rewrote the old names inside the migration code. Review the diff for places where an old name must stay.
