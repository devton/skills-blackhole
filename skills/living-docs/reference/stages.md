# Stages

A stage draws the real thing beside a step. Code: [DocsStage.tsx](../templates/src/components/DocsStage.tsx). One
`case "<name>":` per stage; `step.arg` tells it what to open.

## Kinds, in order of preference

| Kind | When | How |
|---|---|---|
| **Component** | the step is about one screen, panel or dialog | mount the product's own component inside `<Win title="Settings → X">` on demo data. The title is the path the reader clicks to get there, in their language. |
| **Live demo** | the step is about moving around the whole product, or a view of it | `<Demo view=...>`: the product's public demo in an iframe, drawn at 1280px and scaled to the stage, so a phone sees the desktop layout instead of a cramped one. The demo reads `?view=` to open on a view. |
| **Files** | the step is about a file, a format or a setting stored as a file | the product's file viewer on `DOC_FILES` (fictional content); `arg` = the path opened. |
| **Animated** | the step tells a sequence (setup, a run, a flow) the product already animates (home page, onboarding) | the product's own animation, driven by `run / len` (0 to 1) instead of the clock: scrolling plays it, scrolling back rewinds it. |

Never a screenshot (it goes stale silently) and never a mock drawn only for the docs (it lies the day the screen
changes). If the product has no component for it yet, the step waits for it.

## Demo data

- Components that load data get it from a fake API or store filled with demo data, installed only on the docs page
  (e.g. a fetch handler for the docs' own paths, or a store preset before mount).
- Fictional and plausible: `Ana`, `Acme`, `example.com`, IPs from 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24.
- The same demo data across stages, so the reader meets the same names on every page.
- Writes stay local: the reader can play ("this is the real screen, try it") and nothing leaves the page.

## Behaviour

- **Runs**: consecutive steps with the same stage keep it mounted; it gets `run` (index in the run + fraction) and
  `len`. Use it to continue an animation or to move the same screen to another part (`focus` / `arg`) instead of
  reloading it.
- **Focus**: `<Win focus="#some-part">` scrolls the window body to that element when the step changes, so a long
  settings screen can be walked part by part.
- **Fade**: a new run fades in (0.5 s); a step change inside a run does not flash.
- **Sizes**: the stage is the right column (about 55% of a 1440px view) on a computer and half the height on a phone;
  components inside `<Win>` should work in both (container queries help).
- **Iframes** load lazily; a demo the reader can click is fine, it lives in its own page.

## Adding one

See [workflows/stage](../workflows/stage/SKILL.md).
