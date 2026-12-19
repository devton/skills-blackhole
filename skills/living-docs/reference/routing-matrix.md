# Routing matrix

| Request | Files touched | Command |
|---|---|---|
| "add docs like this to <project>", "set up /docs", "interactive docs" | new `src/data/docs.ts`, `Docs.tsx`, `DocsStage.tsx`, `docs.css`, pages, test, the project's own skill | `/living-docs setup` |
| "write a page about X", "the docs miss X", "rewrite this topic", "split this topic" | `src/data/docs.ts` (topics, steps, aliases) | `/living-docs topic` |
| "show the real screen of X in the docs", "this step needs a stage" | `DocsStage.tsx`, demo data | `/living-docs stage` |
| a pull request changes what a person sees or does; "update the docs for PR N"; a `soon` PR merged or closed | `src/data/docs.ts` (steps, `soon`, NEWS) | `/living-docs update` |
| "check the docs", "prints", before handing any of the above over | build, test, prints | `/living-docs review` |

Mixed requests: `setup` first, then `stage` for each new stage, then `topic`, then `review`. A product change runs
`update` inside the same pull request, then `review`.
