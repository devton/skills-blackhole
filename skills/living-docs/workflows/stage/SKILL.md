id: living-docs.workflow.stage

# stage

## Goal
Add a stage that draws one of the product's real screens beside a step, on demo data, in both layouts.

## Scope
- Applies to: `src/components/DocsStage.tsx` and the demo data it needs.
- Does not cover: changing the product's component itself, except to let it take data from outside (a prop, a store
  preset, an injectable API) when it cannot today.

## Triggers
- A step needs a screen no stage draws; [topic](../topic/SKILL.md) or [update](../update/SKILL.md) asks for one.

## Inputs
- The component (or demo view, or animation) to show, the steps that use it and what each `arg` opens.

## Invariants
- The product's own component, never a screenshot or a copy ([reference/stages.md](../../reference/stages.md)).
- Demo data is fictional, shared with the other stages, and never leaves the page (no real API calls, no writes).
- One `case "<name>":` per stage (the guard test reads them). Names are short, lowercase: `members`, `billing`.

## Procedure
1. Pick the kind: component in `<Win>`, live demo with a view, files, or animation driven by `run / len`.
2. Component: find how it gets data. Prefer, in order: props; a store you can preset before mount; a fetch/API layer you
   can point at a docs-only fake. Install the fake only inside the stage (an effect, or a wrapper that waits for it).
3. Add the `case`, with a window title that is the reader's path to the screen in their language
   (`Settings → Members`). Use `scroll` for long screens and `focus` (a selector) to walk parts of it by step.
4. Make it fit: check it at the stage's computer size (about 790×820 in a 1440×900 view) and phone size (about
   374×420). Use container queries or a scaled frame when the component assumes a full page.
5. Animated stages: map `run / len` (0..1) onto the animation's own timeline; never start a clock of your own.
6. Point the steps at it (`stage`, `arg`), run the guard test, and look at it in both layouts and both themes.

## Outputs
- A new `case` in DocsStage.tsx, its demo data, and the steps that use it.

## Review gate
- [ ] It is the product's component (import from the product's code), on demo data.
- [ ] No network request leaves the page while the stage is shown (check the browser's network log).
- [ ] Fits the computer and phone stage, light and dark; no console error.
- [ ] Guard test passes.

## References
- [SKILL.md](../../SKILL.md), [stages](../../reference/stages.md), [anatomy](../../reference/anatomy.md#progress)
