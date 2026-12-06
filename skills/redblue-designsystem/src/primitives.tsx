/*
 * Vipnix Mono: peças do app (/app, /demo), tiradas de red/blue.vipnix.cloud (src/app/App.tsx).
 * React 19 + Tailwind 4 + lucide-react. Precisa de mono.css carregado e de um ancestral com class "app" e --a definido.
 * Regras de uso: skills/redblue-designsystem/reference/components.md.
 */
import * as React from "react";
import { X } from "lucide-react";

export const cn = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");

/* ---------- cores de estado (iguais no red e no blue) ---------- */
export type Sev = "Crítica" | "Alta" | "Média" | "Baixa" | "Info";
export const SEV_COLOR: Record<Sev, string> = { Crítica: "#ff4d6a", Alta: "#ff8a3d", Média: "#f5c84b", Baixa: "#8a94a6", Info: "#5b6577" };
export const STATUS_COLOR: Record<string, string> = {
  Novo: "#8a94a6", Confirmado: "#f5c84b", Comprovado: "#ff4d6a", Corrigido: "#3ddc84", "Reteste ok": "#3ddc84",
  Aberto: "#ff8a3d", Contido: "#4da3ff", Resolvido: "#3ddc84",
  Ativo: "#3ddc84", Aprendendo: "#f5c84b", Pausado: "#8a94a6", "Em andamento": "#f5c84b", Concluída: "#3ddc84", Publicado: "#3ddc84", Rascunho: "#8a94a6",
};

/* ---------- texto ---------- */
/** Severidade: quadradinho de cor + nome. */
export const SevTag = ({ s }: { s: Sev }) => <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><i className="size-2 rounded-[2px]" style={{ background: SEV_COLOR[s] }} />{s}</span>;
/** Status: pílula com ponto (única forma arredondada do app). */
export const Status = ({ s }: { s: string }) => <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11.5px]" style={{ color: STATUS_COLOR[s] ?? "var(--mfg)" }}><i className="size-1.5 rounded-full" style={{ background: STATUS_COLOR[s] ?? "var(--mfg)" }} />{s}</span>;
/** Ids, horários, hosts, CVEs: mono 12px apagado. */
export const Mono = ({ children }: { children: React.ReactNode }) => <span className="mono text-[12px]" style={{ color: "var(--mfg)" }}>{children}</span>;
/** Rótulo de seção dentro do painel lateral. */
export const H = ({ children }: { children: React.ReactNode }) => <h4 className="mb-2 mt-5 text-[11px] font-medium uppercase tracking-wider" style={{ color: "var(--mfg)" }}>{children}</h4>;
/** Par chave/valor em linha, com linha fina embaixo. */
export const KV = ({ k, children }: { k: string; children: React.ReactNode }) => <div className="flex justify-between gap-4 border-b py-2 text-[13px] last:border-0"><span style={{ color: "var(--mfg)" }}>{k}</span><span className="text-right">{children}</span></div>;
/** Evidência, regra, comando. */
export const Pre = ({ children }: { children: string }) => <pre className="mono overflow-x-auto rounded-md border p-3 text-[12px] leading-relaxed" style={{ background: "var(--rail)" }}>{children}</pre>;

/* ---------- blocos ---------- */
/** Seção sem caixa: título em caps pequeno + conteúdo. Nunca borda em volta. */
export const Panel = ({ title, right, children, className }: { title?: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) => (
  <section className={cn("min-w-0", className)}>
    {title && <div className="flex items-center justify-between pb-3 text-[11px] font-medium uppercase tracking-wider" style={{ color: "var(--mfg)" }}><span>{title}</span>{right}</div>}
    <div>{children}</div>
  </section>
);

/** Números grandes em tiras separadas por 1px (gap-px sobre fundo --line). */
export function Kpis({ items }: { items: [string, string, string?][] }) {
  return <div className="-mx-3 grid grid-cols-2 gap-px border-b sm:grid-cols-3 md:-mx-4 lg:grid-cols-5" style={{ background: "var(--line)" }}>{items.map(([k, v, s], i) => (
    <div key={k} className={cn("px-3 py-4 md:px-4", i === items.length - 1 && "col-span-2 sm:col-span-1")} style={{ background: "var(--bg)" }}>
      <div className="text-[12px]" style={{ color: "var(--mfg)" }}>{k}</div>
      <div className="mt-1 text-[26px] font-semibold tracking-tight">{v}</div>
      {s && <div className="text-[11.5px]" style={{ color: "var(--mfg)" }}>{s}</div>}
    </div>
  ))}</div>;
}

/** Barras: cinza, só a última no acento. */
export function Bars({ values, labels }: { values: number[]; labels: [string, string] }) {
  const max = Math.max(1, ...values);
  return <><div className="flex h-28 items-end gap-1">{values.map((v, i) => <div key={i} className="flex-1 rounded-sm" style={{ height: `${(v / max) * 100}%`, minHeight: 2, background: i === values.length - 1 ? "var(--a)" : "color-mix(in oklch, var(--fg) 14%, transparent)" }} />)}</div>
    <div className="mt-1.5 flex justify-between text-[11px]" style={{ color: "var(--mfg)" }}><span>{labels[0]}</span><span>{labels[1]}</span></div></>;
}

/** Barra empilhada de proporção (ex.: abertos por severidade). */
export function Stack({ parts }: { parts: { n: number; color: string }[] }) {
  const total = Math.max(1, parts.reduce((a, p) => a + p.n, 0));
  return <div className="flex h-3 overflow-hidden rounded-sm" style={{ background: "var(--soft)" }}>{parts.map((p, i) => <div key={i} style={{ width: `${(p.n / total) * 100}%`, background: p.color }} />)}</div>;
}

/* ---------- listas ---------- */
export type Col<T> = { h: string; r: (x: T) => React.ReactNode; cls?: string };
/** Tabela de largura inteira (sangra o padding do main). Linha clicável abre o Sheet. */
export function Table<T>({ cols, rows, onRow, empty }: { cols: Col<T>[]; rows: T[]; onRow?: (x: T) => void; empty?: string }) {
  return (
    <div className="-mx-3 overflow-x-auto md:-mx-4">
      <table className="w-full min-w-[680px] text-left text-[13px]">
        <thead><tr className="border-b text-[11px] uppercase tracking-wider" style={{ color: "var(--mfg)" }}>{cols.map((c) => <th key={c.h} className={cn("px-3 py-2.5 font-medium first:pl-3 md:px-4", c.cls)}>{c.h}</th>)}</tr></thead>
        <tbody>
          {rows.map((x, i) => (
            <tr key={i} onClick={() => onRow?.(x)} className={cn("border-b", onRow && "hov cursor-pointer")}>
              {cols.map((c) => <td key={c.h} className={cn("px-3 py-3 align-middle md:px-4", c.cls)}>{c.r(x)}</td>)}
            </tr>
          ))}
          {!rows.length && <tr><td className="px-4 py-8 text-center" style={{ color: "var(--mfg)" }} colSpan={cols.length}>{empty ?? "Nada aqui."}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

/** Linha de feed/lista: hora mono, tipo, texto truncado. Largura inteira, borda embaixo. */
export function Row({ at, kind, hot, children, onClick, enter }: { at?: string; kind?: string; hot?: boolean; children: React.ReactNode; onClick?: () => void; enter?: boolean }) {
  return <button onClick={onClick} className="hov flex w-full cursor-pointer items-center gap-4 border-b px-3 py-2.5 text-left text-[13px] md:px-4" style={enter ? { animation: "fadein .3s ease-out" } : {}}>
    {at && <Mono>{at}</Mono>}
    {kind && <span className="hidden w-28 shrink-0 text-[12px] sm:inline" style={{ color: hot ? "var(--a)" : "var(--mfg)" }}>{kind}</span>}
    <span className="min-w-0 flex-1 truncate">{children}</span>
  </button>;
}

/* ---------- controles ---------- */
/** Abas de filtro: ativa = fundo --soft + texto e contorno no acento. */
export function Tabs<T extends string>({ value, options, onChange }: { value: T; options: readonly T[]; onChange: (v: T) => void }) {
  return <div className="mb-3 flex flex-wrap gap-1">{options.map((o) => (
    <button key={o} onClick={() => onChange(o)} className={cn("h-7 cursor-pointer rounded-md px-2.5 text-[12.5px]", o === value ? "" : "hov")}
      style={o === value ? { background: "var(--soft)", color: "var(--a)", boxShadow: "inset 0 0 0 1px color-mix(in oklch, var(--a) 45%, transparent)" } : { color: "var(--mfg)" }}>{o}</button>
  ))}</div>;
}

/** Botão. primary = fundo no acento, texto quase preto. Um primary por bloco. */
export function Btn({ children, primary, onClick }: { children: React.ReactNode; primary?: boolean; onClick?: () => void }) {
  return <button onClick={onClick} className={cn("h-8 cursor-pointer rounded-md border px-3 text-[12.5px]", !primary && "hov")} style={primary ? { background: "var(--a)", color: "#0b0d12", borderColor: "var(--a)", fontWeight: 600 } : {}}>{children}</button>;
}

export const field = "h-9 w-full rounded-md border bg-transparent px-2.5 text-[13px] outline-none focus:border-[var(--a)]";
/** Campo de formulário com rótulo e nota. */
export const Field = ({ t, n, children }: { t: string; n?: string; children: React.ReactNode }) => <label className="block"><span className="mb-1 block text-[12px] font-medium">{t}</span>{children}{n && <span className="mt-1 block text-[11.5px]" style={{ color: "var(--mfg)" }}>{n}</span>}</label>;

/* ---------- camadas ---------- */
export type SheetT = { title: string; sub?: React.ReactNode; body: React.ReactNode } | null;
/** Painel lateral à direita: TODO detalhe abre aqui. Fecha no X, Esc e clique fora. */
export function Sheet({ s, close }: { s: SheetT; close: () => void }) {
  React.useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && close(); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [close]);
  if (!s) return null;
  return <>
    <div className="absolute inset-0 z-40 bg-black/40" onClick={close} />
    <aside className="absolute inset-y-0 right-0 z-50 flex w-[520px] max-w-full flex-col border-l shadow-2xl" style={{ background: "var(--card)", animation: "slidein .2s ease-out" }}>
      <div className="flex items-start gap-3 border-b px-5 py-4">
        <div className="min-w-0 flex-1"><h3 className="text-[16px] font-semibold leading-snug">{s.title}</h3>{s.sub && <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[12.5px]">{s.sub}</div>}</div>
        <button onClick={close} className="hov flex size-8 cursor-pointer items-center justify-center rounded-md" aria-label="Fechar"><X className="size-4" /></button>
      </div>
      <div data-own-scroll className="flex-1 overflow-y-auto px-5 pb-6 pt-1 text-[13.5px] leading-relaxed">{s.body}</div>
    </aside>
  </>;
}

/** Aviso no canto inferior direito, com faixa de 3px na cor da severidade. */
export function Toast({ label, title, color, onOpen, onClose }: { label: string; title: string; color: string; onOpen?: () => void; onClose: () => void }) {
  return <div className="absolute bottom-4 right-4 z-30 flex w-[320px] max-w-[calc(100%-2rem)] items-start gap-3 border p-3 shadow-2xl" style={{ background: "var(--card)", animation: "fadein .25s ease-out", borderLeft: `3px solid ${color}` }}>
    <button onClick={onOpen} className="min-w-0 flex-1 cursor-pointer text-left">
      <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--mfg)" }}>{label}</div>
      <div className="mt-1 text-[13px]">{title}</div>
    </button>
    <button onClick={onClose} className="cursor-pointer" style={{ color: "var(--mfg)" }} aria-label="Fechar"><X className="size-3.5" /></button>
  </div>;
}
