# Design system

Calm, light by default with a full dark theme, one accent, product screens as the only imagery. Tokens:
[templates/src/styles/docs.css](../templates/src/styles/docs.css). Swap the values for the product's own palette; keep
the roles and the names.

## Tokens

| Token | Light | Dark | Role |
|---|---|---|---|
| `--d-bg` | `#f6f7f9` | `#0e1015` | stage backdrop, hovers (`bg-muted`) |
| `--d-panel` | `#ffffff` | `#151821` | page, header, nav, windows (`bg-background`) |
| `--d-fg` | `#14171f` | `#e8eaf0` | titles, active items |
| `--d-muted` | `#6b7280` | `#9097a5` | step text, leads, mono labels |
| `--d-line` | `#d9dde4` | `#2c313d` | every 1px line |
| `--d-accent` | `#2f5fe0` | `#7f9dff` | concept line, active nav, current dot, primary button |
| `--d-accent-soft` | `#e8eefc` | `#1c2540` | active nav and chip background |
| `--d-accent-line` | `#a9bdf3` | `#3d5296` | card hover outline |
| `--d-run` / `--d-wait` / `--d-off` | green / amber / grey | | status dots, only if the product has states |

Theme: `prefers-color-scheme`, overridden by `<html data-theme="light|dark">`, kept in `localStorage("docs.theme")` and
applied by an inline script in the page head before first paint.

## Type

- Sans (Inter) for titles and text; mono (JetBrains Mono) for every label that counts or names: `docs · 02`, `2/4`,
  dates, the "soon" pill, chips, window titles, file paths.
- Sizes: index headline 2.6rem; topic title 2rem; step title 1.5rem (22px on a phone); step text 15px (14.5px phone),
  relaxed line height, muted; concept line 12.5px, medium, accent; mono labels 11 to 11.5px.
- Tight tracking on titles, `leading-[1.1]`.

## Pieces

| Piece | Look |
|---|---|
| Card (`.docs-card`) | white, 4px radius, 2px accent edge on the left, hairline outline and a 1 to 3px shadow; hover = accent outline |
| Chip (`.docs-chip`) | pill, 1px line, mono 11.5px, muted; hover = foreground |
| Soon pill (`.docs-pill`) | pill, dashed line, mono 10px, muted. The only dashed thing on the page |
| Window (`.docs-win`) | 12px radius, 1px line, title bar with three dots and a mono title, the one big shadow on the page; 8px inset (16px from 640px) |
| Stage pager | floating pill bottom right: ↑ `2/4` ↓ |
| Phone bar | fixed, blurred background, ◀ outline, dots, ▶ accent |
| Nav step marker | 2px accent line on the left of the current step |

## Motion

Only: the stage fade (0.5 s) when a run starts, the 300 ms opacity of steps, smooth scroll to a step, the dots'
width. All off with `prefers-reduced-motion` (and the phone's per-step playback jumps to the end).

## Don'ts

- No hero images, illustrations or icons beside steps: the stage is the picture.
- No second accent; status colours only where the product itself shows states.
- No cards inside the text column; a step is plain text.
- No screenshots as stages.
