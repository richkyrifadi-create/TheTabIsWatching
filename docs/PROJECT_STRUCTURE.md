# Project Structure

Recommended implementation structure. Claude may adjust names only when it documents the reason and preserves module boundaries.

```text
the-tab-is-watching/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── images/
│       └── audio/
├── src/
│   ├── main.js
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   ├── desktop.css
│   │   ├── windows.css
│   │   ├── applications.css
│   │   └── effects.css
│   ├── desktop/
│   │   ├── DesktopController.js
│   │   ├── WindowManager.js
│   │   ├── Taskbar.js
│   │   ├── DesktopIcons.js
│   │   └── NotificationManager.js
│   ├── apps/
│   │   ├── browser/
│   │   ├── mail/
│   │   ├── files/
│   │   └── terminal/
│   ├── game/
│   │   ├── GameState.js
│   │   ├── ChapterManager.js
│   │   ├── PuzzleManager.js
│   │   ├── ObservationSystem.js
│   │   ├── EventDirector.js
│   │   ├── EndingManager.js
│   │   └── content/
│   ├── services/
│   │   ├── SaveManager.js
│   │   ├── AudioManager.js
│   │   └── SettingsManager.js
│   └── utils/
│       ├── eventBus.js
│       └── validators.js
├── tests/
│   ├── unit/
│   └── integration/
└── docs/
```

## Ownership rules
- `desktop/` owns desktop and window presentation behavior.
- `apps/` owns app-specific rendering and user interactions.
- `game/` owns story/game rules and progression.
- `services/` owns persistence, audio, and settings.
- `utils/` contains small generic helpers only.
- `tests/` mirrors the modules it tests.

Do not create giant files that own unrelated responsibilities. Do not put puzzle answers directly into UI event handlers. Keep narrative content separate from rendering logic where practical.
