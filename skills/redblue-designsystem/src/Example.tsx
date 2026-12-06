/*
 * Vipnix Mono: exemplo mínimo de app com a casca e as peças. Dados fictícios.
 * Serve de ponto de partida (copie e troque NAV, telas e acento) e de prévia para print.
 */
import * as React from "react";
import { Activity, LayoutDashboard, Server } from "lucide-react";
import { Shell, Chip, useSheet, type NavGroup } from "./Shell";
import { Kpis, Panel, Bars, Stack, Table, Tabs, Row, SevTag, Status, Mono, H, KV, Pre, Btn, SEV_COLOR, type Sev } from "./primitives";

type Item = { id: string; titulo: string; sev: Sev; status: string; host: string };
const ITEMS: Item[] = [
  { id: "ITM-014", titulo: "Painel administrativo sem MFA", sev: "Crítica", status: "Confirmado", host: "srv-borda" },
  { id: "ITM-013", titulo: "TLS 1.0 ainda aceito", sev: "Alta", status: "Novo", host: "lb-01" },
  { id: "ITM-011", titulo: "Cabeçalho HSTS ausente", sev: "Média", status: "Corrigido", host: "www" },
  { id: "ITM-009", titulo: "Versão do servidor exposta", sev: "Baixa", status: "Novo", host: "www" },
];

function useDetail() {
  const set = useSheet();
  return (x: Item) => set({
    title: `${x.id} · ${x.titulo}`,
    sub: <><SevTag s={x.sev} /><Status s={x.status} /><Mono>{x.host}</Mono></>,
    body: <><H>Resumo</H><p>Exemplo de detalhe. Todo clique abre aqui, à direita.</p>
      <H>Evidência</H><Pre>{`GET https://${x.host}.example.test/\n200 OK`}</Pre>
      <H>Origem</H><KV k="Host">{x.host}</KV><KV k="Severidade">{x.sev}</KV>
      <div className="mt-5 flex flex-wrap gap-2"><Btn primary>Marcar como corrigido</Btn><Btn>Pedir reteste</Btn></div></>,
  });
}

function Visao() {
  const open = useDetail();
  const sev = (["Crítica", "Alta", "Média", "Baixa"] as Sev[]).map((s) => ({ s, n: ITEMS.filter((i) => i.sev === s).length }));
  return <div className="space-y-8">
    <Kpis items={[["Rodada", "12", "3/4 · testando"], ["Abertos", "3"], ["Críticos", "1"], ["Hosts", "16"], ["Corrigidos 7d", "5"]]} />
    <div className="grid gap-8 lg:grid-cols-3">
      <Panel title="Abertos por severidade"><Stack parts={sev.map(({ s, n }) => ({ n, color: SEV_COLOR[s] }))} />
        <ul className="mt-3 space-y-2 text-[13px]">{sev.map(({ s, n }) => <li key={s} className="flex justify-between"><SevTag s={s} /><span>{n}</span></li>)}</ul></Panel>
      <Panel title="Novos por rodada"><Bars values={[4, 6, 3, 5, 2, 4, 3, 1]} labels={["", "rodada 12"]} /></Panel>
      <Panel title="Bases"><ul className="space-y-2.5 text-[13px]"><li className="flex justify-between"><span>OSV</span><Mono>há 12 s</Mono></li><li className="flex justify-between"><span>CISA KEV</span><Mono>há 3 min</Mono></li></ul></Panel>
    </div>
    <Panel title="Precisa de atenção">
      <ul className="-mx-3 border-t md:-mx-4">{ITEMS.filter((i) => ["Crítica", "Alta"].includes(i.sev)).map((i) =>
        <li key={i.id}><button onClick={() => open(i)} className="hov flex w-full cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 border-b px-3 py-2.5 text-left text-[13px] md:px-4"><Mono>{i.id}</Mono><span className="flex-1">{i.titulo}</span><SevTag s={i.sev} /><Status s={i.status} /></button></li>)}</ul>
    </Panel>
  </div>;
}

function Lista() {
  const open = useDetail();
  const [t, setT] = React.useState<"Abertos" | "Corrigidos" | "Todos">("Abertos");
  const rows = ITEMS.filter((i) => t === "Todos" || (t === "Corrigidos") === (i.status === "Corrigido"));
  return <><Tabs value={t} options={["Abertos", "Corrigidos", "Todos"] as const} onChange={setT} />
    <Table rows={rows} onRow={open} cols={[
      { h: "Id", r: (x) => <Mono>{x.id}</Mono>, cls: "w-28" },
      { h: "Item", r: (x) => x.titulo },
      { h: "Severidade", r: (x) => <SevTag s={x.sev} /> },
      { h: "Status", r: (x) => <Status s={x.status} /> },
      { h: "Host", r: (x) => <Mono>{x.host}</Mono> },
    ]} /></>;
}

function AoVivo() {
  const open = useDetail();
  return <div className="-mx-3 border-t md:-mx-4">{ITEMS.map((i, n) =>
    <Row key={i.id} at={`14:0${n}:1${n}`} kind={n === 0 ? "Achado" : "Evento"} hot={n === 0} onClick={() => open(i)}>{i.id} {i.titulo} · {i.host}</Row>)}</div>;
}

const NAV: NavGroup[] = [
  { group: "", items: [{ id: "aovivo", label: "Ao vivo", icon: Activity }, { id: "visao", label: "Visão geral", icon: LayoutDashboard }] },
  { group: "Superfície", items: [{ id: "itens", label: "Itens", icon: Server }] },
];

export default function Example({ accent = "#ff5a5a" }: { accent?: string }) {
  return <Shell name="Vipnix Exemplo" sub="Ambiente de exemplo" accent={accent} home="aovivo" nav={NAV}
    mark={<svg viewBox="0 0 24 24" className="size-3.5" aria-hidden><rect x="4" y="5" width="5" height="14" fill="currentColor" opacity=".45" /><rect x="13" y="9" width="7" height="7" fill="var(--a)" /></svg>}
    screens={{ aovivo: <AoVivo />, visao: <Visao />, itens: <Lista /> }}
    right={<><Chip dot="var(--ok)">ao vivo</Chip><Chip>DADOS DE EXEMPLO</Chip></>}
    back={{ label: "exemplo.vipnix.cloud", href: "/" }} onSearch={() => {}} />;
}
