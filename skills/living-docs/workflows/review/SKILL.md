id: living-docs.workflow.review

# review

## Goal
Check the docs against the rules of this pattern and hand the owner prints of desktop and phone in every language.

## Scope
- Applies to: a local build or a published site that uses this pattern.
- Does not cover: publishing (the project's deploy, with the owner's ok).

## Triggers
- End of [setup](../setup/SKILL.md), [topic](../topic/SKILL.md), [stage](../stage/SKILL.md) or
  [update](../update/SKILL.md).
- "Check the docs", "send prints".

## Inputs
- The build (served locally, e.g. a static server on the build output) or URL, and the topics changed.

## Invariants
- Demo data only in the prints.
- A failing rule is listed with file and line, not "looks fine".

## Procedure
1. `node --experimental-strip-types --test tests/docs.test.ts` passes.
2. Every address answers: `/docs`, each `/docs/<slug>`, each alias, and the same under each other language.
3. Playwright prints, console without errors:
   - computer 1440×900: the index, and each changed topic with a middle step under the reading line (press ↓ to reach
     it), in every language, light and dark;
   - phone 390×844 (`isMobile`, `hasTouch`): the same topics after ▶ once;
   - deviceScaleFactor 2 for the owner, 1 for your own checks.
4. Check the rules 1 to 12 of [SKILL.md](../../SKILL.md#rules-testable) on the prints and in the code:
   - each stage shows what its step says (rule 3), and is an import of the product's code, not an image;
   - screen words in the steps exist in the product's screens (grep them) in each language (rule 5);
   - every `soon` names an open PR (`gh api repos/<owner>/<repo>/pulls/<n> --jq .state`) (rule 6);
   - `grep -n "—" src/data/docs.ts` is empty (no em dashes, voice).
5. List what fails, go back to the workflow it came from, repeat until it passes.
6. Hand the prints to the owner.

## Outputs
- Prints (in the project's prints folder) and the list of rules checked, each pass or fail.

## Review gate
- [ ] Guard test passes; every address answers.
- [ ] 12 rules checked, each with pass or fail.
- [ ] Prints of computer and phone, every language, nothing cut or overlapping, no console error.

## References
- [SKILL.md](../../SKILL.md), [anatomy](../../reference/anatomy.md), [design-system](../../reference/design-system.md),
  [voice](../../reference/voice.md)
