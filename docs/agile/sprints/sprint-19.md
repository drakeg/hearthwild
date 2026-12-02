# Sprint 19: Polish, part 2 (light and sky)

- **Dates:** 2026-12-02 → 2026-12-09
- **Goal:** The world feels alive through the day: a real sky, a sun that moves, dawn, dusk and moonlit nights.
- **Release:** v0.29.0

| ID | Story | Points | Status |
|---|---|---|---|
| HW-152 | Sky dome and a shared day and night cycle | 5 | Done |
| HW-110 | New beast models to replace the recoloured foxes | 5 | Blocked: the model sites can't be reached from the build machine; needs the Product Owner to supply the CC0 packs, or a decision to build original creatures in code |
| HW-153 | Flaky test: "lava burns anyone who wades into the Cinder Pools" fails now and then | 1 | Backlog |

## Acceptance criteria

**HW-152: Day and night.** *As a player, I want the sky and light to change through the day, so that the world feels alive.*
- A day lasts 48 minutes and follows the server's clock, so everyone in a world sees the same time of day.
- A sky dome blends from the horizon (matched to the fog, so the land fades into it) to a deeper colour overhead, with a sun disc and glow by day, and a moon and stars by night.
- The sun rises in the east and sets in the west; at night the moon lights the world from the other side, so shadows still fall. Nights are dark blue but playable.
- Each zone keeps its own air (ash in the Emberwaste, gloom in the Gloamwood, violet in Starfall Reach); the time of day tints it.
- Dungeons are unchanged: they have their own lighting.

## Progress log
- **2026-12-02:** built `public/sky.js` (pure timing and colours, plus the dome shader) and wired it into the world's air. Rendered dawn, noon, dusk and night in Chromium and retuned: the first pass was washed out at dawn and too bright at night.

![Dawn, noon, dusk and night](sprint-19-sky.jpg)

## Review
*(At the end of the sprint.)*

## Retrospective
*(At the end of the sprint.)*
