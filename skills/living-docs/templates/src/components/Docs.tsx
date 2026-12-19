// The docs at /docs (living-docs pattern). On a computer the text scrolls in the middle and the stage on the right shows
// the real screen of the step (src/components/DocsStage.tsx), following the scroll; on a phone the stage sits on top
// and ◀ ▶ (or a swipe) walk the steps, while the animated stages play by themselves. Topics and texts: src/data/docs.ts.
// Each topic is its own address (/docs/<slug>, /<lang>/docs/<slug>), so analytics count pages; the events below go to
// track() when the page loads an analytics script.
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, ChevronUp, Moon, Sun } from "lucide-react";
import { DocsStage } from "./DocsStage";
import { DOCS, LANGS, NEWS, UI, docOf, type DocStep, type DocTopic, type Lang, type Tx } from "../data/docs";

// ---- language, addresses, events ------------------------------------------------------------------------------------

/** the language comes from the address: /docs is the primary one, /<lang>/docs the others */
export const langAt = (path = typeof location === "undefined" ? "/docs" : location.pathname): Lang =>
  (LANGS.slice(1) as readonly Lang[]).find((l) => new RegExp(`/${l}/docs(/|$)`).test(path)) ?? LANGS[0];
const LANG = langAt();
const L = (x: Tx) => x[LANG];
const u = (k: keyof typeof UI) => UI[k][LANG];
/** everything before /docs (a base path, if the site has one), without the language */
const BASE = typeof location === "undefined" ? "" : location.pathname.replace(/\/docs(\/.*)?$/, "").replace(new RegExp(`/(${LANGS.join("|")})$`), "");
const prefix = (l: Lang) => `${BASE}${l === LANGS[0] ? "" : `/${l}`}`;
const pathOf = (slug?: string, l: Lang = LANG) => `${prefix(l)}/docs${slug ? `/${slug}` : ""}`;
const slugAt = () => (typeof location === "undefined" ? undefined : location.pathname.match(/\/docs\/([a-z0-9-]+)/)?.[1]);

type Data = Record<string, string | number | boolean>;
/** send an event to the page's analytics, if any (Umami's shape; adapt for another) */
export function track(name: string, data?: Data) {
  try {
    (globalThis as { umami?: { track: (n: string, d?: Data) => unknown } }).umami?.track(name, data);
  } catch {}
}
const sent = new Set<string>();
/** an event that counts a single time per visit (a step reached, the end of a topic) */
function once(name: string, data?: Data) {
  const k = `${name}:${JSON.stringify(data ?? {})}`;
  if (sent.has(k)) return;
  sent.add(k);
  track(name, data);
}

const cn = (...x: (string | false | null | undefined)[]) => x.filter(Boolean).join(" ");
/** the stages that play by themselves: on the phone each of their steps gets time to play */
const ANIMATED = new Set(["show"]);
const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function useWide() {
  const q = "(min-width: 1024px)";
  const [wide, setWide] = useState(() => typeof matchMedia !== "undefined" && matchMedia(q).matches);
  useEffect(() => {
    const m = matchMedia(q);
    const on = () => setWide(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

/** a step about something still being built says so next to its concept line */
const SoonPill = () => <span className="docs-pill ml-2 align-middle">{u("soon")}</span>;

// ---- the page -----------------------------------------------------------------------------------------------------

export function Docs({ product = "<Product>", home = "/", demo }: { product?: string; home?: string; demo?: string }) {
  const [slug, setSlug] = useState<string | undefined>(() => (docOf(slugAt()) ? slugAt() : undefined));
  const topic = docOf(slug);
  useEffect(() => {
    const on = () => setSlug(docOf(slugAt()) ? slugAt() : undefined);
    addEventListener("popstate", on);
    return () => removeEventListener("popstate", on);
  }, []);
  const open = (s: string | undefined, how: string) => {
    track("docs-open", { topic: s ?? "index", from: how });
    try {
      history.pushState(null, "", pathOf(s));
    } catch {}
    setSlug(s);
    scrollTo({ top: 0 });
  };
  useEffect(() => {
    document.title = `${topic ? L(topic.title) : "Docs"} · ${product}`;
  }, [topic, product]);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur">
        <a href={home} className="text-[15px] font-semibold text-foreground no-underline">{product}</a>
        <button type="button" onClick={() => open(undefined, "header")} className="docs-chip" id="docs-home">
          <BookOpen className="size-3.5" /> {u("docs")}
        </button>
        <div className="ml-auto flex items-center gap-1">
          {demo && (
            <a href={demo} onClick={() => track("docs-demo-click", { topic: slug ?? "index" })} className="docs-chip hidden sm:inline-flex">{u("demo")}</a>
          )}
          <LangSwitch slug={topic?.slug} />
          <ThemeSwitch />
        </div>
      </header>
      {topic ? <Topic key={topic.slug} topic={topic} open={open} /> : <Index open={open} />}
    </div>
  );
}

function LangSwitch({ slug }: { slug?: string }) {
  return (
    <span className="flex items-center">
      {LANGS.filter((l) => l !== LANG).map((l) => (
        <a key={l} href={pathOf(slug, l)} hrefLang={l} className="rounded-md px-2 py-1 font-mono text-[11px] text-muted-foreground uppercase no-underline hover:text-foreground">{l}</a>
      ))}
    </span>
  );
}

/** light / dark, kept in localStorage("docs.theme"); the page's head applies it before the first paint */
function ThemeSwitch() {
  const [dark, setDark] = useState(() => typeof document !== "undefined" && (document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches)));
  const flip = () => {
    const t = dark ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem("docs.theme", t);
    } catch {}
    setDark(!dark);
  };
  return (
    <button type="button" onClick={flip} aria-label={dark ? "Light" : "Dark"} className="docs-icon" id="docs-theme">
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

// ---- /docs: every topic, then What's new ------------------------------------------------------------------------------

function Index({ open }: { open: (s: string, how: string) => void }) {
  useEffect(() => track("docs-index"), []);
  return (
    <main className="mx-auto max-w-5xl px-5 pt-12 pb-20 sm:pt-20">
      <p className="m-0 font-mono text-[12px] text-muted-foreground">{u("docs")}</p>
      <h1 className="m-0 mt-2 max-w-xl text-3xl leading-[1.1] font-semibold tracking-tight sm:text-[2.6rem]">{u("headline")}</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">{u("intro")}</p>
      <ol className="m-0 mt-10 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {DOCS.map((d, k) => (
          <li key={d.slug}>
            <button type="button" onClick={() => open(d.slug, "index")} className="docs-card h-full" data-doc={d.slug}>
              <span className="font-mono text-[11px] text-muted-foreground">{String(k + 1).padStart(2, "0")} · {d.steps.length} {u("steps")}</span>
              <span className="text-[15px] font-semibold">{L(d.title)}</span>
              <span className="text-[13px] text-muted-foreground">{L(d.lead)}</span>
            </button>
          </li>
        ))}
      </ol>
      {NEWS.length > 0 && (
        <>
          <h2 className="m-0 mt-14 text-[15px] font-semibold" id="docs-news">{u("news")}</h2>
          <ul className="m-0 mt-3 flex list-none flex-col gap-1 p-0">
            {NEWS.slice(0, 8).map((x) => (
              <li key={x.date + x.topic + x.step}>
                <button type="button" onClick={() => open(x.topic, "news")} className="flex w-full cursor-pointer items-baseline gap-3 rounded-md px-2 py-1.5 text-left text-[13.5px] hover:bg-muted">
                  <span className="flex-none font-mono text-[11px] text-muted-foreground">{LANG === "en" ? `${x.date.slice(5, 7)}/${x.date.slice(8, 10)}` : `${x.date.slice(8, 10)}/${x.date.slice(5, 7)}`}</span>
                  <span className="min-w-0 flex-1">{L(x.text)}{x.soon && <SoonPill />}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

// ---- /docs/<slug>: one topic --------------------------------------------------------------------------------------------

function Topic({ topic, open }: { topic: DocTopic; open: (s: string, how: string) => void }) {
  const wide = useWide();
  const n = topic.steps.length;
  const [i, setI] = useState(0);
  /** progress through the topic: the step index plus how far it went (0..1) */
  const [p, setP] = useState(0);
  const iRef = useRef(0);
  const k = DOCS.findIndex((d) => d.slug === topic.slug);
  const next = DOCS[k + 1];

  const reach = (j: number) => {
    if (j === iRef.current) return;
    iRef.current = j;
    setI(j);
    once("docs-step", { topic: topic.slug, step: topic.steps[j].key, n: j + 1, of: n });
    if (j === n - 1) once("docs-end", { topic: topic.slug });
  };
  useEffect(() => {
    once("docs-step", { topic: topic.slug, step: topic.steps[0].key, n: 1, of: n });
  }, [topic]);

  // computer: the step that counts is the last one whose top passed the middle of the view
  useEffect(() => {
    if (!wide) return;
    let raf = 0;
    const mark = () => {
      raf = 0;
      const els = [...document.querySelectorAll<HTMLElement>("[data-doc-step]")];
      if (!els.length) return;
      const line = innerHeight * 0.5;
      const j = Math.max(0, els.filter((e) => e.getBoundingClientRect().top <= line).length - 1);
      const a = els[j].getBoundingClientRect().top;
      const b = j + 1 < els.length ? els[j + 1].getBoundingClientRect().top : a + els[j].offsetHeight;
      const f = b > a ? Math.max(0, Math.min(0.999, (line - a) / (b - a))) : 0;
      reach(j);
      setP(j + f);
    };
    const soon = () => (raf ||= requestAnimationFrame(mark));
    addEventListener("scroll", soon, { passive: true });
    addEventListener("resize", soon);
    mark();
    return () => {
      removeEventListener("scroll", soon);
      removeEventListener("resize", soon);
      cancelAnimationFrame(raf);
    };
  }, [wide, topic]);

  // phone: each step plays from its start to its end over a few seconds
  useEffect(() => {
    if (wide) return;
    const dur = reduced() ? 0 : ANIMATED.has(topic.steps[i].stage) ? 4200 : 900;
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      const x = dur ? Math.min(1, (performance.now() - t0) / dur) : 1;
      setP(i + 0.94 * (1 - (1 - x) ** 2));
      if (x < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [wide, i, topic]);

  const go = (j: number, how: string) => {
    if (j < 0 || j >= n) return;
    track("docs-nav", { topic: topic.slug, how, to: j + 1 });
    if (wide) {
      const el = document.querySelectorAll<HTMLElement>("[data-doc-step]")[j];
      if (el) scrollTo({ top: scrollY + el.getBoundingClientRect().top - innerHeight * 0.32, behavior: reduced() ? "auto" : "smooth" });
    } else reach(j);
  };
  const goRef = useRef(go);
  goRef.current = go;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))) return;
      const d = ["ArrowDown", "ArrowRight", "j"].includes(e.key) ? 1 : ["ArrowUp", "ArrowLeft", "k"].includes(e.key) ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      goRef.current(iRef.current + d, "key");
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // the run of steps that share this step's stage: the stage stays mounted across it, so an animation goes on
  const run = useMemo(() => {
    const st = topic.steps[i].stage;
    let a = i;
    while (a > 0 && topic.steps[a - 1].stage === st) a--;
    let b = i;
    while (b + 1 < n && topic.steps[b + 1].stage === st) b++;
    return { a, len: b - a + 1 };
  }, [topic, i]);
  const step = topic.steps[i];
  const stage = (
    <div key={`${topic.slug}:${run.a}`} className="docs-fade absolute inset-0">
      <DocsStage step={step} run={Math.max(0, p - run.a)} len={run.len} lang={LANG} />
    </div>
  );
  const nextCard = next && (
    <button type="button" onClick={() => open(next.slug, "next")} className="docs-card" id="docs-next">
      <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">{u("next")} <ArrowRight className="size-3" /></span>
      <span className="text-[14.5px] font-semibold">{L(next.title)}</span>
      <span className="text-[12.5px] text-muted-foreground">{L(next.lead)}</span>
    </button>
  );

  if (!wide)
    return (
      <main className="flex flex-col pb-24">
        <nav className="flex gap-1.5 overflow-x-auto border-b px-3 py-2 [scrollbar-width:none]" aria-label={u("topics")}>
          {DOCS.map((d) => (
            <button
              key={d.slug}
              type="button"
              ref={d.slug === topic.slug ? (el) => el?.scrollIntoView({ inline: "center", block: "nearest" }) : undefined}
              onClick={() => open(d.slug, "chips")}
              className={cn("flex-none cursor-pointer rounded-full border px-3 py-1 text-[12.5px] whitespace-nowrap", d.slug === topic.slug ? "border-primary bg-accent-soft text-primary" : "text-muted-foreground")}
            >
              {L(d.title)}
            </button>
          ))}
        </nav>
        <div className="relative h-[min(50dvh,520px)] overflow-hidden border-b bg-muted/40" id="docs-stage">{stage}</div>
        <Swipe onSwipe={(d) => go(i + d, "swipe")}>
          <article className="px-5 pt-5" key={step.key} id="docs-step">
            <p className="m-0 font-mono text-[11.5px] text-muted-foreground">{L(topic.title)} · {i + 1}/{n}</p>
            <p className="m-0 mt-2 text-[12px] font-medium text-primary">{L(step.concept)}{step.soon && <SoonPill />}</p>
            <h1 className="m-0 mt-1 text-[22px] leading-tight font-semibold tracking-tight">{L(step.title)}</h1>
            <p className="m-0 mt-2.5 text-[14.5px] leading-relaxed text-muted-foreground">{L(step.text)}</p>
          </article>
        </Swipe>
        {i === n - 1 && nextCard && <div className="px-5 pt-6">{nextCard}</div>}
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t bg-background/95 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur" id="docs-bar">
          <button type="button" className="docs-icon border" aria-label={u("prev")} disabled={i === 0} onClick={() => go(i - 1, "prev")} id="docs-prev"><ArrowLeft className="size-4" /></button>
          <div className="flex flex-1 justify-center gap-1.5">
            {topic.steps.map((s, j) => (
              <button key={s.key} type="button" aria-label={`${u("step")} ${j + 1}`} onClick={() => go(j, "dot")} className={cn("h-1.5 cursor-pointer rounded-full transition-all", j === i ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/35")} />
            ))}
          </div>
          {i < n - 1 ? (
            <button type="button" className="docs-icon docs-primary" aria-label={u("nextStep")} onClick={() => go(i + 1, "next")} id="docs-nextstep"><ArrowRight className="size-4" /></button>
          ) : next ? (
            <button type="button" className="docs-btn docs-primary" onClick={() => open(next.slug, "bar")}>{u("next")} <ArrowRight className="size-4" /></button>
          ) : (
            <button type="button" className="docs-btn border" onClick={() => open(DOCS[0].slug, "bar")}>{u("start")}</button>
          )}
        </div>
      </main>
    );

  return (
    <main className="grid grid-cols-[220px_minmax(320px,400px)_minmax(0,1fr)]">
      {/* the topics, and the steps of this one */}
      <nav className="sticky top-14 h-[calc(100dvh-3.5rem)] overflow-y-auto border-r px-3 py-6" aria-label={u("topics")}>
        <ol className="m-0 flex list-none flex-col gap-0.5 p-0">
          {DOCS.map((d) => (
            <li key={d.slug}>
              <button type="button" onClick={() => d.slug !== topic.slug && open(d.slug, "nav")} className={cn("w-full cursor-pointer rounded-md px-2.5 py-1.5 text-left text-[13px]", d.slug === topic.slug ? "bg-accent-soft font-medium text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground")} data-nav={d.slug}>
                {L(d.title)}
              </button>
              {d.slug === topic.slug && (
                <ol className="m-0 mt-0.5 mb-1.5 ml-3 flex list-none flex-col border-l p-0">
                  {d.steps.map((s, j) => (
                    <li key={s.key}>
                      <button type="button" onClick={() => go(j, "nav")} className={cn("-ml-px w-full cursor-pointer border-l-2 py-1 pl-3 text-left text-[12px]", j === i ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>
                        {L(s.title)}
                      </button>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ol>
      </nav>
      {/* the text: one block per step; the stage follows the one in the middle of the view */}
      <div className="px-8">
        <header className="pt-14 pb-4">
          <p className="m-0 font-mono text-[11.5px] text-muted-foreground">{u("docs")} · {String(k + 1).padStart(2, "0")}</p>
          <h1 className="m-0 mt-2 text-[2rem] leading-[1.1] font-semibold tracking-tight">{L(topic.title)}</h1>
          <p className="m-0 mt-3 text-[15px] text-muted-foreground">{L(topic.lead)}</p>
        </header>
        {topic.steps.map((s, j) => (
          <section key={s.key} data-doc-step={s.key} className="flex min-h-[72vh] flex-col justify-start pt-[14vh] pb-10">
            <div className={cn("transition-opacity duration-300", j === i ? "opacity-100" : "opacity-35")}>
              <p className="m-0 font-mono text-[11px] text-muted-foreground">{j + 1}/{n}</p>
              <p className="m-0 mt-2 text-[12.5px] font-medium text-primary">{L(s.concept)}{s.soon && <SoonPill />}</p>
              <h2 className="m-0 mt-1 text-[1.5rem] leading-tight font-semibold tracking-tight">{L(s.title)}</h2>
              <p className="m-0 mt-3 text-[15px] leading-relaxed text-muted-foreground">{L(s.text)}</p>
            </div>
          </section>
        ))}
        <div className="pt-4 pb-[40vh]">{nextCard}</div>
      </div>
      {/* the stage */}
      <aside className="sticky top-14 h-[calc(100dvh-3.5rem)] border-l bg-muted/40" id="docs-stage">
        <div className="relative size-full overflow-hidden">{stage}</div>
        <div className="absolute right-4 bottom-4 z-20 flex items-center gap-1 rounded-full border bg-background/95 p-1 shadow-sm">
          <button type="button" className="docs-icon size-7! rounded-full" aria-label={u("prev")} disabled={i === 0} onClick={() => go(i - 1, "prev")}><ChevronUp className="size-4" /></button>
          <span className="px-1 font-mono text-[11px] text-muted-foreground">{i + 1}/{n}</span>
          <button type="button" className="docs-icon size-7! rounded-full" aria-label={u("nextStep")} disabled={i === n - 1} onClick={() => go(i + 1, "next")}><ChevronDown className="size-4" /></button>
        </div>
      </aside>
    </main>
  );
}

/** a horizontal swipe on the step's text walks the steps on the phone */
function Swipe({ onSwipe, children }: { onSwipe: (d: 1 | -1) => void; children: ReactNode }) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return (
    <div
      onTouchStart={(e) => (start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const s = start.current;
        start.current = null;
        if (!s) return;
        const dx = e.changedTouches[0].clientX - s.x;
        const dy = e.changedTouches[0].clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) onSwipe(dx < 0 ? 1 : -1);
      }}
    >
      {children}
    </div>
  );
}
