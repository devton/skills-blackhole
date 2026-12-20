id: "<project>.workflow.docs"

# Workflow: docs

<!-- Copy to the project's own skill as workflows/docs/SKILL.md, fix the paths, and add to its entry skill the hard
     rule: "Every pull request that changes what a person sees or does updates /docs (src/data/docs.ts) in the same PR:
     merged behaviour as live, an open PR's as `soon`, and a short customer-facing What's new line. tests/docs.test.ts
     guards it." Pattern: living-docs. -->

## Goal

Keep the docs at `/docs` (`src/data/docs.ts`, drawn by `src/components/Docs.tsx` and `DocsStage.tsx`) true to what the
product does, in the same pull request that changes it.

## Scope

- Applies to: every pull request that changes what a person sees or does: a screen, a flow, a file format, a key, an
  API or tool action, a limit they meet.
- Does not cover: internal refactors, tests, deploy scripts.

## Triggers

- A pull request changes something a person sees or does.
- A pull request that a step marks `soon` merges or closes.

## Inputs

- The diff, the PR number and whether it is merged or still open.

## Invariants

- Every text in every language (`{ en, pt }` side by side).
- **Merged = live.** Only merged behaviour is told as live. A step about an open PR carries `soon: <PR number>` (the
  page shows "soon"), and its What's new line, if it has one, `soon: true`. Never describe an open PR as live.
- **When it merges**, drop `soon` from the step and the news line, and rewrite the live steps it changed. When it
  closes without merging, remove them.
- What's new is customer facing: one short line in the customer's words for a change they notice, newest first,
  pointing at the step that explains it. No technical detail, no security fixes or plumbing.
- A step shows the real screen: reuse a stage of `DocsStage.tsx` (real components on demo data, the live demo with a
  view), or add one there. A file a `files` step opens lives in `DOC_FILES`.
- Screen words follow the product: the docs name buttons and menus as the screen writes them.

## Procedure

1. Find the topic and steps the change touches (`grep` the screen words in `src/data/docs.ts`). No step fits: add one
   to the closest topic, or a topic when it is a new area.
2. Write the step in every language. Mark `soon` if the PR is not merged.
3. If a customer would notice the change, add a short What's new line in their words.
4. Run `node --experimental-strip-types --test tests/docs.test.ts`.
5. Build and look at the changed pages in every language, on a computer and a phone.

## Outputs

- `src/data/docs.ts` (steps, `NEWS`, `DOC_FILES`) and, when needed, a stage in `DocsStage.tsx`, in the same PR.

## Review gate

- [ ] `tests/docs.test.ts` passes.
- [ ] Nothing from an open PR reads as live; What's new lines are short and customer facing.
- [ ] All languages say the same thing.

## References

- The project's entry skill.
