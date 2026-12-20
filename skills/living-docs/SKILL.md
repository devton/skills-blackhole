---
name: living-docs
description: Product docs told as short steps beside the product's real screens, in two languages, updated in the same PR as every change. Use to set up, write, extend, update or review docs in this pattern.
version: 1.0.0
author: skills-blackhole
license: MIT
---

# living-docs

A pattern for a product's docs at `/docs`: each topic is a short walk of a few steps. On a computer the text scrolls in
the middle and, on the right, a **stage** shows the product's real screen for the step under the reading line (the same
components the product uses, on demo data). On a phone the stage sits on top and ◀ ▶ or a swipe walk the steps. Every
text is written in two languages side by side. The docs change in the same pull request as the product: a change that
is not merged yet shows as **soon**, and a short, customer-facing **What's new** list on the docs' home points at the
step that explains it. A test keeps it whole.

Reference stack: React 19 + Tailwind 4 + lucide-react, in any host that serves a page per address (Astro, Vite, Next).
The templates have no other dependency.

## What lives here

| Piece | File | Explained in |
|---|---|---|
| Content model (topics, steps, What's new, aliases, UI words) | [templates/src/data/docs.ts](templates/src/data/docs.ts) | [reference/content-model.md](reference/content-model.md) |
| Docs reader (index, topic, nav, scroll, phone bar) | [templates/src/components/Docs.tsx](templates/src/components/Docs.tsx) | [reference/anatomy.md](reference/anatomy.md) |
| Stages (window frame, live demo, files, animated) | [templates/src/components/DocsStage.tsx](templates/src/components/DocsStage.tsx) | [reference/stages.md](reference/stages.md) |
| Tokens, light and dark | [templates/src/styles/docs.css](templates/src/styles/docs.css) | [reference/design-system.md](reference/design-system.md) |
| Guard test | [templates/tests/docs.test.ts](templates/tests/docs.test.ts) | [reference/content-model.md](reference/content-model.md#what-the-test-holds) |
| Pages (one per topic and language) | [templates/src/pages/](templates/src/pages/) | [workflows/setup](workflows/setup/SKILL.md) |
| Per-PR rule for the host project's own skill | [templates/workflow-docs.md](templates/workflow-docs.md) | [workflows/update](workflows/update/SKILL.md) |
| How to write | | [reference/voice.md](reference/voice.md) |

## Orchestrator

1. Classify the request with [reference/routing-matrix.md](reference/routing-matrix.md).
2. Load only the chosen workflow's contract.
3. Always close through [review](workflows/review/SKILL.md): the guard test passes and there are prints of desktop and
   phone in both languages before handing over.

## Command routing (router-only)

Invocation: `/living-docs <cmd>`. If the agent does not parse subcommands, take `<cmd>` from the message.

| cmd | contract |
|---|---|
| `setup` | [workflows/setup/SKILL.md](workflows/setup/SKILL.md): put the pattern into a project |
| `topic` | [workflows/topic/SKILL.md](workflows/topic/SKILL.md): write or rewrite a topic and its steps |
| `stage` | [workflows/stage/SKILL.md](workflows/stage/SKILL.md): add a stage that draws a real screen |
| `update` | [workflows/update/SKILL.md](workflows/update/SKILL.md): bring the docs in step with a pull request |
| `review` | [workflows/review/SKILL.md](workflows/review/SKILL.md): check against the rules, with prints |

No aliases outside this table.

## Rules (testable)

1. **Explain how the product works, not one screen of it.** Topics are the product's ideas (how it is organized, who
   does the work, how to get in, how to build X). A screen, view or skin is one step inside a topic, never the frame
   of the whole docs.
2. **A topic is a short walk:** a title, a one-line lead and 3 to 9 steps. A step is a concept line (what it shows,
   `A · B`), a title (one sentence) and a text (one paragraph).
3. **Every step has a stage**, and the stage is the real thing: the product's own component on demo data, the live
   demo framed and scaled, or the product's own animation driven by the step. Never a screenshot or a mock drawn only
   for the docs.
4. **Every text in both languages**, side by side in the same object (`{ en, pt }`), not through the app's dictionary:
   they are written and rewritten together. The guard test fails on a missing language.
5. **Screen words are the screen's words.** Buttons, menus and paths are named exactly as the product writes them, in
   each language. What the product does not name on screen, the docs do not name either.
6. **Merged = live.** Only merged behaviour reads as live. A step about an open pull request carries `soon: <number>`
   and shows a dashed "soon" pill; when it merges, `soon` goes and the steps it changes are rewritten; when it closes
   unmerged, the step goes.
7. **What's new is for customers:** newest first, at most 90 characters, no PR numbers, paths, file names or code, no
   security fixes or plumbing. Each line opens the step that explains it.
8. **Docs change in the same pull request** as any change a person sees or does. The host project's own skill carries
   this as a hard rule ([templates/workflow-docs.md](templates/workflow-docs.md)).
9. **Addresses never break.** A topic renamed or split keeps its old slug in `DOC_ALIASES`.
10. **Demo data is fictional and marked**; no real customer, account, key or address appears in a step or a stage.
11. **Layout:** computer = topics nav 220px | text 320 to 400px | stage (sticky, the rest); the step whose top passed
    the middle of the view drives the stage; the others fade to 35%. Phone (under 1024px) = topic chips, stage on top
    (half the view), text below, fixed bar with ◀, dots, ▶.
12. **Navigation:** ↑ ↓ ← → and j/k walk the steps, clicks on the nav jump, the last step offers the next topic.
    Motion respects `prefers-reduced-motion`.

## References

- [reference/anatomy.md](reference/anatomy.md), [reference/content-model.md](reference/content-model.md),
  [reference/stages.md](reference/stages.md), [reference/design-system.md](reference/design-system.md),
  [reference/voice.md](reference/voice.md)
- [reference/routing-matrix.md](reference/routing-matrix.md), [reference/role-contracts.md](reference/role-contracts.md)
- [docs/runbooks/agent-role-system.md](docs/runbooks/agent-role-system.md) (with prints of the templates)
- Contract format: [agentic-workflow-blueprint](https://github.com/devton/agentic-workflow-blueprint)
