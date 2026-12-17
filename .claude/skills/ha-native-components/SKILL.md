---
name: ha-native-components
description: Use whenever you add or change a field, dropdown, switch, picker or button in the dashboard editor (frontend/src/components/editor) or any other settings UI of Better Wall Dashboard. Home Assistant's own components are required wherever HA has one; plain HTML controls are only a fallback.
---

# Home Assistant's own components, wherever it has one

The editor must look and behave like every other Home Assistant settings page.
That is a rule of this project, not a style preference (CLAUDE.md, section 6,
"Borrowing Home Assistant's own components").

## What to use

| Need | Use | Never |
| --- | --- | --- |
| Text, URL, password | `TextField` (fields.tsx) | `<input type="text">` |
| Dropdown | `SelectField` (`select` selector, `mode: 'dropdown'`) | `<select>` |
| Several values as chips | `ChipListField` | comma-separated `<input>` |
| Number / slider | `NumberField` / `RangeField` | `<input type="number|range">` |
| On/off | `CheckField` (`boolean` selector, HA's switch) | `<input type="checkbox">` |
| Entity | `EntityField` (filter by `domains` / `integration`) | `<input list>` with a datalist |
| Icon | `IconField` | text box for `mdi:` |
| Colour, time, media | `ColorField`, `TimeField`, `MediaField` | the browser's pickers |
| Anything else HA has a selector for | `HaSelector` with that selector, plain control as fallback | a hand-made control |
| Button | `HaButton` | a styled `<button>` for a form action |
| Icon | `Icon` (draws `ha-icon`) | inline SVG paths for mdi icons |

If no wrapper fits, write a new one in `fields.tsx` that draws the matching
`ha-selector` when `useHaControls()` is true and a plain control otherwise.
Do not put a bare `<select>`, `<input>` or checkbox into a screen, not even for
one option.

## Why there are plain controls at all

`ha-selector` and the controls it draws are registered lazily by Home
Assistant. `lib/haControls.ts` coaxes them in (card helpers → a card's
`getConfigElement()` → drawing that editor unseen if needed) and waits for
`ha-selector` and the parts it imports. Until then, and on the dev server, the
plain controls stand in. They are a fallback, never the design.

## Checks before you finish

1. `npm run check` and `npm run build` in `frontend/`.
2. Open the editor against a real Home Assistant (a local `hass -c <scratch>`
   on another port, never the user's own instance) and confirm the new field
   is HA's: inside the page, `document.querySelectorAll` through shadow roots
   should find `ha-selector`, and no `select` element of ours.
3. After a Home Assistant upgrade, repeat step 2 on the editor's General,
   Pages and Buttons screens. A dropdown that suddenly looks like the
   browser's own means `haControls.ts` fell back — fix the loader, do not
   restyle the fallback.
