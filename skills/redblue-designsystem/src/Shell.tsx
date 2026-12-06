/*
 * Vipnix Mono: casca do app (menu lateral expansível, barra de topo com busca, main, painel lateral).
 * Tirada de red/blue.vipnix.cloud (Inner em src/app/App.tsx), sem os dados de segurança.
 * Telas por hash (/app#<id>). Detalhes: chame useSheet()(sheet). Regras: reference/components.md.
 */
import * as React from "react";
import { PanelLeftOpen, PanelLeftClose, Search, Sparkles, ArrowLeft } from "lucide-react";
import { cn, Sheet, type SheetT } from "./primitives";

export type Icon = React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
export type NavItem = { id: string; label: string; icon: Icon };
export type NavGroup = { group: string; items: NavItem[] };

const SheetCtx = React.createContext<(s: SheetT) => void>(() => {});
/** Abre o painel lateral de qualquer tela. */
export const useSheet = () => React.useContext(SheetCtx);

export function Shell({ name, sub, mark, accent, nav, screens, home, right, back, storageKey, onSearch }: {
  name: string;                      // "Vipnix Red"
  sub?: string;                      // ambiente/projeto atual
  mark: React.ReactNode;             // svg 14px; usa currentColor + var(--a)
  accent: string;                    // valor de --a
  nav: NavGroup[];                   // primeiro grupo sem título
  screens: Record<string, React.ReactNode>;
  home: string;                      // tela inicial (o primeiro item: "Ao vivo")
  right?: React.ReactNode;           // chips da barra de topo (filtro de tempo, "ao vivo", "DADOS DE EXEMPLO")
  back?: { label: string; href: string };
  storageKey?: string;               // localStorage do menu largo/estreito
  onSearch?: (mode: "buscar" | "perguntar") => void; // abre a paleta (⌘K / ⌘J)
}) {
  const all = nav.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group })));
  const [screen, setScreen] = React.useState(home);
  const [wide, setWide] = React.useState(true);
  const [menu, setMenu] = React.useState(false);
  const [sheet, setSheet] = React.useState<SheetT>(null);
  const key = storageKey ?? `${name}-rail`;
  React.useEffect(() => {
    const read = () => { const h = location.hash.slice(1); setScreen(all.some((s) => s.id === h) ? h : home); setSheet(null); setMenu(false); };
    read(); addEventListener("hashchange", read);
    try { const v = localStorage.getItem(key); if (v) setWide(v === "1"); } catch {}
    const k = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || !onSearch) return;
      const c = e.key.toLowerCase();
      if (c === "k") { e.preventDefault(); onSearch("buscar"); }
      if (c === "j") { e.preventDefault(); onSearch("perguntar"); }
    };
    addEventListener("keydown", k);
    return () => { removeEventListener("hashchange", read); removeEventListener("keydown", k); };
  }, []);
  const toggleWide = () => setWide((w) => { try { localStorage.setItem(key, w ? "0" : "1"); } catch {} return !w; });
  const cur = all.find((s) => s.id === screen) ?? all[0];
  const open = wide || menu;
  const close = React.useCallback(() => setSheet(null), []);

  return <SheetCtx.Provider value={setSheet}>
    <div className="app relative flex h-dvh w-full overflow-hidden text-[13px]" style={{ ["--a" as string]: accent }}>
      {menu && <div className="absolute inset-0 z-30 bg-black/40 md:hidden" onClick={() => setMenu(false)} />}
      <aside className={cn("absolute inset-y-0 left-0 z-40 flex w-[232px] shrink-0 flex-col border-r transition-[transform,width] duration-200 md:static md:translate-x-0",
        menu ? "translate-x-0" : "-translate-x-full", wide ? "md:w-[232px]" : "md:w-[56px]")} style={{ background: "var(--rail)" }}>
        <div className={cn("flex h-12 shrink-0 items-center gap-1.5 px-2", !open && "md:h-auto md:flex-col md:justify-center md:gap-1 md:px-0 md:py-2")}>
          <div className={cn("flex h-8 min-w-0 items-center gap-2 px-1.5", open ? "flex-1" : "md:w-9 md:justify-center md:px-0")}>
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md" style={{ background: "var(--soft)" }}>{mark}</span>
            <span className={cn("min-w-0 flex-1", !open && "md:hidden")}><span className="block truncate text-[13px] font-semibold">{name}</span>{sub && <span className="block truncate text-[11px]" style={{ color: "var(--mfg)" }}>{sub}</span>}</span>
          </div>
          <button onClick={toggleWide} className="hov hidden size-8 shrink-0 cursor-pointer items-center justify-center rounded-md md:flex" aria-label={wide ? "Recolher menu" : "Expandir menu"} style={{ color: "var(--mfg)" }}>
            {wide ? <PanelLeftClose className="size-4" /> : <PanelLeftOpen className="size-4" />}</button>
        </div>
        <nav className={cn("flex-1 overflow-y-auto px-2 pb-3", !open && "md:px-0")}>
          {nav.map((g, gi) => <div key={g.group || "top"} className={cn("flex flex-col gap-0.5", !open && "md:items-center", gi > 0 && (open ? "mt-3" : "mt-2 border-t pt-2"))}>
            {g.group && <div className={cn("px-2 pb-1 text-[10.5px] font-medium uppercase tracking-wider", !open && "md:hidden")} style={{ color: "var(--mfg)" }}>{g.group}</div>}
            {g.items.map((it) => { const I = it.icon; const on = it.id === screen; return (
              <a key={it.id} href={`#${it.id}`} title={open ? undefined : it.label} aria-label={it.label}
                className={cn("flex h-8 w-full shrink-0 items-center gap-2.5 rounded-md px-2 text-left text-[13.5px]", !on && "hov", !open && "md:size-9 md:justify-center md:px-0")}
                style={on ? { background: "var(--soft)", color: "var(--a)" } : { color: "var(--mfg)" }}>
                <I className="size-[17px] shrink-0" /><span className={cn("truncate", !open && "md:hidden")}>{it.label}</span>
              </a>); })}
          </div>)}
        </nav>
        {back && <div className={cn("flex shrink-0 items-center gap-2 border-t px-3 py-2.5", !open && "md:flex-col md:px-0")}>
          <a href={back.href} target="_top" className={cn("hov flex h-8 items-center gap-2 rounded-md px-1.5 text-[12.5px]", !open && "md:w-9 md:justify-center md:px-0")} style={{ color: "var(--mfg)" }}><ArrowLeft className="size-4" /><span className={cn(!open && "md:hidden")}>{back.label}</span></a>
        </div>}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[52px] shrink-0 items-center gap-2 border-b px-3 md:px-4">
          <button onClick={() => setMenu(true)} className="flex size-8 cursor-pointer items-center justify-center rounded-md border md:hidden" aria-label="Menu"><PanelLeftOpen className="size-4" /></button>
          {cur.group && <><span className="hidden text-[13px] sm:inline" style={{ color: "var(--mfg)" }}>{cur.group}</span><span className="hidden opacity-50 sm:inline">›</span></>}
          <h1 className="truncate text-[18px] font-semibold tracking-tight">{cur.label}</h1>
          {onSearch && <button onClick={() => onSearch("buscar")} className="hov ml-4 hidden h-8 w-full max-w-[380px] cursor-pointer items-center gap-2 border px-2.5 text-[12.5px] md:flex" style={{ color: "var(--mfg)" }}>
            <Search className="size-4 shrink-0" /><span className="flex-1 truncate text-left">Buscar ou perguntar…</span>
            <span onClick={(e) => { e.stopPropagation(); onSearch("perguntar"); }} className="hidden items-center gap-1 border-l pl-2 lg:flex" style={{ color: "var(--a)" }}><Sparkles className="size-3.5" />IA</span>
            <kbd className="rounded border px-1 text-[10px]">⌘K</kbd></button>}
          <div className="ml-auto flex items-center gap-1.5">{right}</div>
        </header>
        <main key={screen} className="min-h-0 flex-1 overflow-auto p-3 md:p-4">{screens[cur.id]}</main>
      </div>
      <Sheet s={sheet} close={close} />
    </div>
  </SheetCtx.Provider>;
}

/** Chip da barra de topo (h-8, borda fina). dot = ponto pulsando "ao vivo". */
export const Chip = ({ children, dot }: { children: React.ReactNode; dot?: string }) =>
  <span className="hidden h-8 items-center gap-1.5 rounded-md border px-2.5 text-[12.5px] sm:flex">{dot && <span className="size-1.5 animate-pulse rounded-full" style={{ background: dot }} />}{children}</span>;
