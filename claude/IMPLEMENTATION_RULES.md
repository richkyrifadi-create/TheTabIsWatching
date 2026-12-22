# Implementation Rules

1. Read the GDD and relevant subsystem documents before coding.
2. Desktop-first: NEXUS OS is the host environment; apps are children of the desktop.
3. One app instance per app for MVP.
4. Centralize window z-order and lifecycle in WindowManager.
5. Keep story content and puzzle definitions separate from UI rendering.
6. Observation events consume explicit in-game events only.
7. EventDirector resolves priority and cooldown before presentation.
8. Save only durable serializable state.
9. Audio must be optional and globally muteable.
10. Reduced-motion preference must be respected.
11. No real device/browser data access or external telemetry.
12. Do not invent puzzle solutions; author and document them first.
13. Test core logic without requiring a browser DOM.
14. Keep the app usable after each milestone.
15. Report actual verification results; never fabricate test coverage.
