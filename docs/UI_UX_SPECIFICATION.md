# UI/UX Specification

## Visual direction
Fictional late-generation desktop OS with restrained, believable interface design. It should feel like a real desktop environment, but must not copy Windows/macOS branding or exact layouts.

## Desktop
- Full-viewport desktop.
- Dark, atmospheric wallpaper.
- Small icon group with clear labels.
- Bottom taskbar with NEXUS OS mark, open-app indicators, clock, and status area.
- Initial boot/initialization transition.
- Opening notification: “Welcome back. Your previous session was not properly terminated.”

## Windows
- Consistent title bar and controls.
- Active/inactive window styling.
- Centralized z-order.
- Draggable windows are desirable if they can be implemented accessibly and reliably; otherwise use fixed, responsive positions for MVP.
- Window dimensions must adapt to smaller desktop viewports without hiding critical controls.

## Interaction
- Click desktop icons to launch apps.
- Click taskbar indicators to focus/minimize/restore apps.
- Close windows without losing game progress.
- Show clear focus and hover states.
- Keyboard focus must remain visible.

## Typography and color
Starting palette:
- `--color-bg: #111318`
- `--color-surface: #1B1F27`
- `--color-text: #D7DBE2`
- `--color-danger: #B53A43`

Use a readable sans-serif for UI and optional monospace for terminal/logs. Maintain accessible contrast.

## Horror effects
- Use small, intentional changes: altered timestamps, unexpected notifications, subtly changed labels, contradictory text.
- Avoid constant flicker, intense flashing, or motion that can cause discomfort.
- Respect `prefers-reduced-motion` and the in-game reduced-motion setting.
- Never make essential text unreadable.

## Audio
- Audio starts only after an explicit user interaction if required by browser policy.
- Global mute toggle.
- Audio failure must not affect game progression.
