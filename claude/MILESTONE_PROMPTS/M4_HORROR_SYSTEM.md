# M4 — Observation & Horror Systems

Read horror event and architecture specifications.

## Goal
Implement in-game behavioral observation and controlled horror event delivery.

## Scope
- ObservationSystem.
- EventDirector with priority, chapter gates, cooldowns, one-time event handling.
- NotificationManager integration.
- At least six distinct horror events.
- Tests for thresholds, cooldowns, and priority.

## Privacy boundary
Track only events generated inside the game. Do not inspect real browser tabs, history, files, clipboard, cookies, or device data.

## Acceptance
- Events trigger under controlled in-game conditions.
- Events do not spam.
- Story-critical events outrank observation and ambient events.
- Puzzle input and transitions are not interrupted.
- Mute/reduced-motion settings are respected.

Run tests and stop for review.
