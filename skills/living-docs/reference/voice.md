# Voice

How the docs speak. The test catches some of this (What's new); the rest is on the writer and the
[review](../workflows/review/SKILL.md).

## Say how the product works

- Topics follow the product's ideas, not its screens. "How the workspace works", "Who does the work", "Get in",
  "Build X, step by step", then one topic per area. A view, a skin or a layout is a step inside a topic.
- Start each topic with the idea, then the screen that shows it. The first step of the docs says what the product is
  in one breath, and that everything else is a way of looking at it.
- One walkthrough topic that builds one realistic thing from start to end (create it, set it up, run it, see the
  result) is worth more than a page per setting.

## Step text

- Title: one sentence with the point, ending with a period. "What needs you comes first."
- Concept: the thing on the stage, as a label: `Settings → Members`, `config/<id>.json`, `Items · the unit of work`.
- Text: one paragraph, plain words, present tense, second person. What it is, how to use it (the clicks, in the
  screen's words), where it lives (a file, an API, a command) for readers who automate. Point at the stage when it is
  interactive: "Try it: this is the real screen."
- Screen words exactly as the screen writes them, in each language: the same button label, the same menu path with
  `→`. What the screen avoids naming (an internal engine, a vendor), the docs avoid too.
- No em dashes; commas, colons and short sentences.
- Numbers and limits only if the reader meets them (a quota, a timeout they see).

## Languages

- Write the primary language first, then the other(s), in the same edit. Translate meaning, not words; keep the
  screen words of each language.
- Placeholders read the same in all: `<name>.example.com`, `<id>`.

## Soon

- A step about an open pull request is written as it will be when merged, and marked `soon`. The pill says the rest;
  the text does not hedge ("will", "soon you can").

## What's new

- For customers: what they can now do or see, in their words, at most 90 characters. "Share a file by public link,
  for 1 hour or with no expiry."
- No PR numbers, file names, paths, code, internal names. No security fixes or plumbing: those change their steps
  quietly, without a line here.
- One line per change a customer notices; a refactor gets none.
