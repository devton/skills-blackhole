id: living-docs.workflow.setup

# setup

## Goal
Put the living-docs pattern into a project: `/docs` in every language, a first set of topics with real stages, the
guard test, and the per-PR rule in the project's own skill.

## Scope
- Applies to: a web product with React (or room for a React island) and a public or demo build of its screens.
- Does not cover: deploying the site (the project's own deploy, with the owner's ok); marketing pages.

## Triggers
- "Set up docs like this", "interactive docs for <project>", "/docs with the real screens".

## Inputs
- `product`: the product's name as the reader sees it.
- `langs`: languages, primary first (default `["en", "pt"]`).
- `host`: Astro, Vite/SPA or Next (see [templates/src/pages/README.md](../../templates/src/pages/README.md)).
- `demo` (optional): the address of a public demo that accepts `?view=`.
- `palette` (optional): the product's colours to map onto the tokens.

## Invariants
- The rules in [SKILL.md](../../SKILL.md#rules-testable). Templates are copied, then made the project's own: no
  `<Product>`, no example topics left behind.
- Stages are the product's own components; do not copy product code into the docs.
- Demo data is fictional ([reference/stages.md](../../reference/stages.md#demo-data)).

## Procedure
1. Read the product: its home, its main screens, its README. List its 4 to 8 ideas (how it is organized, who does
   the work, how to get in, the main areas) and one thing a customer builds end to end. That list is the topics, in
   reading order ([reference/voice.md](../../reference/voice.md)).
2. Copy from [templates/](../../templates/):
   - `src/data/docs.ts`, `src/components/Docs.tsx`, `src/components/DocsStage.tsx`, `src/styles/docs.css`,
     `tests/docs.test.ts` to the same paths (fix imports to the project's aliases);
   - the pages for `host`, one set per language.
3. Set `LANGS`, the `UI` words and `product`; map `palette` onto the `--d-*` tokens (or point them at the product's
   existing variables), checking contrast in both themes. If the product already loads Tailwind, drop the
   `@import "tailwindcss"` line from `docs.css` and import the file after the product's own CSS.
4. Stages: keep `demo` if there is one (set `DEMO_URL`); replace `ExampleList` with the product's components and `Files`
   with its file viewer if it has one; add more with [stage](../stage/SKILL.md). Delete example stages no step uses.
5. Write the topics with [topic](../topic/SKILL.md). Delete the example topics, `NEWS` and `DOC_FILES` entries; start
   `NEWS` empty or with the last few changes customers noticed.
6. Add the test to the project's test command. Link `/docs` from the product's header and footer.
7. Put the per-PR rule into the project's own skill: copy [templates/workflow-docs.md](../../templates/workflow-docs.md)
   to its `workflows/docs/SKILL.md` (paths adjusted) and add a hard rule to its entry skill: "every user-facing PR
   updates the docs in the same PR". If the project has no skill, put the rule in its root agent doc.
8. Close with [review](../review/SKILL.md).

## Outputs
- The files above, the pages per language, a link to `/docs` in the product, the per-PR rule in the project's skill.

## Review gate
- [ ] `tests/docs.test.ts` passes and runs with the project's tests.
- [ ] No `<Product>`, example topic, example stage or example news left (`grep -rn "<Product>\|ExampleList\|Weekly report" src`).
- [ ] Every address (index, each topic, each alias, each language) answers 200 after a build.
- [ ] The project's skill carries the per-PR rule.
- [ ] [review](../review/SKILL.md) passed.

## References
- [SKILL.md](../../SKILL.md), [anatomy](../../reference/anatomy.md), [content-model](../../reference/content-model.md),
  [stages](../../reference/stages.md), [design-system](../../reference/design-system.md)
