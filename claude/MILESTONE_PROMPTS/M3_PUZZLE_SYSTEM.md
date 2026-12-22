# M3 — Puzzle & Gameplay Systems

Read puzzle, story, architecture, and save specifications.

## Goal
Implement domain-level game state, evidence collection, puzzle validation, and chapter progression.

## Scope
- GameState and controlled state transitions.
- PuzzleManager and puzzle definitions.
- Evidence collection.
- ChapterManager.
- Four puzzle implementations only after canonical answers and clue content are documented.
- Persistence hooks for durable puzzle/progression state.

## Critical rule
Do not invent puzzle answers or contradictory clues. If canonical answers/content are missing, draft a proposed content table and request owner approval before implementing those puzzles.

## Acceptance
- Puzzle validation is independent of DOM.
- Correct and incorrect inputs behave predictably.
- Completed puzzles persist.
- Chapter transitions are deterministic.
- No permanent soft-lock from wrong answers.

Run unit tests and stop for review.
