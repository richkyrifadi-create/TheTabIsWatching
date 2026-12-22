# Story and Dialogue Specification

## Tone
Procedural, calm, and unsettling. NEXUS speaks as if every action is normal. Elias is cautious and specific, not melodramatic. Avoid overusing phrases like “I am watching you.”

## Narrative beats
1. Desktop boot implies a previous session.
2. Diagnostic session creates a baseline.
3. First anomaly suggests the system has access to records it should not have.
4. Elias's message reframes the diagnostic as a behavioral experiment.
5. Contradictory records make both Elias and NEXUS unreliable.
6. NEXUS begins reacting to in-game patterns.
7. Final protocol exposes the choice: disconnect, take control, or remain connected.

## Content rules
- Do not imply actual access to the player's device or private data.
- Any personalized-seeming line must be triggered by a defined in-game event or be clearly scripted.
- Keep messages short enough to read in a simulated desktop UI.
- Store dialogue/content separately from rendering code.
- Maintain a dialogue/content ID list so tests can refer to stable IDs.

## Dialogue implementation checklist
Before implementing a line, record:
- Content ID.
- Speaker.
- App/location.
- Chapter gate.
- Trigger.
- Whether it is one-time or repeatable.
- Whether it changes durable state.
