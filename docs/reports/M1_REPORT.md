# M1 Foundation: Review Report

Date: 2026-12-22. Status: ready for owner review. M2 has not been started.

## Acceptance (from `M1_FOUNDATION.md`)

| Criterion | Result | How it was checked |
|---|---|---|
| App runs locally | Pass | `vite build`, then the build was opened in Chrome |
| Desktop is the first screen | Pass | A 2.4 s boot transition, then the desktop. No title page |
| Each icon opens its placeholder window | Pass | All 5 icons, launched by keyboard |
| Window focus and close work | Pass | Also minimize, restore, and taskbar toggle |
| No app can be stranded outside the viewport | Pass | Dragged past two opposite corners; resized to 800x500, 480x380, 320x300 |
| Basic keyboard focus is visible | Pass | Computed outline and screenshots |

## Commands and results

- `npm test`: 5 files, 29 tests passed, 0 failed.
- `npm run build`: succeeded.
- Scripted browser check (Chrome on Linux, 1366x768): 38 of 38 checks passed, no console errors. The script is not part of the project, because it needs Playwright, which is a new dependency.

Not tested: Firefox, Safari, Edge, touch input, screen readers.

## Architecture decisions

- `windowState.js` holds the window rules (z-order, lifecycle, bounds) without DOM. `WindowManager.js` only draws them. This follows implementation rule 13.
- `NotificationManager.js` holds the queue; `NotificationView.js` draws it.
- Files added beyond `PROJECT_STRUCTURE.md`, all in `src/desktop/` unless noted: `windowState.js`, `systemClock.js`, `NotificationView.js`, `openingContent.js`, `icons.js`, `src/apps/registry.js`, `src/apps/placeholder.js` (temporary, removed in M2).
- Dev dependencies: Vite and Vitest, both named in the architecture document. There are no runtime dependencies.
- A window keeps its preferred size, so it grows back when the viewport does.

## Interpretations to confirm

1. **NEXUS icon.** It is a folder, so it opens Files at the NEXUS folder instead of a fifth app.
2. **Opening notifications.** The GDD lists both "SYSTEM READY" and "Welcome back" without an order. They now appear in that order, one at a time.
3. **Clock.** It shows fictional time: it starts at 23:47 and runs at real speed. A reload returns it to 23:47.
4. **Recycle Bin.** The GDD calls it optional, so it was left out.

## Blueprint conflict to resolve before M3

The save state differs between the documents. GDD section 12 has `savedAt` and `route`, and an empty `observations`. Technical Architecture section 5 has `appState` and a structured `observations`, but no `savedAt` or `route`. M1 saves nothing, so it is not affected.

## Known limitations

- App content is placeholder only.
- Closing a window discards its content and position. App state that survives closing is M2 scope.
- Windows can be moved but not resized or maximized. Neither is in the M1 scope.
- There is no in-game mute or reduced-motion setting yet. The system `prefers-reduced-motion` setting is respected.
