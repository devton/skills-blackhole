id: living-docs.workflow.update

# update

## Goal
Keep the docs true to the product in the same pull request that changes it: open work shows as soon, merged work
reads as live, and customers see the change in What's new.

## Scope
- Applies to: every pull request that changes what a person sees or does (a screen, a flow, a file format, a key, an
  API or tool action, a limit they meet); every merge or close of a PR a step marks `soon`.
- Does not cover: internal refactors, tests, deploy scripts.

## Triggers
- A user-facing pull request is opened or updated.
- A pull request named in a `soon` merges or closes.
- "Update the docs for PR N".

## Inputs
- The diff, the PR number, whether it is merged.

## Invariants
- **Merged = live.** A step about an open PR carries `soon: <n>`; its What's new line, if any, `soon: true`.
- **When it merges:** drop `soon` from the step and the news line, and rewrite the live steps it changed (the steps it
  replaces go). **When it closes unmerged:** remove its steps and news line.
- What's new follows [reference/voice.md](../../reference/voice.md#whats-new): customer words, at most 90
  characters, nothing technical, no security fixes or plumbing.
- Screen words follow the product's screen in every language.

## Procedure
1. From the diff, list what a person now sees or does differently. Nothing? Stop: no docs change.
2. Find the topics and steps it touches (`grep` the screen words in `src/data/docs.ts`). No step fits: add one to the
   closest topic ([topic](../topic/SKILL.md)); a new area gets a new topic.
3. Write or rewrite the steps in every language. If the PR is open, mark new steps `soon: <n>`; for a step that changes
   behaviour already live, add the new step as `soon` beside the live one and swap them at merge.
4. If a customer would notice, add one What's new line at the top (today's date, `pr`, `topic`, `step`, text).
5. If the change needs a screen no stage draws, run [stage](../stage/SKILL.md).
6. Sweep: for every `soon` in the file, check that PR's state; apply the merge or close rule.
7. Run the guard test; build and read the changed steps in every language.

## Outputs
- `src/data/docs.ts` (steps, `soon`, `NEWS`, `DOC_FILES`) and, when needed, a stage, in the same PR as the change.

## Review gate
- [ ] Guard test passes.
- [ ] Nothing from an open PR reads as live; every `soon` names a PR that is still open.
- [ ] What's new lines are short, newest first and customer facing.
- [ ] All languages say the same thing.

## References
- [SKILL.md](../../SKILL.md), [voice](../../reference/voice.md), [content-model](../../reference/content-model.md)
- [templates/workflow-docs.md](../../templates/workflow-docs.md): this contract, ready for a project's own skill
