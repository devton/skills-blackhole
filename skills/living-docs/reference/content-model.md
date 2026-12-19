# Content model

All the docs' words live in one file, [templates/src/data/docs.ts](../templates/src/data/docs.ts). The reader and the
stages only draw it.

## Types

```ts
LANGS = ["en", "pt"]                // primary first: served at /docs, the others at /<lang>/docs
Tx = Record<Lang, string>           // every text, all languages side by side

DocTopic = { slug, title: Tx, lead: Tx, steps: DocStep[] }
DocStep  = { key, concept: Tx, title: Tx, text: Tx, stage: string, arg?: string, soon?: number }
News     = { date: "YYYY-MM-DD", pr: number, topic, step, text: Tx, soon?: boolean }

DOCS: DocTopic[]                    // reading order
DOC_ALIASES: Record<oldSlug, slug>  // renamed or split topics
NEWS: News[]                        // newest first
DOC_FILES: Record<path, content>    // demo files a `files` stage opens
UI: Record<key, Tx>                 // the reader's own words (headline, "soon", "Next"...)
```

A helper `s(key, stage, arg, concept, title, text, soon?)` keeps a step on a few lines.

## Fields

| Field | Holds | Example |
|---|---|---|
| `slug` | the address; lowercase, digits, `-`; never reused for another subject | `how-it-works` |
| `title` | the topic in the reader's words | "How <Product> works" |
| `lead` | one line: what the topic covers | "Items, owners and states: how work is organized." |
| `key` | the step's id inside the topic (analytics, What's new) | `waiting` |
| `concept` | a label above the title: the thing shown, `A · B` | "Settings → Members", "Items · the unit of work" |
| `title` | the step's point, one sentence ending with a period | "What needs you comes first." |
| `text` | one paragraph: what it is, how to use it, where it lives | |
| `stage` | a stage name DocsStage.tsx draws | `list`, `demo`, `files` |
| `arg` | what the stage opens: a view, a path, a filter, a CSS selector to scroll to | `wait`, `config/x.json` |
| `soon` | the open pull request that brings it | `128` |

## Why every language sits in one object

These texts are long and change together. Writing `{ en, pt }` side by side keeps both true at once and makes a
missing translation a test failure, not a silent fallback. The app's normal i18n dictionary stays for screen words.

## What the test holds

[templates/tests/docs.test.ts](../templates/tests/docs.test.ts), run with
`node --experimental-strip-types --test tests/docs.test.ts` (Node 22+):

- slugs unique and well formed; keys unique per topic; 1 to 12 steps per topic;
- every topic, step and UI text has every language;
- every `stage` has a `case "<stage>":` in DocsStage.tsx;
- every file a `files` step opens is in `DOC_FILES` (add the product's own demo-file sources to this check if it has
  them);
- every alias opens a topic and is not itself a topic;
- What's new: real step, `soon` on both sides or neither, newest first, at most 90 characters, nothing technical
  (`PR`, `#12`, `/`, `.json`, `.md`, backticks).

Add project checks here rather than in review notes: a rule a test holds stays held.
