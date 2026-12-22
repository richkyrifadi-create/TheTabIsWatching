# QA Test Plan

## Unit tests
- Game state initialization and transitions.
- Puzzle input normalization and validation.
- Chapter exit conditions.
- Observation thresholds and cooldowns.
- Event priority resolution.
- Ending eligibility and evaluation.
- Save schema validation and recovery.

## Integration tests
- App launch through desktop icons.
- Taskbar focus/minimize/restore.
- Closing and reopening apps without losing durable progress.
- Puzzle completion unlocks expected content.
- Chapter transition triggers correct state.
- Observation event does not interrupt puzzle flow.
- Save/load restores evidence and completed puzzles.

## Manual playthroughs
1. Complete DISCONNECTED ending.
2. Complete THE ADMIN ending.
3. Complete STILL CONNECTED ending.

## Regression checklist
- Refresh during each chapter.
- Submit correct and incorrect puzzle inputs.
- Repeatedly open the same app.
- Trigger observation thresholds.
- Verify event cooldowns.
- Test muted audio.
- Test reduced motion.
- Test a narrow desktop viewport.
- Test corrupt LocalStorage data.
- Verify no access to private browser/device data.

## Reporting format
Claude must report:
- Commands executed.
- Test/build result.
- Number of tests passed/failed.
- Manual checks completed/not completed.
- Known issues.
- Acceptance criteria status.
Never claim a test passed unless the command was actually run and its result observed.
