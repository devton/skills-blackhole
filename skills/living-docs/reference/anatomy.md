# Anatomy

What a reader meets, piece by piece. The code is [Docs.tsx](../templates/src/components/Docs.tsx).

## Addresses

| Address | Shows |
|---|---|
| `/docs` | the index, primary language |
| `/docs/<slug>` | one topic (an old slug from `DOC_ALIASES` opens the topic it became) |
| `/<lang>/docs`, `/<lang>/docs/<slug>` | the same in another language |

Every topic is its own page, so a link, a reload and analytics all land on the topic. Moving between topics inside the
reader uses `history.pushState`, and Back works.

## Header (all pages, sticky, 56px)

Product name (link to the home) · `docs` chip (back to the index) · on the right: "See the demo" chip (optional, hidden
under 640px), the other language(s) as mono uppercase links to the same topic, light/dark switch.

## Index (`/docs`)

1. Mono kicker `docs`, a headline that says what the product is about ("How <Product> works."), one line on how to read
   ("Each page tells one part in a few steps, with the real screen beside it. Scroll, or use the arrows.").
2. The topics as cards, 1 / 2 / 3 columns: mono `01 · 4 steps`, title, lead. Order = reading order: how it works
   first, then getting in, then building something end to end, then each area.
3. **What's new**: up to 8 lines, newest first, `dd/mm` (or `mm/dd`) in mono, the line, a "soon" pill if still open.
   A click opens the topic of the step that explains it.

## Topic, computer (1024px and up)

Three columns: **nav** 220px | **text** 320 to 400px | **stage** (the rest).

- Nav (sticky, scrolls on its own): every topic; under the open one, its steps, the current one with a 2px accent
  line on the left. Click a topic to open it, a step to scroll to it.
- Text: a header (mono `docs · 02`, title, lead), then one section per step, at least 72% of the view tall, starting
  14% down. A section is: mono `2/4`, the concept line in accent (+ "soon" pill), the title (h2), the text. The step
  under the reading line (the middle of the view) is the current one; the others fade to 35%.
- Stage (sticky, full height, muted background): the current step's stage, and a floating pill bottom right with ↑,
  `2/4`, ↓.
- After the last step: the next topic as a card; 40vh of space under it so the last step can reach the reading line.

## Topic, phone (under 1024px)

- Topic chips in a row that scrolls sideways; the open one centred and in accent.
- The stage on top, `min(50dvh, 520px)` tall.
- The step's text below: mono `<topic> · 2/4`, concept line, title (h1), text. A horizontal swipe on it walks steps.
- A fixed bottom bar: ◀ (outline) · dots (the current one is a 24px bar) · ▶ (accent). On the last step ▶ becomes
  "Next" (next topic) or "Start" (first topic).
- Animated stages play by themselves: each step runs from its start to its end in about 4 s (0.9 s for still ones).

## Progress

`p` = the current step's index plus how far into it the reader is (0 to 1). On a computer it comes from the scroll
(the reading line between this step's top and the next one's), on a phone from time. Stages that share a name across
consecutive steps form a **run** and stay mounted through it; the stage receives `run` (progress inside the run) and
`len` (steps in the run), so an animation keeps going from one step to the next instead of starting over.

## Keys

↓ → `j`: next step. ↑ ← `k`: previous. Ignored while typing in a field or with a modifier held.

## Events (optional)

`docs-index`, `docs-open {topic, from}`, `docs-step {topic, step, n, of}` (once per visit), `docs-end {topic}`,
`docs-nav {topic, how, to}`, `docs-demo-click`. `track()` sends them to the page's analytics if one is loaded; with
none it does nothing. Which steps people reach and where they stop is how you find the step that needs rewriting.
