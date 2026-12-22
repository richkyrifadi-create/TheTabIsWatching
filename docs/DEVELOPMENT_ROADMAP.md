# 14-Day Development Roadmap

This is a target schedule, not a promise. If a milestone fails its acceptance checks, fix it before proceeding.

| Day | Milestone | Deliverable |
|---|---|---|
| 1–2 | M1 Foundation | Vite app, desktop shell, taskbar, icons, window manager skeleton |
| 3–4 | M2 Applications | Browser, Mail, Files, Terminal windows with basic navigation/content |
| 5–6 | M3 Puzzle & Gameplay | Game state, evidence, four puzzle contracts implemented, chapter progression |
| 7–9 | M4 Horror System | Observation system, event director, notifications, at least six events |
| 10–11 | M5 Story & Endings | Narrative content, final protocol, three deterministic endings |
| 12–14 | M6 QA & Release | Save recovery, audio/settings polish, tests, manual playthroughs, static build |

## Milestone gates

### M1 — Foundation
- Desktop opens reliably.
- Icons launch windows.
- Window focus and close behavior work.
- No game content implementation beyond shell placeholders.

### M2 — Applications
- Four apps open and render.
- App state survives closing/reopening windows.
- No cross-app state mutation outside defined interfaces.

### M3 — Puzzle & Gameplay
- Puzzle validation is testable without DOM.
- Evidence and chapter progression work.
- Invalid inputs do not soft-lock the game.

### M4 — Horror System
- Observation consumes only in-game events.
- Thresholds/cooldowns/priority work.
- Six events can be triggered in controlled test scenarios.

### M5 — Story & Endings
- Narrative beats are connected to progression.
- Three endings are reachable and deterministic.
- Ending state is saved.

### M6 — QA & Release
- Automated tests pass.
- Three manual playthroughs completed, one per ending.
- Build works as a static site.
- Known limitations are documented.
