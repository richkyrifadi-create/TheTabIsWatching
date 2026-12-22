# Puzzle Design Specification

This document defines the puzzle contracts. Exact answer strings and clue text must be authored and cross-checked before puzzle implementation.

## Global rules
- Every answer must be inferable from in-game evidence.
- Normalize harmless formatting differences (e.g. trim whitespace and case-fold where appropriate).
- Give useful failure feedback without revealing the answer.
- No permanent lockout from incorrect attempts.
- Persist completion state.
- Puzzle UI must not lose input when an observation event occurs.

## Puzzle 1 — Diagnostic Code
**Purpose:** Open the archive in Chapter 1.  
**Clue sources:** Diagnostic report and a related dashboard detail.  
**Input:** Short code.  
**Validation:** Exact normalized code from authored content.  
**Success:** Archive becomes available and completion is saved.  
**Failure:** Neutral “code not recognized” feedback.  
**Authoring gate:** Code and clue relationship must be written down before coding.

## Puzzle 2 — Missing File
**Purpose:** Identify a missing file or its correct location in Chapter 2.  
**Clue sources:** Elias email, archive log, dashboard record.  
**Input:** File name or selected file/location, depending on final UI.  
**Validation:** A single canonical answer supported by at least two clues.  
**Success:** Reveal the next evidence item.  
**Failure:** Explain which source does not match, without giving away the answer.

## Puzzle 3 — Administrator Password
**Purpose:** Unlock restricted content.  
**Clue sources:** Evidence collected across Mail and Files.  
**Input:** Password string.  
**Validation:** Canonical authored answer after normalization.  
**Success:** Unlock restricted area and save completion.  
**Failure:** No hard lockout; repeated attempts may increment observation counter.

## Puzzle 4 — Final Protocol
**Purpose:** Unlock the final decision.  
**Clue sources:** Evidence from prior chapters and restricted records.  
**Input:** Protocol selection or short code.  
**Validation:** Authored rule derived from collected evidence.  
**Success:** Enable ending choice.  
**Failure:** Give a contextual hint after a reasonable number of attempts, if needed.

## Required content table before implementation
For each puzzle, fill in:
- Canonical answer.
- Exact clue text and location.
- Accepted input variants.
- Hint ladder.
- Success/failure copy.
- State key written on completion.
- Chapter transition triggered.
