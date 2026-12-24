# Content Register

Every line of story content in the game, by stable ID, as `STORY_AND_DIALOGUE.md` requires. All M2 content is available from chapter 1 without a trigger, and none of it changes progression. It uses only facts from the GDD and contains no puzzle clues or answers.

Status: **approved as the current baseline** by the owner on 2026-12-24. The copy stays as it is until the owner has playtested it.

## Notifications (`src/desktop/openingContent.js`)

| ID | Speaker | Repeats |
|---|---|---|
| `boot.system-ready` | NEXUS OS | Every boot |
| `boot.previous-session` | NEXUS OS | Every boot |

## Mail (`src/game/content/mailMessages.js`)

| ID | Speaker | Subject | Repeats |
|---|---|---|---|
| `mail.session-restored` | NEXUS System | Session restored | Can be reread |
| `mail.diagnostic-available` | NEXUS System | NEXUS Diagnostic is available | Can be reread |
| `mail.project-discontinued` | NEXUS System | Project status: discontinued | Can be reread |

Opening a message marks it as read for the session. Elias has no message yet: the GDD places his first email in chapter 2.

## Browser (`src/game/content/browserPages.js`)

| ID | Address | State |
|---|---|---|
| `page.diagnostic` | `nexus://diagnostic` | Open |
| `page.session` | `nexus://diagnostic/session` | Open, no session yet |
| `page.archive` | `nexus://archive` | Restricted: diagnostic code |
| `page.admin` | `nexus://admin` | Restricted: administrator access |

## Files (`src/game/content/fileEntries.js`)

| ID | Name | Location | Kind |
|---|---|---|---|
| `folder.workstation` | Workstation | Root | Folder |
| `folder.nexus` | NEXUS | Workstation | Folder |
| `shortcut.diagnostic` | NEXUS Diagnostic | NEXUS | Shortcut to `nexus://diagnostic` |
| `file.readme` | README.txt | NEXUS | Text |
| `folder.archive` | Archive | NEXUS | Restricted: diagnostic code |
| `folder.admin` | Administrator | NEXUS | Restricted: administrator access |
| `folder.logs` | Logs | Workstation | Folder |
| `file.system-log` | system.log | Logs | Text |
| `folder.exports` | Exports | Workstation | Folder, empty |

## Terminal (`src/game/content/terminalText.js`)

Commands: `help`, `status`, `open <browser, mail, or files>`, `clear`. All other input gets the "not a recognized command" reply.
