# Horror Event Design

## Event categories
1. **Interface anomaly:** a label, timestamp, or status changes.
2. **System notification:** a short NEXUS message appears.
3. **Narrative contradiction:** two sources disagree.
4. **Behavioral response:** NEXUS comments on a repeated in-game action.
5. **Ambient event:** low-intensity audio or visual cue.

## Initial event concepts
1. First-session contradiction: “previous session was not properly terminated.”
2. Dashboard report briefly displays an unexpected status.
3. Repeated email check causes one line to change.
4. Locked-page attempts trigger a more personal warning.
5. Repeated app switching triggers a NEXUS notification.
6. Idle period triggers a subtle notification or status change.
7. Elias message appears to have a timestamp later than the current session.
8. A file label changes after the player has reviewed it.

At least six distinct events are required for MVP. Events 7–8 are optional if scope becomes tight.

## Event schema
Each event should define:
- `id`
- `chapter`
- `trigger`
- `priority`
- `cooldownMs` or one-time flag
- `presentation`
- `durableEffects`
- `conditions`

## Anti-spam and safety
- Never stack multiple notifications in a rapid burst.
- Never interrupt puzzle submission or critical chapter transition.
- Avoid intense flashing and loud sudden audio.
- Respect mute and reduced-motion settings.
- Events may only react to in-game actions.
