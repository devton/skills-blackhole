# living-docs

Product docs at `/docs` told as short steps beside the product's **real screens**, in two languages, kept true in the
same pull request as every change.

![A topic on a computer: topics on the left, the step's text in the middle, the real screen on the right](docs/img/desktop-topic-en.png)

## What it looks like

| Docs home: topics and What's new | Second language, dark |
|---|---|
| ![](docs/img/desktop-index-en.png) | ![](docs/img/desktop-topic-pt-dark.png) |

| Phone |
|---|
| <img src="docs/img/phone-topic-pt.png" width="300" alt="On a phone: topic chips, the screen on top, the step below, a bar with arrows and dots"> |

These prints are the templates as shipped, with example content.

## The idea

- **A topic is a short walk** of 3 to 9 steps. On a computer the text scrolls in the middle and a sticky **stage** on
  the right shows the product's real screen for the step under the reading line. On a phone the stage sits on top and
  a swipe or ◀ ▶ walks the steps.
- **The stage is the real thing:** the product's own component on demo data, its live demo framed and scaled, a file
  it stores, or its own animation driven by the scroll. Never a screenshot.
- **Explain how the product works**, not one screen of it.
- **Every text in every language**, side by side in one object, so a missing translation fails a test.
- **Merged = live.** Work from an open pull request shows a dashed "soon" pill until it merges.
- **What's new** on the docs' home: short lines in the customer's words, each opening the step that explains it.
- **Docs change in the same pull request** as the product. A guard test keeps it whole.

## Use

Invoke `/living-docs <cmd>`:

| cmd | does |
|---|---|
| `setup` | put the pattern into a project: data, reader, stages, pages, tokens, test, per-PR rule |
| `topic` | write or rewrite a topic and its steps |
| `stage` | add a stage that draws a real screen on demo data |
| `update` | bring the docs in step with a pull request |
| `review` | check against the 12 rules, with prints of desktop and phone |

Start at [SKILL.md](SKILL.md). Templates (React 19 + Tailwind 4 + lucide-react) are in [templates/](templates/);
the design system is in [reference/design-system.md](reference/design-system.md).

Contract format: [agentic-workflow-blueprint](https://github.com/devton/agentic-workflow-blueprint).
