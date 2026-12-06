/*
 * Exemplo mínimo de app com a casca e as peças. Dados fictícios.
 * Serve de ponto de partida (copie e troque NAV, telas e acento) e de prévia para print.
 */
import * as React from "react";
import { Activity, LayoutDashboard, ListChecks } from "lucide-react";
import { Shell, Chip, useSheet, type NavGroup } from "./Shell";
import { Kpis, Panel, Bars, Stack, Table, Tabs, Row, LevelTag, Status, Mono, H, KV, Pre, Btn, LEVEL_COLOR, type Level } from "./primitives";

type Item = { id: string; titulo: string; nivel: Level; status: string; area: string };
const ITEMS: Item[] = [
  { id: "ITM-014", titulo: "Revisar texto da página inicial", nivel: "Urgente", status: "Em andamento", area: "site" },
  { id: "ITM-013", titulo: "Ajustar menu no celular", nivel: "Alta", status: "Novo", area: "app" },
  { id: "ITM-011", titulo: "Trocar imagem do cabeçalho", nivel: "Média", status: "Concluído", area: "site" },
  { id: "ITM-009", titulo: "Atualizar link do rodapé", nivel: "Baixa", status: "Novo", area: "docs" },
];

function useDetail() {
  const set = useSheet();
  return (x: Item) => set({
    title: `${x.id} · ${x.titulo}`,
    sub: <><LevelTag s={x.nivel} /><Status s={x.status} /><Mono>{x.area}</Mono></>,
    body: <><H>Resumo</H><p>Exemplo de detalhe. Todo clique abre aqui, à direita.</p>
      <H>Registro</H><Pre>{`area: ${x.area}\nstatus: ${x.status}`}</Pre>
      <H>Dados</H><KV k="Área">{x.area}</KV><KV k="Nível">{x.nivel}</KV>
      <div className="mt-5 flex flex-wrap gap-2"><Btn primary>Marcar como concluído</Btn><Btn>Adiar</Btn></div></>,
  });
}

function Visao() {
  const open = useDetail();
  const lv = (["Urgente", "Alta", "Média", "Baixa"] as Level[]).map((s) => ({ s, n: ITEMS.filter((i) => i.nivel === s).length }));
  return <div className="space-y-8">
    <Kpis items={[["Ciclo", "12", "3/4 · em curso"], ["Abertos", "3"], ["Urgentes", "1"], ["Áreas", "3"], ["Concluídos 7d", "5"]]} />
    <div className="grid gap-8 lg:grid-cols-3">
      <Panel title="Abertos por nível"><Stack parts={lv.map(({ s, n }) => ({ n, color: LEVEL_COLOR[s] }))} />
        <ul className="mt-3 space-y-2 text-[13px]">{lv.map(({ s, n }) => <li key={s} className="flex justify-between"><LevelTag s={s} /><span>{n}</span></li>)}</ul></Panel>
      <Panel title="Novos por ciclo"><Bars values={[4, 6, 3, 5, 2, 4, 3, 1]} labels={["", "ciclo 12"]} /></Panel>
      <Panel title="Fontes"><ul className="space-y-2.5 text-[13px]"><li className="flex justify-between"><span>Fonte A</span><Mono>há 12 s</Mono></li><li className="flex justify-between"><span>Fonte B</span><Mono>há 3 min</Mono></li></ul></Panel>
    </div>
    <Panel title="Precisa de atenção">
      <ul className="-mx-3 border-t md:-mx-4">{ITEMS.filter((i) => ["Urgente", "Alta"].includes(i.nivel)).map((i) =>
        <li key={i.id}><button onClick={() => open(i)} className="hov flex w-full cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 border-b px-3 py-2.5 text-left text-[13px] md:px-4"><Mono>{i.id}</Mono><span className="flex-1">{i.titulo}</span><LevelTag s={i.nivel} /><Status s={i.status} /></button></li>)}</ul>
    </Panel>
  </div>;
}

function Lista() {
  const open = useDetail();
  const [t, setT] = React.useState<"Abertos" | "Concluídos" | "Todos">("Abertos");
  const rows = ITEMS.filter((i) => t === "Todos" || (t === "Concluídos") === (i.status === "Concluído"));
  return <><Tabs value={t} options={["Abertos", "Concluídos", "Todos"] as const} onChange={setT} />
    <Table rows={rows} onRow={open} cols={[
      { h: "Id", r: (x) => <Mono>{x.id}</Mono>, cls: "w-28" },
      { h: "Item", r: (x) => x.titulo },
      { h: "Nível", r: (x) => <LevelTag s={x.nivel} /> },
      { h: "Status", r: (x) => <Status s={x.status} /> },
      { h: "Área", r: (x) => <Mono>{x.area}</Mono> },
    ]} /></>;
}

function AoVivo() {
  const open = useDetail();
  return <div className="-mx-3 border-t md:-mx-4">{ITEMS.map((i, n) =>
    <Row key={i.id} at={`14:0${n}:1${n}`} kind={n === 0 ? "Novo item" : "Evento"} hot={n === 0} onClick={() => open(i)}>{i.id} {i.titulo} · {i.area}</Row>)}</div>;
}

const NAV: NavGroup[] = [
  { group: "", items: [{ id: "aovivo", label: "Ao vivo", icon: Activity }, { id: "visao", label: "Visão geral", icon: LayoutDashboard }] },
  { group: "Trabalho", items: [{ id: "itens", label: "Itens", icon: ListChecks }] },
];

export default function Example({ accent = "#ff5a5a" }: { accent?: string }) {
  return <Shell name="Exemplo" sub="Ambiente de exemplo" accent={accent} home="aovivo" nav={NAV}
    mark={<svg viewBox="0 0 24 24" className="size-3.5" aria-hidden><rect x="4" y="5" width="5" height="14" fill="currentColor" opacity=".45" /><rect x="13" y="9" width="7" height="7" fill="var(--a)" /></svg>}
    screens={{ aovivo: <AoVivo />, visao: <Visao />, itens: <Lista /> }}
    right={<><Chip dot="var(--ok)">ao vivo</Chip><Chip>DADOS DE EXEMPLO</Chip></>}
    back={{ label: "exemplo.test", href: "/" }} onSearch={() => {}} />;
}
