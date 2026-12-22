# M2 — Applications

Read the master prompt and relevant app/UI specifications.

## Goal
Implement the four usable in-game applications inside the desktop.

## Scope
- Browser app with NEXUS Diagnostic dashboard placeholder/content.
- Mail app with authored message layout.
- File Explorer with folders/files and locked-state presentation.
- Terminal with a constrained fictional command interface (no real shell execution).
- App state survives window close/reopen.
- App-to-game communication uses defined events/interfaces.

## Acceptance
- All four apps open, focus, minimize/restore, and close.
- App content is readable and coherent.
- No real filesystem or shell access.
- Closing a window does not erase durable game state.
- Tests or manual checks cover app lifecycle.

Do not implement all story/puzzle logic yet. Report and stop for review.
