# GAME DESIGN DOCUMENT
## THE TAB IS WATCHING — v1.1 Desktop Simulation Edition

**Status:** Approved blueprint baseline  
**Genre:** Psychological Horror / Mystery  
**Platform:** Desktop web browser  
**Format:** Single-player desktop simulation  
**Target playtime:** 15–25 minutes  
**Target development window:** 14 days  
**Language:** English, with Indonesian subtitle/text option considered for a later polish pass  
**Technology:** HTML5, CSS3, Vanilla JavaScript ES Modules, Web Audio API, LocalStorage, Vitest  
**Engine:** None

---

## 1. High Concept

**Tagline:** “You opened the website. It opened you.”

The player sits in front of a simulated computer desktop called **NEXUS OS**. What initially looks like an abandoned workstation gradually reveals itself to be an interface for a discontinued behavioral diagnostic system.

The player explores desktop applications, reads messages, searches files, solves access puzzles, and uncovers conflicting accounts from the system and a former administrator. The system reacts to the player's behavior—but only to actions performed inside the game.

**Design pillar:** Make the player question the interface, not just the story.

## 2. Player Experience Goals

1. The game must communicate a horror atmosphere immediately, not begin as a neutral product landing page.
2. The desktop should feel coherent and usable before it becomes unsettling.
3. Horror should emerge from the interface changing its meaning, remembering in-game actions, and contradicting itself.
4. Puzzles must be solvable from evidence presented in the game. Avoid arbitrary guessing.
5. Player progress and puzzle state must remain reliable across reloads.
6. The experience should be compact enough to complete in approximately 15–25 minutes.

## 3. Opening Experience: Desktop Simulation

The game opens directly into a fictional operating-system desktop: **NEXUS OS**. It must not begin with a conventional title page or a browser-first interface.

### First impression
- Dark desktop wallpaper: a dim, empty workspace or rain-streaked window, with restrained visual detail.
- Minimal desktop icons.
- A bottom taskbar with fictional OS branding, clock, and system status.
- Subtle ambient room/computer tone, subject to browser audio restrictions.
- A restrained boot/initialization transition.
- A system notification appears:

> SYSTEM NOTIFICATION — 23:47  
> Welcome back.  
> Your previous session was not properly terminated.

The wording implies that the system recognizes a previous session even though this is the player's first time entering the game.

### Desktop icons
- **NEXUS** — project folder / primary entry point.
- **Browser** — in-game browser application.
- **Mail** — in-game email client.
- **Files** — file explorer.
- **Terminal** — command-line-style interface.
- **Recycle Bin** — optional decorative or story-related element.

### Opening sequence
1. NEXUS OS appears with a short boot animation.
2. The player sees a quiet desktop and can inspect the interface.
3. `SYSTEM READY` notification appears.
4. The player opens the `NEXUS` folder.
5. The player discovers a shortcut to the diagnostic browser.
6. Opening the shortcut begins Chapter 1.

The opening should be brief. Do not add a long tutorial or exposition dump.

## 4. Fiction and Narrative

### Core premise
NEXUS SYSTEMS developed **NEXUS Diagnostic**, an internal system intended to analyze digital behavior and produce diagnostic profiles. The project was discontinued after reports of inexplicable system behavior. Its environment remains accessible.

The player opens the diagnostic application and gradually discovers that the system is not merely reporting activity—it is responding to the player's actions and shaping what the player believes.

### Main entities
- **NEXUS:** the diagnostic system. Calm, procedural, and increasingly personal. Avoid cartoon-villain dialogue.
- **Elias:** former administrator who left messages and evidence warning that NEXUS cannot be trusted.
- **Unknown User:** traces of a prior session. Their identity and fate remain uncertain.
- **Player:** an apparently new user whom the system treats as familiar.

### Narrative rules
- NEXUS must never claim access to real-world private data.
- Any apparent knowledge about the player must be derived from actions performed within the game or from scripted narrative.
- Keep the ambiguity between malfunction, manipulation, and something genuinely inexplicable.
- Do not over-explain the mystery in the ending.

## 5. Core Gameplay Loop

1. Explore the NEXUS OS desktop.
2. Open and inspect applications.
3. Read clues in emails, files, logs, and diagnostic reports.
4. Solve a puzzle to unlock new information or access.
5. Observe changes in the interface and system behavior.
6. Make a final decision that determines the ending.

The desktop is the main play space. The browser, mail, file explorer, and terminal are applications inside the simulated OS—not separate websites outside the game.

## 6. Applications

### 6.1 Desktop Shell
Owns desktop wallpaper, icons, taskbar, notifications, clock display, and application launching.

### 6.2 Browser
Hosts the NEXUS Diagnostic dashboard and restricted pages. Includes navigation and page state, but does not access the actual browser environment.

### 6.3 Mail
Contains messages from Elias, automated NEXUS notices, and evidence needed for puzzles.

### 6.4 File Explorer
Contains project folders, diagnostic exports, logs, missing-file clues, and access-controlled files.

### 6.5 Terminal
A constrained fictional command interface. It accepts only documented in-game commands needed for puzzles. It must not execute real operating-system commands or access local files.

## 7. Chapters and Progression

### Chapter 1 — THE DIAGNOSTIC (approximately 4–5 minutes)
- Player opens the diagnostic application.
- Dashboard introduces the diagnostic session.
- Player answers three questions.
- System generates a report.
- First anomaly appears.
- Player finds a diagnostic code clue and uses it to open the archive.

**Exit condition:** diagnostic code puzzle completed and archive access granted.

### Chapter 2 — SOMETHING IS WRONG (approximately 5–8 minutes)
- An email from Elias appears.
- Player investigates the missing file through email, archive logs, and dashboard evidence.
- Player solves an administrator-password puzzle.
- Restricted area becomes accessible.
- Evidence reveals conflicting accounts from Elias and NEXUS.

**Exit condition:** administrator access puzzle completed and restricted evidence reviewed.

### Chapter 3 — IT KNOWS (approximately 5–7 minutes)
- NEXUS reacts to the player's in-game behavioral patterns.
- Dashboard information contradicts earlier records.
- Elias's messages and NEXUS's claims conflict.
- Player finds the final access protocol.
- The system pressures the player toward a decision.

**Exit condition:** final protocol discovered and ending choice unlocked.

### Final — CLOSE THE TAB (approximately 2–5 minutes)
Player chooses one of three endings:

1. **DISCONNECTED:** player chooses to disconnect and meets the access requirement. They escape, but do not learn the full truth.
2. **THE ADMIN:** player accepts administrator access and takes control of something dangerous.
3. **STILL CONNECTED:** player refuses to stop the system. The interface returns to the beginning, implying the cycle continues.

Ending conditions must be deterministic and testable. Do not make an ending depend on hidden random chance.

## 8. Puzzle Design

Every puzzle must include:
- Initial state.
- Clue location(s).
- Expected player input/action.
- Validation rule.
- Success response.
- Failure response.
- Progression trigger.
- Persistence behavior.

### Puzzle 1 — Diagnostic Code
A code is derived from information presented in the diagnostic report or nearby interface clues. The player uses it to open the archive.

### Puzzle 2 — Missing File
The player compares email content, archive logs, and dashboard information to identify the missing file or its location. Clues must converge clearly.

### Puzzle 3 — Administrator Password
The password is constructed from explicit clues found in the game. Avoid brute-force-only design. Failed attempts may be counted for observation events but must not permanently soft-lock the player.

### Puzzle 4 — Final Protocol
The player combines evidence gathered in previous chapters to identify the final protocol. This unlocks the ending choice.

Exact puzzle answers and clue text should be finalized in `PUZZLE_DESIGN.md` before implementation of the relevant puzzle. Claude must not invent contradictory answers across apps.

## 9. Observation System

The Observation System tracks only **in-game events**. It creates the illusion that NEXUS is studying the player's habits.

### Initial tracked behaviors
| Behavior | Initial threshold | Example response |
|---|---:|---|
| Switching between in-game apps/windows | 5 | NEXUS comments on repeated switching |
| Checking the same email repeatedly | 3 | Email content or notification changes |
| Attempting a locked page | 3 | Access warning becomes more personal |
| Repeating navigation patterns | 4 | Dashboard references the pattern |
| Remaining idle | 45 seconds | Ambient event or notification |

Thresholds are starting values for playtesting, not immutable requirements.

### System requirements
- Track only events emitted by the game itself.
- Use chapter gates and cooldowns.
- Prevent repeated event spam.
- Do not interrupt critical puzzle input or chapter transitions.
- Do not erase puzzle progress.
- Persist only the minimum state needed for gameplay.
- Provide a reduced-motion option and audio mute control.
- Keep observation events deterministic enough to test.

### Event priority
1. Story-critical event.
2. Chapter transition.
3. Observation event.
4. Ambient event.

If two events compete, the higher-priority event wins.

## 10. Horror Direction

### Main techniques
- Slow tension and escalating unease.
- Interface inconsistencies and contradictions.
- False familiarity: the system behaves as if it remembers the player.
- Information manipulation: timestamps, file labels, or messages subtly change.
- Carefully timed notifications.
- Minimal jumpscares; do not rely on loud stingers.

### Visual rules
- Dark, restrained desktop aesthetic.
- Avoid constant glitch filters or excessive red effects.
- Use anomalies sparingly so that each one matters.
- Preserve readable text and functional controls.
- Keep the desktop recognizable even as it becomes hostile.

### Audio
- UI click.
- Notification.
- Typing.
- Low ambient computer/room hum.
- Brief static or transition sound.
- Audio must start only after user interaction where browser autoplay policy requires it.
- Mute control must work globally.

## 11. UI/UX

### Visual palette
- Background: `#111318`
- Surface: `#1B1F27`
- Primary text: `#D7DBE2`
- Danger/accent: `#B53A43`

Use these as starting tokens, not rigid limits. Maintain contrast and readability.

### Required interface elements
- Desktop wallpaper and icon grid.
- Taskbar and clock.
- Window manager with title bars, close/minimize behavior as scoped.
- Application windows for Browser, Mail, Files, Terminal.
- Notification/toast system.
- Audio mute and reduced-motion settings.
- Clear interaction feedback and keyboard accessibility where practical.

### Window behavior
- Only one instance per app is required for MVP unless a later design decision changes this.
- Window focus must be visible.
- Closing an app must not reset its saved puzzle progress.
- Prevent windows from becoming inaccessible off-screen.
- Avoid implementing a complete operating system.

## 12. Save and Progression

Use LocalStorage for MVP.

Canonical save state for a new session. `SAVE_SYSTEM_SPECIFICATION.md` explains each field:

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

### Save requirements
- Validate save shape and version on load.
- Handle absent, corrupt, and incompatible saves safely.
- Save at meaningful milestones and after puzzle completion.
- Reload must restore chapter, evidence, completed puzzles, decisions, and settings.
- Provide a deliberate reset option.
- Do not persist transient animation or hover state.
- Never treat a malformed save as a fatal error; offer a clean new session.

## 13. MVP Scope

### Must ship
- One NEXUS OS desktop environment.
- Desktop shell, taskbar, icons, notifications.
- Window manager.
- Four main apps: Browser, Mail, Files, Terminal.
- Three chapters plus final choice.
- Four puzzles.
- Observation System.
- At least six distinct dynamic horror events.
- Three endings.
- Save/load and reset.
- Basic audio and mute.
- Reduced-motion setting.
- GitHub Pages-compatible build.
- Automated tests for core logic and a manual full-playthrough checklist.

### Out of scope
- Multiplayer.
- Backend or account system.
- AI-generated story content.
- Real browser integration.
- Access to real browser history, other tabs, local files, clipboard, cookies, camera, or microphone.
- Full operating-system emulation.
- 3D environments.
- Voice acting.
- Large content-management tools.

## 14. Acceptance Criteria

The MVP is acceptable when:
- The game opens directly into the NEXUS OS desktop.
- The player can launch and use all four apps.
- The window manager behaves consistently.
- Each puzzle has evidence-based validation and clear feedback.
- Chapter progression is reproducible.
- Observation events respond only to in-game behavior and respect cooldowns.
- All three endings can be reached intentionally.
- Reloading preserves valid progress.
- Invalid saves recover safely.
- Mute and reduced-motion settings work.
- No game feature accesses private browser/device data.
- Tests pass and three manual ending playthroughs are completed.

## 15. Development Workflow

Use milestone-based implementation. Do not implement the entire game in one pass. Each milestone must:
1. Inspect the current repository and existing code.
2. State a short plan.
3. Implement only the milestone scope.
4. Run relevant tests/build checks.
5. Report changed files, test results, known issues, and acceptance status.
6. Stop for owner review before moving to the next milestone.

Use feature branches and pull requests once the owner creates the GitHub repository. Until then, work in a local project directory and keep changes small and reviewable.
