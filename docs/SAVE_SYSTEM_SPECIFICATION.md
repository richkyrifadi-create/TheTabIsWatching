# Save System Specification

## Storage
Use LocalStorage for MVP. Define one namespaced key, e.g. `theTabIsWatching.save.v1`.

## Canonical schema
Approved by the owner on 2026-12-24. This is the state of a new session. The GDD (section 12) and the Technical Architecture (section 5) show the same block. A change must be made in all three documents and needs owner approval.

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

| Field | Meaning |
|---|---|
| `version` | Schema version, for validation and migration |
| `savedAt` | Time of the last save in epoch milliseconds, or `null` if the game was never saved |
| `chapter` | Current chapter |
| `route` | The ending that was reached, or `null` before that |
| `appState` | Saved copy of each app's state. An empty object means the app's own initial state |
| `progress` | Progress facts that are neither a puzzle, evidence, nor a decision |
| `completedPuzzles` | IDs of solved puzzles |
| `collectedEvidence` | IDs of evidence the player has opened |
| `decisions` | Choices the player made, by ID |
| `observations.counters` | How often each observed in-game action happened |
| `observations.firedEvents` | IDs of one-time events that already happened |
| `observations.lastEventAt` | Time of the last event by ID, for cooldowns |
| `settings` | Mute and reduced motion |

The exact values of `chapter` and `route`, and the keys inside `progress` and `decisions`, are proposed in `PUZZLE_DESIGN.md` section 8 and await approval.

## Durable data
Persist:
- Schema version and time of the save.
- Current chapter and ending route.
- App state.
- Progress facts.
- Completed puzzles.
- Collected evidence.
- Durable decisions.
- Observation counters and fired one-time events, where needed.
- User settings.

Do not persist:
- DOM nodes.
- Window references.
- Drag coordinates unless explicitly needed.
- Hover/focus state.
- Animation progress.
- Temporary notification queue.

## Required behavior
- New player: initialize default state.
- Valid save: restore state.
- Corrupt save: preserve the original if feasible, start a clean session, and show a calm, non-blocking notice.
- Unsupported version: do not blindly load; use a migration only if explicitly implemented, otherwise start clean with a clear notice.
- Reset: ask for confirmation before clearing the game save.
- Save after puzzle completion and chapter transition.
- Avoid writing to storage on every pointer movement or animation frame.

## Testing
Test missing, valid, malformed, and future-version saves. Verify reload at each chapter and after each completed puzzle.
