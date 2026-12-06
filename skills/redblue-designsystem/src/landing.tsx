/*
 * Vipnix Mono: peças da landing, tiradas de red/blue.vipnix.cloud (src/pages/index.astro).
 * Componentes estáticos: no Astro use sem client:* (viram HTML puro). O <body> leva class "font-mono" e style "--a:<acento>".
 * Ordem e regras: skills/redblue-designsystem/reference/layout.md.
 */
import * as React from "react";

/** Topo: marca em caps espaçada à esquerda; link do site irmão + botão "Entrar" à direita. */
export function TopBar({ brand, team, other, enter }: { brand: string; team: string; other?: { label: string; href: string }; enter?: { label: string; href: string } }) {
  return <header className="flex items-center justify-between gap-3 text-[11px] tracking-[0.2em] sm:tracking-[0.3em]">
    <span className="whitespace-nowrap text-neutral-400">{brand} <span style={{ color: "var(--a)" }}>/ {team}</span></span>
    <span className="flex items-center gap-3 whitespace-nowrap text-xs tracking-normal sm:gap-5">
      {other && <a href={other.href} className="hidden text-neutral-500 transition-colors hover:text-white sm:inline">{other.label} →</a>}
      {enter && <a id="entrar" href={enter.href} className="border border-white/15 bg-black/40 px-3 py-1.5 text-neutral-200 transition-colors hover:border-white/40 hover:text-white">{enter.label}</a>}
    </span>
  </header>;
}

/** Hero: lema em caps no acento, h1 sans grande, uma frase, tags, um botão no acento. */
export function Hero({ motto, h1, sub, items, cta, secondary, note }: {
  motto: string; h1: string; sub: string; items?: readonly string[];
  cta: { label: string; href: string }; secondary?: { label: string; href: string }; note?: string;
}) {
  return <section className="mt-16 max-w-3xl lg:mt-24">
    <p className="text-[11px] uppercase tracking-[0.3em]" style={{ color: "var(--a)" }}>{motto}</p>
    <h1 className="mt-4 font-sans text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">{h1}</h1>
    <p className="mt-6 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">{sub}</p>
    {items && <ul className="mt-7 flex flex-wrap gap-2 text-xs sm:text-[13px]">
      {items.map((i) => <li key={i} className="border border-white/10 bg-black/50 px-3 py-1.5 text-neutral-300"><span style={{ color: "var(--a)" }}>›</span> {i}</li>)}
    </ul>}
    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
      <a href={cta.href} className="inline-block px-5 py-2.5 text-sm font-semibold text-black" style={{ background: "var(--a)" }}>{cta.label}</a>
      {secondary && <a href={secondary.href} className="text-sm text-neutral-400 hover:text-white">{secondary.label}</a>}
      {note && <span className="text-[11px] text-neutral-500">{note}</span>}
    </div>
  </section>;
}

/** Fundo do hero: qualquer canvas/animação do produto, apagado (22%) e sumindo para baixo. */
export function HeroBackdrop({ children }: { children: React.ReactNode }) {
  const mask = "linear-gradient(to bottom, #000 55%, transparent)";
  return <div className="pointer-events-none absolute inset-x-0 top-0 h-[100dvh] min-h-[640px] opacity-[0.22]" style={{ maskImage: mask, WebkitMaskImage: mask }} aria-hidden="true">{children}</div>;
}

/** O produto de verdade num iframe com barra de janela. id="app-frame" para o parallax de entrada (ver layout.md). */
export function AppFrame({ src, title, bar, full }: { src: string; title: string; bar: string; full?: string }) {
  return <section className="relative z-10 mt-14 lg:-mx-10 lg:mt-20">
    <div id="app-frame" className="origin-top border border-white/15 bg-black shadow-[0_40px_120px_-40px_color-mix(in_oklch,var(--a)_45%,transparent)] will-change-transform" style={{ transform: "translateY(180px)" }}>
      <div className="flex h-9 items-center gap-3 border-b border-white/10 px-3 text-[11px] text-neutral-500">
        <span className="flex gap-1.5"><i className="size-2.5 rounded-full bg-white/10" /><i className="size-2.5 rounded-full bg-white/10" /><i className="size-2.5 rounded-full bg-white/10" /></span>
        <span className="flex-1 truncate text-center">{bar}</span>
        {full && <a href={full} className="hover:text-white">tela cheia ↗</a>}
      </div>
      <iframe src={src} title={title} className="block h-[620px] w-full lg:h-[680px]" loading="eager" />
    </div>
  </section>;
}

/** Bloco de oferta com passos: faixa de 3px no acento à esquerda, texto | passos numerados. */
export function Steps({ tag, title, desc, steps, loop }: { tag: string; title: string; desc: string; steps: readonly string[]; loop?: string }) {
  return <section className="mt-16 grid border border-white/10 lg:mt-24 lg:grid-cols-[1fr_1fr]" style={{ borderLeft: "3px solid var(--a)" }}>
    <div className="p-6 lg:p-8">
      <p className="text-[11px] tracking-[0.3em]" style={{ color: "var(--a)" }}>{tag}</p>
      <h2 className="mt-3 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-400">{desc}</p>
    </div>
    <ol className="space-y-3 self-center border-t border-white/10 p-6 text-sm lg:border-l lg:border-t-0 lg:p-8">
      {steps.map((st, i) => <li key={st} className="flex gap-4"><span className="text-neutral-600">{String(i + 1).padStart(2, "0")}</span><span className="text-neutral-300">{st}</span></li>)}
      {loop && <li className="flex gap-4 pt-1 text-xs" style={{ color: "var(--a)" }}><span>↺</span><span>{loop}</span></li>}
    </ol>
  </section>;
}

/** Grade de itens separada por linhas de 1px (gap-px sobre bg-white/10). Nunca cards soltos. */
export function Grid({ title, items }: { title: string; items: readonly (readonly [string, string])[] }) {
  return <section className="mt-16 lg:mt-20">
    <h2 className="text-[11px] uppercase tracking-[0.3em] text-neutral-500">{title}</h2>
    <div className="mt-5 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([t, d]) => <div key={t} className="bg-[#06070a] p-5">
        <h3 className="text-sm text-white"><span style={{ color: "var(--a)" }}>›</span> {t}</h3>
        <p className="mt-2 text-xs leading-relaxed text-neutral-500">{d}</p>
      </div>)}
    </div>
  </section>;
}

/** Rodapé: uma linha, caps espaçado, cinza escuro. */
export function Footer({ left, link }: { left: string; link: { label: string; href: string } }) {
  return <footer className="mt-12 flex justify-between text-[11px] tracking-widest text-neutral-600">
    <span>{left}</span><a href={link.href} className="hover:text-neutral-300">{link.label}</a>
  </footer>;
}

/** Parallax de entrada do #app-frame (cole num <script> da página). Respeita prefers-reduced-motion. */
export const APP_FRAME_SCRIPT = `const f=document.getElementById("app-frame");if(f){if(matchMedia("(prefers-reduced-motion: reduce)").matches)f.style.transform="none";else{const run=()=>{const r=f.parentElement.getBoundingClientRect();const t=Math.max(0,Math.min(1,1-(r.top-innerHeight*0.18)/(innerHeight*0.75)));f.style.transform="translateY("+Math.round(180*(1-t))+"px)"};addEventListener("resize",run);addEventListener("scroll",run,{passive:true});run()}}`;
