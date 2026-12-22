# Save System Specification

## Storage
Use LocalStorage for MVP. Define one namespaced key, e.g. `theTabIsWatching.save.v1`.

## Durable data
Persist:
- Schema version.
- Current chapter.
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
- Corrupt save: recover safely and show a non-blocking notice.
- Unsupported version: do not blindly load; use a migration only if explicitly implemented, otherwise start clean with a clear notice.
- Reset: ask for confirmation before clearing the game save.
- Save after puzzle completion and chapter transition.
- Avoid writing to storage on every pointer movement or animation frame.

## Testing
Test missing, valid, malformed, and future-version saves. Verify reload at each chapter and after each completed puzzle.
