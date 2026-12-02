# Sprint 18: Sound

- **Dates:** 2026-12-02 → 2026-12-09
- **Goal:** The first piece of the paid edition's polish: Wayhallow gets music, ambient sound and sound effects. Until now it was silent.
- **Planned release:** v0.28.0

| ID | Story | Points | Status |
|---|---|---|---|
| HW-148 | Music, ambient sound and sound effects, all generated in the browser | 8 | Done ([PR #33](https://github.com/drakeg/wayhallow/pull/33)) |
| HW-149 | Bug: the character-name field's validation pattern was invalid, so browsers ignored it | 1 | Done ([PR #33](https://github.com/drakeg/wayhallow/pull/33)) |
| HW-146 | Rename the repository to `drakeg/wayhallow` (PO approved 2026-12-02) | 1 | In review |

**Committed:** 9 points

## Acceptance criteria

**HW-148: Sound.** *As a player, I want the world to sound alive, so that exploring and fighting feel like an adventure.*
- **Original:** all sound is synthesized with the Web Audio API in `public/audio.js`. There are no recordings and no licensed assets.
- **Music:** generative, with its own key, mode, tempo and timbre in every zone (for example the Stillwood in D major, the Emberwaste in F Phrygian). Dungeons and raids get darker moods. Moving between zones crossfades the music, and a drum layer fades in during combat.
- **Ambience** per zone: wind (strong in Frostmere and the Crags), birds in the Stillwood and the Downs, crickets and frogs in the Marsh and Gloamwood, a rumble in the Emberwaste, shimmer in Starfall Reach, drips in dungeons.
- **Effects:** your swings and spells, being hit, a creature you hit falling, gold, loot, quest done, level up, achievements, boss warnings, and death.
- **Settings:** volume, music, ambient sound and effects sliders in the game menu (Esc), saved in the browser. Sound starts at the first click or key press, as browsers require.
- **Levels:** rendered offline in Chromium for six moods. Average loudness is −19 to −24 dB, with peaks well below clipping (−5 dB in the mixed sample).

## Progress log
- **2026-12-02:** built and tested. Composing is pure and seeded, so the tests check that every zone has a mood, every note is in its key, recordings repeat, effects follow the right events, and volume settings survive broken storage. The first offline render was far too quiet (about −36 dB); the levels were raised and re-measured.
- **2026-12-02:** in the real game, sound starts after the first key press (42 tones started within seconds) and the sliders appear in the menu. The same check found HW-149, now fixed.
- **2026-12-02:** a 70-second sound sample is in the press kit, and the trailer now uses the game's own music.
- **2026-12-02:** PR #33 merged. HW-146: links, badges, the desktop app's allowed links (old addresses still accepted) and the trailer's end card now use `drakeg/wayhallow`. The repository is renamed right after this PR merges, and GitHub redirects the old address.

## Review
*(At the end of the sprint.)*

## Retrospective
*(At the end of the sprint.)*
