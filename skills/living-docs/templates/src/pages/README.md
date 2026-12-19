# Pages

One page per topic and per language, all drawing the same `<Docs />`: the component reads the topic and the language
from the address. Every address must exist as a real page (not only a client route), so links, analytics and a reload
all work.

| Address | Page |
|---|---|
| `/docs` | index, primary language |
| `/docs/<slug>` | topic, primary language (also every `DOC_ALIASES` key) |
| `/<lang>/docs`, `/<lang>/docs/<slug>` | the same in each other language |

## Astro (static or server)

Copy the files in [astro/](astro/) to `src/layouts/DocsPage.astro`, `src/pages/docs/index.astro`,
`src/pages/docs/[topic].astro`, and once per other language under `src/pages/<lang>/docs/` (set `lang`). Needs
`@astrojs/react`.

## Vite or any SPA

Serve one `index.html` that mounts `<Docs />` for every `/docs*` and `/<lang>/docs*` path (rewrite rule on the host,
e.g. `/docs/* /index.html 200`). Put the theme script from `DocsPage.astro` in its `<head>`.

## Next.js

`app/docs/[[...topic]]/page.tsx` and `app/[lang]/docs/[[...topic]]/page.tsx` rendering `<Docs />` as a client
component (`"use client"` at the top of Docs.tsx). Use `generateStaticParams` from `DOCS` and `DOC_ALIASES`.
