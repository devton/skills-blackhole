id: living-docs.workflow.topic

# topic

## Goal
Write, rewrite or split a topic so that a reader understands one idea of the product in a few steps, each beside the
real screen.

## Scope
- Applies to: `DOCS`, `DOC_ALIASES` and `DOC_FILES` in `src/data/docs.ts`.
- Does not cover: a new stage (see [stage](../stage/SKILL.md)); per-PR updates (see [update](../update/SKILL.md)).

## Triggers
- "The docs miss X", "write a page about X", "this topic is too long", "the docs explain the screen, not the product".
- Analytics show readers stop at one step (`docs-step` reached vs `docs-end`).

## Inputs
- The subject, the product's current behaviour (merged code, not plans), its screens and their words in each language.

## Invariants
- [reference/voice.md](../../reference/voice.md) and rules 1, 2, 4, 5, 6 and 9 of [SKILL.md](../../SKILL.md#rules-testable).
- Only merged behaviour reads as live; anything from an open PR is `soon: <n>`.
- A slug, once public, never disappears: rename or split = new slug + `DOC_ALIASES[old] = new`.

## Procedure
1. Say the topic's idea in one line: that is the `lead`. If it takes two ideas, it is two topics.
2. List 3 to 9 steps, from the idea to the details: what it is, where you see it, how you use it, where it lives (file,
   API), the edge a reader will hit. A step per click is too many; a step per screen area is right.
3. For each step pick the stage ([reference/stages.md](../../reference/stages.md)) and its `arg`. Consecutive steps on
   the same screen share the stage, so it stays mounted and only moves (`focus`, `arg`).
4. Check every screen word against the product in each language (grep its i18n or components); copy them exactly.
5. Write the primary language, then the others, in the same edit. Concept line, one-sentence title, one paragraph.
6. Place the topic in `DOCS` by reading order. Splitting or renaming: add the alias; move What's new lines to the new
   topic and step.
7. Run the guard test; build and read the topic on a computer and a phone, in each language.

## Outputs
- `src/data/docs.ts` changed; a stage request for [stage](../stage/SKILL.md) if a step needs a screen that has none.

## Review gate
- [ ] The lead says one idea; 3 to 9 steps; each step has a stage that shows what it says.
- [ ] Screen words match the screen in every language.
- [ ] Nothing from an open PR reads as live.
- [ ] Guard test passes; old slugs still open.

## References
- [SKILL.md](../../SKILL.md), [voice](../../reference/voice.md), [content-model](../../reference/content-model.md)
