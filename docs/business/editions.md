# Editions: free and paid (HW-121)

*Proposed 2026-11-20; decisions recorded 2026-12-01. Direction: "a limited version for free and a much more robust and polished version for the paid."*

## Decisions (2026-12-01)

| Question | Decision |
|---|---|
| 1. Free edition scope | *"It should get them excited to continue, but not too far that they get bored."* **Levels 1–10**: the Stillwood and the Amber Downs, two dungeons. Level 10 brings the first talent and the first mount, then the cap. Built in HW-137 (v0.26.0). |
| 2. Where the paid build lives | Undecided. Until then, both builds stay on GitHub Releases. |
| 3. Signing fees | Not now. Keep making releases that get the game ready to sell; signing (HW-138) waits. |
| 4. Trademark search | **Done** (HW-142): see [trademark.md](trademark.md). **"Hearthwild" was already used by another game on Steam**, so the game was renamed **Wayhallow** (HW-143, v0.27.0). |

## The constraint: the code is open source

Since 2026-11-25 the code is under the **MIT License** (releases up to 0.25.1 were AGPL-3.0). Anyone may build the full game from source, and under MIT may even sell or host their own modified copies. Most players never build from source, but a paid edition has to sell what the source alone doesn't give them:

1. **Convenience:** ready-made, one-click installers and automatic updates, versus building it yourself.
2. **Content the project keeps:** *new* art, music, zones, dungeons and quests can be released under a separate content license and kept out of this repository, because the project owns its copyright. The engine stays MIT; the paid content pack doesn't have to. (Contributors' work is MIT unless they agree otherwise, so paid content should be made by the owner or under a contributor agreement.)
3. **Services:** hosted worlds (Realms), cross-device accounts, support.
4. **The name:** a registered trademark is what stops others from selling copies *as* this game. That makes the trademark question (decision 4) matter more under MIT.

## Proposed editions

| | **Wayhallow Free** | **Wayhallow** (paid, early access) |
|---|---|---|
| **Price** | Free | Pay what you want, $10 suggested, $5 minimum (itch.io); later a fixed price on Steam |
| **World** | The Stillwood and the Amber Downs, **levels 1–10** (built in v0.26.0) | All nine zones, levels 1–30, and future zones |
| **Dungeons** | The Hollow Crypt and the Barrow of Harrow Hill | All nine, both raids, the world boss |
| **Classes** | All four (so players can find their favourite) | All four, plus future classes |
| **Professions** | Herbalism and Mining to skill 50 | All four to 100 |
| **Social** | Groups, chat, trading, and **joining** guilds | Everything, including founding guilds and the Dungeon Finder |
| **Multiplayer** | Can join any server, including a paid player's | Can host worlds for friends from the app |
| **Polish** | The same engine | Paid-only: the art and audio pack (HW-136), cinematic intro, voiced key NPCs, more creature models (HW-110) |
| **Builds** | Unsigned downloads | Signed and notarized installers with automatic updates (HW-138) |
| **Saves** | Carry over when you buy | |

**Why this split:**
- Ten levels and two dungeons is about 3–5 hours of play: enough to love it, not enough to finish.
- Free players can join paid players' worlds, which turns each buyer into a recruiter.
- Hosting stays paid because hosting is the thing groups of friends need.

This replaces the current demo (the Stillwood, up to level 6). The `HEARTHWILD_DEMO` switch becomes an **edition** setting (`free` or `full`) with the limits above.

## What it takes (new backlog items)

| ID | Item | Points | Cost or approval needed |
|---|---|---|---|
| HW-136 | **Polish pack:** music and ambient sound, better skies and lighting, new creature and armour models, kept in a private content repo under a content license | 13+ | Commissioned or licensed art and music may cost money |
| HW-137 | **Free edition:** extend the demo to the limits above (levels 1–10, two zones, two dungeons, profession caps, no founding guilds, no hosting), with an "Upgrade" screen | 5 | — |
| HW-138 | **Signed builds:** Apple Developer ID and notarization (US$99/year), Windows code signing (about US$100–400/year), and automatic updates | 5 | **Yes: yearly fees** |
| HW-139 | **Licence keys or itch.io downloads:** the paid build is only on the store; the free build stays on GitHub Releases | 3 | itch.io account (free; itch takes a share you choose) |
| HW-140 | **Content split:** move paid-only assets out of the public repo, and add a contributor agreement for future content | 3 | A decision on the content license |

## Questions for the Product Owner

1. **Free edition scope:** levels 1–10 with two zones (proposed), or keep it smaller (levels 1–6, the current demo)?
2. **Where the paid build lives:** itch.io first (proposed), with GitHub Releases carrying only the free build? Or keep full builds on GitHub too, and sell only Realms and the polish pack?
3. **Signing fees:** start paying for Apple and Windows signing now (about US$200–500/year), or after the first sales?
4. **Trademark:** run a trademark search for "Wayhallow" before spending on a store page? (A search is free; a US filing is about US$350 per class.)
