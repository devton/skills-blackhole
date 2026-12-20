// The stage of the docs (src/components/Docs.tsx): beside each step's text, the real screen of the product that the
// step talks about, on demo data. A stage is one of:
//   - the product's own component, mounted inside <Win> on demo data (replace ExampleList with yours);
//   - the live demo of the product in an iframe, drawn at desktop width and scaled to fit (<Demo>);
//   - a file the step opens, in the product's own file viewer (<Files>; DOC_FILES holds the demo files);
//   - an animation the product already has, driven by the step's progress instead of time (<Show>).
// Never a screenshot, never a mock drawn only for the docs. tests/docs.test.ts reads the `case "<name>":` lines below to
// know which stages exist, so keep one case per stage.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { DOC_FILES, type DocStep, type Lang } from "../data/docs";

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const cn = (...x: (string | false | null | undefined)[]) => x.filter(Boolean).join(" ");

/**
 * One step's stage. run: where the step is in the run of steps that share this stage (0 at the first of them, +1 per
 * step; the fraction is how far the step went); len: how many steps share it. The same stage stays mounted across its
 * run, so an animation goes on from one step to the next.
 */
export function DocsStage({ step, run, len, lang }: { step: DocStep; run: number; len: number; lang: Lang }) {
  switch (step.stage) {
    case "demo":
      return <Demo view={step.arg} lang={lang} />;
    case "list":
      return <Win title={lang === "pt" ? "Itens" : "Items"}><ExampleList filter={step.arg} lang={lang} /></Win>;
    case "files":
      return <Win title={lang === "pt" ? "Arquivos" : "Files"}><Files open={step.arg} /></Win>;
    case "show":
      return <Show at={clamp(run / Math.max(1, len))} />;
    default:
      return null;
  }
}

// ---- the window frame every component stage sits in ------------------------------------------------------------------

/** a window with the product's title bar; `focus` (a CSS selector) scrolls the body to a part of the screen */
export function Win({ title, scroll, focus, children }: { title: string; scroll?: boolean; focus?: string; children: ReactNode }) {
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    if (!focus) return void el.scrollTo({ top: 0, behavior: "smooth" });
    const id = setTimeout(() => {
      const x = el.querySelector<HTMLElement>(focus);
      if (x) el.scrollTo({ top: x.offsetTop - 12, behavior: "smooth" });
    }, 120);
    return () => clearTimeout(id);
  }, [focus]);
  return (
    <div className="docs-win">
      <div className="flex flex-none items-center gap-1.5 border-b px-3.5 py-2">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} className="size-2.5 rounded-full" style={{ background: c }} />)}
        <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">{title}</span>
      </div>
      <div ref={body} className={cn("relative flex min-h-0 flex-1 flex-col", scroll ? "overflow-y-auto" : "overflow-hidden")}>{children}</div>
    </div>
  );
}

// ---- the live demo, framed and scaled ------------------------------------------------------------------------------

/** the width the demo is drawn at: on a narrow stage it is scaled down, so the phone shows the desktop layout */
const DEMO_W = 1280;
/** where the demo lives; a view goes as ?view= so a step can open the demo on one view */
const DEMO_URL = "/demo";

function Demo({ view, lang }: { view?: string; lang: Lang }) {
  const src = ((globalThis as { __DOCS_DEMO?: string }).__DOCS_DEMO ?? DEMO_URL) + (view ? `?view=${encodeURIComponent(view)}` : "");
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const k = size.w && size.w < DEMO_W ? size.w / DEMO_W : 1;
  return (
    <div ref={box} className="docs-win">
      <iframe
        src={src}
        title="Demo"
        className="border-0"
        style={k < 1 ? { width: DEMO_W, height: size.h / k, transform: `scale(${k})`, transformOrigin: "0 0" } : { width: "100%", height: "100%" }}
        loading="lazy"
      />
    </div>
  );
}

// ---- files: the product's file viewer on the docs' demo files ------------------------------------------------------

/** replace with the product's own file browser fed by DOC_FILES; this one only lists and shows */
function Files({ open }: { open?: string }) {
  const paths = Object.keys(DOC_FILES);
  const [at, setAt] = useState(open ?? paths[0]);
  useEffect(() => setAt(open ?? paths[0]), [open]);
  return (
    <div className="grid min-h-0 flex-1 grid-cols-[minmax(140px,30%)_1fr]">
      <ul className="m-0 list-none overflow-y-auto border-r p-2">
        {paths.map((p) => (
          <li key={p}>
            <button type="button" onClick={() => setAt(p)} className={cn("w-full cursor-pointer truncate rounded px-2 py-1 text-left font-mono text-[11.5px]", p === at ? "bg-accent-soft text-primary" : "text-muted-foreground hover:bg-muted")}>{p}</button>
          </li>
        ))}
      </ul>
      <pre className="m-0 overflow-auto p-4 font-mono text-[12px] leading-relaxed">{DOC_FILES[at] ?? ""}</pre>
    </div>
  );
}

// ---- an example "real component" stage: replace with the product's own ------------------------------------------------

type Item = { name: string; owner: string; state: "run" | "wait" | "off" };
const ITEMS: Item[] = [
  { name: "Weekly report", owner: "Ana", state: "run" },
  { name: "Lead review", owner: "Bot", state: "wait" },
  { name: "Invoice check", owner: "Bot", state: "run" },
  { name: "Partner calls", owner: "Rui", state: "off" },
];
const STATE: Record<Item["state"], { en: string; pt: string; cls: string }> = {
  run: { en: "running", pt: "rodando", cls: "bg-run" },
  wait: { en: "waits for you", pt: "espera você", cls: "bg-wait" },
  off: { en: "paused", pt: "pausado", cls: "bg-off" },
};

function ExampleList({ filter, lang }: { filter?: string; lang: Lang }) {
  const rows = filter === "wait" ? ITEMS.filter((x) => x.state === "wait") : filter === "new" ? [...ITEMS, { name: lang === "pt" ? "Item novo" : "New item", owner: "Ana", state: "off" as const }] : ITEMS;
  return (
    <ul className="m-0 list-none divide-y p-0">
      {rows.map((x, k) => (
        <li key={x.name} className={cn("flex items-center gap-3 px-4 py-3 text-[13px]", filter === "new" && k === rows.length - 1 && "docs-fade bg-accent-soft")}>
          <i className={cn("size-2 flex-none rounded-full", STATE[x.state].cls)} />
          <span className="flex-1 font-medium">{x.name}</span>
          <span className="font-mono text-[11px] text-muted-foreground">{x.owner}</span>
          <span className={cn("font-mono text-[11px]", x.state === "wait" ? "text-wait" : "text-muted-foreground")}>{STATE[x.state][lang]}</span>
        </li>
      ))}
    </ul>
  );
}

// ---- an animated stage: the product's own animation, driven by progress (0..1) instead of time -------------------------

function Show({ at }: { at: number }) {
  // the example draws a sign-in card filling in; a real one passes `at` to the product's own animation
  const typed = "ana@example.com".slice(0, Math.round(clamp(at * 1.6) * 15));
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="docs-fade w-full max-w-sm rounded-xl border bg-background p-5 shadow-lg">
        <p className="m-0 text-[15px] font-semibold">Sign in</p>
        <div className="mt-4 rounded-md border px-3 py-2 font-mono text-[12.5px]">{typed}<span className="animate-pulse">|</span></div>
        <div className={cn("mt-3 rounded-md px-3 py-2 text-center text-[13px] transition-colors", at > 0.7 ? "bg-primary text-white" : "bg-muted text-muted-foreground")}>Continue</div>
      </div>
    </div>
  );
}
