# THE TAB IS WATCHING
## Project Blueprint — v1.1 Desktop Simulation Edition

This folder is the authoritative design and implementation blueprint for **THE TAB IS WATCHING**, a small psychological-horror game built as a desktop simulation in the browser.

### What this package is
- A consolidated Game Design Document (GDD).
- Technical architecture and project structure.
- Narrative, puzzle, horror-event, save, UI/UX, roadmap, and QA specifications.
- Claude prompts that guide implementation milestone by milestone.

### What this package is not
This is **not the finished game** and does not contain a complete implementation. The game code will be created by Claude after the project owner creates a repository or working project directory.

### Read order for Claude
1. `claude/MASTER_PROMPT.md`
2. `docs/GDD_v1.1.md`
3. `docs/TECHNICAL_ARCHITECTURE.md`
4. `docs/PROJECT_STRUCTURE.md`
5. Relevant design specifications under `docs/`
6. The prompt for the current milestone under `claude/MILESTONE_PROMPTS/`

### Source of truth
`docs/GDD_v1.1.md` is the primary design source of truth. If another document conflicts with it, stop and report the conflict instead of silently choosing an interpretation. Technical implementation details are governed by `docs/TECHNICAL_ARCHITECTURE.md`.

### Project constraints
- Browser-based desktop simulation; no game engine.
- HTML, CSS, and Vanilla JavaScript ES Modules.
- No backend required for the MVP.
- No real access to the user's browser history, other tabs, files, cookies, clipboard, microphone, camera, or other private data.
- Observe only interactions occurring inside the game.
- Build incrementally; do not generate the entire game in one pass.
- Keep the game playable and testable after each milestone.

### Current status
M1 (Foundation) passed review. M2 (Applications) is implemented and awaits owner review. See `docs/reports/`.

### Run the game
Requires Node.js 22.12 or newer.

```
npm install
npm run dev
```

Other commands: `npm test` and `npm run build`.
