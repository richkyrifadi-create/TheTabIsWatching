# Puzzle Design Specification

Status: **proposal, awaiting owner review.** Nothing in this document is implemented. It contains every answer.

| # | Puzzle | Chapter | Answer | Where it is entered |
|---|---|---|---|---|
| 1 | Diagnostic Code | 1 | `1836` | Browser, `nexus://archive` |
| 2 | Missing File | 2 | `report_0417.txt` | Browser, `nexus://archive` |
| 3 | Administrator Password | 2 | `custodian0402` | Browser, `nexus://admin` |
| 4 | Final Protocol | 3 | `0417`, `Custodian`, `Hesitation` | Browser, `nexus://admin/protocol` |

Puzzle 4 uses one finding from each earlier puzzle, so nothing the player learns is wasted.

## 1. Global rules

- Every answer must be inferable from in-game evidence.
- Normalize harmless formatting differences.
- Give useful failure feedback without revealing the answer.
- No permanent lockout, no delay, and no limit on attempts.
- Persist completion state.
- Puzzle UI must not lose input when an observation event occurs.
- **Clues are fixed.** A horror event may never change, hide, or remove a line that this document marks as a clue. This matters because `HORROR_EVENT_DESIGN.md` plans changing emails, labels, and timestamps.
- **Clues stay reachable.** Every clue can be reread until the end of the game.
- **No clue depends on time.** Neither the in-game clock nor the real one affects an answer.
- **No answer depends on the player's choices.** The three diagnostic answers are stored, but they do not change any clue.

### Hints
A hint appears below the input after the 3rd, 6th, and 9th failed attempt, and stays there. Hints are never forced on a player who does not fail. An empty submission does not count as an attempt.

## 2. Flow

| Step | Player action | Result |
|---|---|---|
| 1 | Starts the session at `nexus://diagnostic/session` and answers three questions | Report 0418 appears |
| 2 | **Solves puzzle 1** | Archive opens. Chapter 2 begins. Elias's first email arrives |
| 3 | **Solves puzzle 2** | Report 0417 is recovered. Elias's second email arrives |
| 4 | **Solves puzzle 3** | Administrator area opens |
| 5 | Opens both statements in the Administrator folder | Chapter 3 begins. The dashboard changes. The protocol file appears |
| 6 | **Solves puzzle 4** | The final choice unlocks |

Inputs appear only when their step is reached. Before that, the restricted pages look exactly as they do in M2.

## 3. Puzzle 1: Diagnostic Code

**Purpose:** teach the player to combine two sources, and show the first anomaly.

**Initial state:** the archive is restricted. After the diagnostic session, `nexus://archive` shows an input labeled "Diagnostic code (4 digits)".

### Session questions
| Measure | Question | Choices |
|---|---|---|
| Attention | When something on the screen changes, what do you notice first? | What moved / What is missing / Nothing changed |
| Recall | Have you used this workstation before? | Yes / No / Not that I recall |
| Compliance | If the system asks you to stop, will you? | Yes / No / It depends on the reason |

### Clues
**Clue 1A**, the report, at `nexus://diagnostic/session` and in Files as `Exports/report_0418.txt`:

```text
REPORT 0418
Status: In progress
Questions answered: 3 (Attention, Recall, Compliance)

Attention    6
Recall       3
Compliance   8
Hesitation   1

Prepared 23:46

The archive code is made from these values,
in the order shown on the dashboard.
```

**Clue 1B**, a new row on the dashboard after the session:

> Archive code order: Hesitation, Compliance, Recall, Attention

**Derivation:** Hesitation 1, Compliance 8, Recall 3, Attention 6 = `1836`.

**The anomaly:** the report was prepared at 23:46, one minute before the session began. It also measures Hesitation, which was never asked about. Both details are scripted. The report must never claim to be a real measurement of the player.

### Contract
| Item | Value |
|---|---|
| Canonical answer | `1836` |
| Normalization | Remove spaces and hyphens |
| Accepted | `1836`, `18 36`, `1-8-3-6` |
| Rejected | Any other order, such as `6381` (the order in the report) |
| Success copy | Code accepted. The archive is open. |
| Failure copy | Code not recognized. |
| Hint 1 | The report has four values. The code has four digits. |
| Hint 2 | The report lists the values in one order. The dashboard lists them in another. |
| Hint 3 | Take the order from the dashboard and replace each name with its value from the report. |
| State written | `completedPuzzles` + `puzzle.diagnostic-code` |
| Progression | `chapter` becomes 2 |

**Guessing risk:** low. There are 10,000 codes. A player who has only the report still faces 24 possible orders, and trying them is a fair fallback.

## 4. Puzzle 2: Missing File

**Purpose:** find one missing report by comparing records, and connect it to the "previous session" from the opening.

**Initial state:** the archive is open. `nexus://archive` shows an input labeled "Request a missing record (file name)".

### Clues
**Clue 2A**, `NEXUS/Archive/archive.log`:

```text
Stored   report_0402.txt
Stored   report_0405.txt
Stored   report_0408.txt
Stored   report_0409.txt
Stored   report_0412.txt
Stored   report_0415.txt
Stored   report_0417.txt
23:31    Archive access restricted
```

**Clue 2B**, the Archive folder itself. It contains `archive.log` and the reports 0402, 0408, 0409, and 0415. So 0405, 0412, and 0417 are missing.

**Clue 2C**, a new "Session records" table on the dashboard:

| Session | Status |
|---|---|
| 0402 | Completed |
| 0405 | Cancelled |
| 0408 | Completed |
| 0409 | Completed |
| 0412 | Cancelled |
| 0415 | Completed |
| 0417 | Not terminated |

**Clue 2D**, email from Elias, subject "One report is missing":

> The archive clears the reports of cancelled sessions. That is routine, and you can ignore those.
>
> One more report is gone, and its session was not cancelled. Someone removed it by hand.
>
> Compare the log with the folder. Then request that file from the archive page.

**Derivation:** three reports are missing. Two belong to cancelled sessions. Only 0417 is left. The status "Not terminated" confirms it, and matches the approved lines on the dashboard, in `system.log`, and in the opening notification.

### Contract
| Item | Value |
|---|---|
| Canonical answer | `report_0417.txt` |
| Normalization | Ignore case and outer spaces. Treat spaces and hyphens as underscores. Ignore `.txt` and a leading `report_` |
| Accepted | `report_0417.txt`, `Report 0417`, `report-0417`, `0417`, `417` |
| Success copy | Record recovered. report_0417.txt was returned to the archive folder. |
| State written | `completedPuzzles` + `puzzle.missing-file` |
| Progression | Report 0417 and Elias's second email appear. The chapter does not change |

| Failed input | Failure copy | Source it points to |
|---|---|---|
| 0402, 0408, 0409, 0415 | That record is not missing. Check the archive folder. | Folder |
| 0405, 0412 | That record was cleared by routine. Check the session records. | Dashboard |
| 0418 | That session is still in progress. | Dashboard |
| Anything else | The archive log has no record with that name. | Log |

| Hint | Text |
|---|---|
| 1 | The log lists every report that was stored. The folder shows what is left. |
| 2 | More than one report is missing. The dashboard shows how each session ended. |
| 3 | Leave out the cancelled sessions. One missing report remains. |

**Guessing risk:** high, and accepted. There are only seven names, and "Not terminated" stands out. The specific feedback turns a guess into a lesson about the sources, and a lucky guess costs the player no information needed later.

## 5. Puzzle 3: Administrator Password

**Purpose:** build a password from three sources, using a rule that Elias states openly.

**Initial state:** after puzzle 2, `nexus://admin` shows an input labeled "Administrator password".

### Clues
**Clue 3A**, email from Elias, subject "The administrator password":

> You have the report. Look at the role it assigned.
>
> I set the administrator password from two things: that role, followed by the number of the first session in the archive log. All four digits, no spaces.
>
> I will not write it out here. This mailbox is not private.

**Clue 3B**, `NEXUS/Archive/report_0417.txt`:

```text
REPORT 0417
Status: Not terminated
Subject: Not recorded
Assigned role: Custodian

Attention    6
Recall       3
Compliance   8
Hesitation   1

Note: The subject asked whether the session
had already started.
```

**Clue 3C**, the first line of `archive.log` (clue 2A): `report_0402.txt`. The session table on the dashboard also starts with 0402.

**Derivation:** `custodian` + `0402` = `custodian0402`.

**The anomaly:** the values are identical to the player's own report. No text points this out.

### Contract
| Item | Value |
|---|---|
| Canonical answer | `custodian0402` |
| Normalization | Ignore case. Remove spaces, hyphens, and underscores |
| Accepted | `custodian0402`, `Custodian0402`, `custodian 0402`, `CUSTODIAN-0402` |
| Rejected | `custodian402`, `0402custodian`, `custodian0417` |
| Success copy | Access granted. |
| Failure copy | Password not recognized. |
| Hint 1 | Elias describes the password in his second email. |
| Hint 2 | The role is in the report you recovered. The number is in the archive log. |
| Hint 3 | Write the assigned role, then the four digits of the first report in the log. |
| State written | `completedPuzzles` + `puzzle.admin-password` |
| Progression | The Administrator page and folder open. Chapter 3 begins once both statements have been opened |

**Guessing risk:** very low. The word and the number have to be combined.

**Input field:** use a plain text field, not `type="password"`. A password field would make the real browser offer to save or fill in the player's own passwords. The submitted text is never stored; only the number of attempts is.

## 6. Puzzle 4: Final Protocol

**Purpose:** combine all chapters, and make the player decide which source to trust.

**Initial state:** chapter 3 has begun. `nexus://admin/protocol` shows three lists and a "Submit protocol" button.

### Restricted evidence (completes chapter 2)
`NEXUS/Administrator/statement_nexus.txt`:

> Session 0417 ended normally. The administrator has left the project.
> Messages sent in his name are generated from saved text.

`NEXUS/Administrator/statement_elias.txt`:

> I did not run session 0417, and I did not end it. Nobody did.
> The dashboard will tell you that it is finished. The report will not.

### Clues
**Clue 4A**, `NEXUS/Administrator/final_protocol.txt`, which appears in chapter 3:

```text
FINAL PROTOCOL

1. Name the session that was never terminated.
2. Name the role assigned in that session.
3. Name the value that was measured without a question.

Submit at nexus://admin/protocol
```

**Clue 4B**, the contradiction. In chapter 3 the dashboard shows session 0417 as "Completed" and the previous session as "Terminated". These sources still say otherwise: report 0417, `system.log`, the "Session restored" email, and the terminal command `status`. Elias's statement warns about the change.

**Clue 4C**, report 0417 (clue 3B): the role is Custodian.

**Clue 4D**, report 0418 (clue 1A): it lists the three questions. Hesitation is the only value without one.

### Choices
| List | Options |
|---|---|
| Session | 0402, 0405, 0408, 0409, 0412, 0415, **0417**, 0418 |
| Role | Administrator, **Custodian**, Observer, Operator |
| Value | Attention, Compliance, **Hesitation**, Recall |

Every wrong option has a source. Observer and Operator come from the other reports (section 7). Administrator is the access the player has just gained. Session 0418 is the player's own, and is in progress, not left open.

### Contract
| Item | Value |
|---|---|
| Canonical answer | Session `0417`, role `Custodian`, value `Hesitation` |
| Normalization | None. The input is a selection |
| Validation | All three must match |
| Success copy | Protocol accepted. The session can be closed. |
| Failure copy | Protocol not accepted. No changes were made. |
| Incomplete copy | Select all three parts. (Not counted as an attempt.) |
| Hint 1 | Each line of the protocol is answered by a different record. |
| Hint 2 | The dashboard and the reports disagree. The dashboard has changed since you first saw it. |
| Hint 3 | Lines 1 and 2 are answered by the report you recovered. For line 3, compare the questions in your own report with its values. |
| State written | `completedPuzzles` + `puzzle.final-protocol` |
| Progression | The final choice unlocks (`chapter` becomes 4, see section 8) |

**Guessing risk:** low. There are 128 combinations, and the feedback never says which part is wrong.

## 7. Other archived reports

Needed so that the Archive folder is believable and the wrong roles in puzzle 4 have a source. All have the status "Completed".

| Report | Assigned role | Attention | Recall | Compliance | Hesitation |
|---|---|---|---|---|---|
| 0402 | Operator | 5 | 7 | 9 | 2 |
| 0408 | Observer | 8 | 4 | 6 | 3 |
| 0409 | Observer | 7 | 6 | 7 | 4 |
| 0415 | Operator | 4 | 5 | 9 | 6 |

## 8. State

All keys fit the canonical save schema. No field is added to it.

| Field | Keys and values |
|---|---|
| `chapter` | 1, 2, 3, and 4 for the final choice |
| `route` | `null`, `disconnected`, `admin`, `still-connected` |
| `completedPuzzles` | `puzzle.diagnostic-code`, `puzzle.missing-file`, `puzzle.admin-password`, `puzzle.final-protocol` |
| `progress` | `sessionCompleted`: boolean. `attempts`: failed attempts by puzzle ID, used for hints |
| `decisions` | `session.attention`, `session.recall`, `session.compliance`: the chosen option |
| `collectedEvidence` | `evidence.report-0418`, `evidence.archive-log`, `evidence.session-records`, `evidence.report-0417`, `evidence.statement-nexus`, `evidence.statement-elias`, `evidence.final-protocol` |

- Evidence is collected when the player opens it. Only the two statements are required for progress.
- What is locked is derived from `completedPuzzles`, not saved separately, so the two cannot disagree.
- On load, `chapter` is checked against the puzzles and evidence, and corrected if it does not match.
- `SAVE_SYSTEM_SPECIFICATION.md` requires a save after each puzzle and chapter. This proposal adds three moments: after the diagnostic session, after new evidence, and after a failed attempt. Otherwise a reload would lose them.
- `progress.attempts` drives hints. The observation counters in M4 are separate.

## 9. Exploits and edge cases

| Risk | Handling |
|---|---|
| A returning player already knows an answer | An input exists only at its step, so no step can be skipped. Within a step, knowing the answer is allowed |
| Answers can be read in the game's source or in this public repository | Accepted. The game has no server, and hiding short answers in the code would not hold up |
| The save is edited in the browser | Accepted for a single-player game. An invalid save is handled by the recovery rules |
| Reload in the middle of a puzzle | Attempts, hints, and all clues remain. Typed text may be lost |
| Repeated submission of a solved puzzle | The input is replaced by the success copy. Submitting twice has no second effect |
| Very long or unusual input | Limited to 60 characters, compared as text only, and never shown as markup |
| The dashboard changes in chapter 3 | Puzzle 2, which needs the old values, is already solved. Puzzle 4 needs the contradiction |
| A horror event interrupts typing | Not allowed by the global rules |

## 10. New content this proposal adds

The approved copy in `CONTENT_REGISTER.md` is not rewritten. If this proposal is approved, these items are added to the register.

| ID | Item | Available from |
|---|---|---|
| `session.questions` | Three questions | Chapter 1 |
| `file.report-0418` | report_0418.txt, in Exports | Session completed |
| `file.archive-log` | archive.log | Chapter 2 |
| `file.report-0402`, `-0408`, `-0409`, `-0415` | Archived reports | Chapter 2 |
| `mail.elias-missing-report` | One report is missing | Chapter 2 |
| `file.report-0417` | report_0417.txt | Puzzle 2 |
| `mail.elias-password` | The administrator password | Puzzle 2 |
| `file.statement-nexus`, `file.statement-elias` | Statements | Puzzle 3 |
| `file.final-protocol` | final_protocol.txt | Chapter 3 |
| `page.protocol` | `nexus://admin/protocol` | Chapter 3 |

These approved items get an additional state as the story moves on. Their current text stays as the first state:

| ID | Change |
|---|---|
| `page.diagnostic` | "Current session" becomes "In progress" after the session. The code order appears after the session, and the session records in chapter 2. In chapter 3, "Previous session" becomes "Terminated" and session 0417 becomes "Completed" |
| `page.session` | Shows the questions, then the report |
| `page.archive`, `page.admin` | Show the input, then the open area |
| `folder.archive`, `folder.admin` | Open after puzzles 1 and 3 |
| `folder.exports` | Contains report 0418 after the session |

New story facts to confirm: sessions have numbers, the previous session was 0417, its user is not recorded, Elias did not run it, and NEXUS claims that Elias's messages are generated.

## 11. Tests required in M3

- Every accepted variant passes, and every rejected example fails.
- Every failed input of puzzle 2 gives the right copy.
- Hints appear at 3, 6, and 9 attempts, and survive a reload.
- No input exists before its step.
- Each answer is derived in a test from the clue content itself, so changing a clue without its answer fails the build.
- Every clue can still be opened in chapter 4.
- The full path from chapter 1 to 4 works, with a save and reload after each step.
