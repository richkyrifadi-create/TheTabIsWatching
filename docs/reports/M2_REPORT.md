# M2 Applications: Review Report

Date: 2026-12-22. Status: ready for owner review. M3 has not been started.

## Acceptance (from `M2_APPLICATIONS.md`)

| Criterion | Result | How it was checked |
|---|---|---|
| All four apps open, focus, minimize, restore, and close | Pass | Browser check, plus the full M1 check again |
| App content is readable and coherent | Pass, pending approval of the copy | Screenshots at 1366x768 and 480x600. Copy is in `docs/CONTENT_REGISTER.md` |
| No real filesystem or shell access | Pass | Terminal input is only looked up in a fixed table. File entries are constants |
| Closing a window does not erase state | Pass | Lifecycle tests for all four apps, and the browser check |
| Tests or manual checks cover app lifecycle | Pass | `tests/integration/appLifecycle.test.js` |

## Owner requirements

| # | Requirement | Where |
|---|---|---|
| 1, 8 | Keep the shell and WindowManager architecture, report changes | Changes listed below. They were reported before implementation |
| 2 | State independent of the window | `src/apps/AppStateStore.js` |
| 3 | Opening an open app does not reset it | `WindowManager.open()` renders once per window. This was a defect in M1 |
| 4 | Modular apps, registry contract kept | Each app has `index.js` (actions), `view.js` (DOM), and `state.js` (rules without DOM) |
| 5 | Four apps according to the blueprint | `src/apps/` |
| 6 | No puzzle progression or Observation System | Events are sent, but nothing counts or reacts to them. Restricted areas have no input |
| 7 | Lifecycle and state tests | 24 lifecycle tests, 6 for each app, plus 4 for opening with a target |

## Commands and results

- `npm test`: 12 files, 99 tests passed, 0 failed.
- `npm run build`: succeeded.
- Scripted browser check (Chrome on Linux): M2 35 of 35, M1 regression 38 of 38, no console errors. It also confirmed that the game sends no request to another host, stores nothing, and leaves the real browser history unchanged. The scripts are not part of the project, because they need Playwright, which is a new dependency.

Not tested: Firefox, Safari, Edge, touch input, screen readers.

## Architecture changes

1. `WindowManager.open()` no longer renders an open window again.
2. `AppStateStore` holds each app's state outside its window, as frozen, JSON-safe data. This matches `appState` in Technical Architecture section 5.
3. `AppHost` runs the app lifecycle without DOM. It ends a window's subscriptions when the window closes.
4. The app contract was extended. `render` and `titleFor` receive a second argument, `context`. `initialState` and `onOpen` are new and optional. The other fields are unchanged.
5. `src/game/events.js` defines the app-to-game events. One app opens another only through `APP_LAUNCH_REQUESTED`.
6. An app can mark one element with `data-autofocus` to receive focus when its window opens. Terminal uses it.

`windowState.js`, `Taskbar`, `DesktopIcons`, and the notification modules are unchanged. `src/apps/placeholder.js` was removed as planned. No dependencies were added.

## Known limitations

- State lasts until the page is reloaded. Saving it is M3 scope.
- An address that was typed but not submitted is lost when the Browser window is closed. Minimizing keeps it.
- The scroll position is lost when a window is closed.
- A notification can cover the controls of a window in the top right corner, until it is dismissed or expires (14 seconds at most). This comes from the M1 layout, so it was left for the owner to decide. Moving notifications to the bottom right would reduce it.

## Decisions needed

From M1, still open:

1. NEXUS opens Files at the NEXUS folder. M2 builds on this.
2. "SYSTEM READY" appears before "Welcome back".
3. The clock is fictional and restarts at 23:47.
4. The Recycle Bin is left out.
5. **Blocks M3:** the save state differs between GDD section 12 and Technical Architecture section 5.

New:

6. Approve or correct the copy in `docs/CONTENT_REGISTER.md`.
7. **Blocks the M3 puzzles:** the content table in `PUZZLE_DESIGN.md` (answers, clues, hints) is still empty.
8. The M1 audit result was "pass with minor fixes", but no list of fixes was received. The one defect found from the requirements, item 3 above, is fixed.
