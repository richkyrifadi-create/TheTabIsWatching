# Technical Architecture — v1.1

## 1. Architectural Overview

The game is a single-page application that presents a fictional desktop environment. The desktop shell hosts windows; each window hosts an application; applications communicate with shared game systems through explicit interfaces.

```text
NEXUS OS Desktop
├── Desktop Shell
│   ├── Wallpaper / Desktop Icons
│   ├── Taskbar / Clock
│   ├── Notification Center
│   └── Window Manager
│       ├── Browser App
│       ├── Mail App
│       ├── File Explorer App
│       └── Terminal App
└── Shared Game Systems
    ├── Game State / Chapter Progression
    ├── Observation System
    ├── Puzzle Registry
    ├── Story / Event Director
    ├── Save Manager
    ├── Audio Manager
    └── Settings Manager
```

## 2. Technology

- HTML5 semantic structure.
- CSS3 for desktop, windows, transitions, and responsive constraints.
- Vanilla JavaScript using ES Modules.
- LocalStorage for local save data.
- Web Audio API or HTML audio for sound effects.
- Vitest for unit tests.
- Vite as a development/build tool is recommended; it is tooling, not a game engine.
- Static hosting compatibility (e.g. GitHub Pages).

No framework is required for MVP. Do not introduce dependencies without explaining why and receiving approval.

## 3. Layer Responsibilities

### Presentation layer
Renders desktop, taskbar, windows, app content, notifications, and settings UI. It should not own story rules or puzzle validation.

### Application layer
Implements Browser, Mail, Files, and Terminal interactions. Apps request actions from shared systems rather than directly mutating unrelated app state.

### Domain/game layer
Owns chapter progression, puzzle validation, evidence, decisions, observation thresholds, and horror-event eligibility. Keep this layer testable without a browser DOM.

### Persistence layer
Serializes and validates game state. It must not contain UI rendering logic.

### Audio layer
Owns sound playback, mute state, and safe initialization after user interaction.

## 4. Core Modules and Contracts

- `DesktopController`: boot sequence, desktop lifecycle, icon launch actions.
- `WindowManager`: open, focus, minimize, restore, close, z-order, viewport bounds.
- `NotificationManager`: queues and displays notifications; respects priority and cooldown.
- `GameState`: canonical state and controlled state transitions.
- `ChapterManager`: chapter entry/exit conditions.
- `PuzzleManager`: registers puzzle definitions and validates submissions.
- `ObservationSystem`: consumes in-game event records and emits eligible observation events.
- `EventDirector`: resolves event priority, chapter gates, and cooldowns.
- `SaveManager`: load, validate, migrate-if-supported, save, reset.
- `AudioManager`: initialize, play named cues, mute/unmute.
- `SettingsManager`: mute and reduced-motion settings.

Use a small event bus or explicit callbacks for cross-module communication. Avoid a global mutable state object. If a shared store is used, expose read and dispatch methods rather than allowing arbitrary writes.

## 5. State Model

Keep state serializable and separate from transient UI state.

Canonical shape, identical to GDD section 12. `SAVE_SYSTEM_SPECIFICATION.md` explains each field:

```js
{
  version: 1,
  savedAt: null,
  chapter: 1,
  route: null,
  appState: {
    browser: {},
    mail: {},
    files: {},
    terminal: {}
  },
  progress: {},
  completedPuzzles: [],
  collectedEvidence: [],
  decisions: {},
  observations: {
    counters: {},
    firedEvents: [],
    lastEventAt: {}
  },
  settings: {
    muted: false,
    reducedMotion: false
  }
}
```

During play, `AppStateStore` holds the live state of each app. `appState` is the saved copy of it.

Avoid storing DOM nodes, callbacks, class instances, or animation handles.

## 6. Event Flow

Example: player opens Mail.

1. Desktop icon or taskbar action calls `WindowManager.open("mail")`.
2. Window manager creates/focuses the Mail window.
3. Application renders from current game state.
4. App emits `APP_OPENED` through the game event interface.
5. Observation System updates the in-game counter.
6. Event Director checks chapter gates, cooldowns, and priority.
7. If eligible, Notification Manager displays the event.
8. Save Manager persists only if the event changes durable state.

Observation must never directly manipulate app DOM.

## 7. Window Manager Requirements

- Maintain one registered instance per app for MVP.
- Support open, focus, minimize, restore, and close.
- Maintain z-index ordering centrally.
- Keep windows within usable viewport bounds.
- Make active window state visually clear.
- Closing a window must not destroy durable app/game state.
- Window controls must be keyboard-accessible where practical.
- Do not attempt to reproduce every feature of a real OS.

## 8. Security and Privacy Boundaries

The game is a fictional simulation. It must not:
- Read `window.history` for real browsing history.
- Inspect other browser tabs or browser extensions.
- Read local files or enumerate device directories.
- Access clipboard, cookies, camera, microphone, or location.
- Send telemetry or player data to an external service.
- Use deceptive permission prompts.

The game may track only explicitly defined interactions inside its own UI, such as opening an in-game app, checking an in-game email, attempting an in-game locked page, repeating in-game navigation, or remaining idle on the game page.

## 9. Error Handling

- Missing save: start a new session.
- Invalid/corrupt save: preserve the original if feasible, show a calm recovery notice, start a clean state.
- Unknown app ID: no-op safely and log a development warning.
- Unknown puzzle ID: return a controlled failure result.
- Audio unavailable/autoplay blocked: continue silently; never block gameplay.
- Missing optional asset: use a documented fallback.

## 10. Test Strategy

Unit-test domain modules without DOM:
- Puzzle validation.
- Chapter progression.
- Observation thresholds/cooldowns.
- Event priority.
- Save validation and recovery.
- Ending evaluation.

Integration/manual tests:
- Open/focus/minimize/restore/close each app.
- Complete each puzzle with valid and invalid inputs.
- Verify observation events do not spam.
- Reload at chapter and puzzle milestones.
- Complete each ending route.
- Verify mute and reduced motion.
