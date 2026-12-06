# Peças

Código em [src/primitives.tsx](../src/primitives.tsx) e [src/Shell.tsx](../src/Shell.tsx). Uso real em [src/Example.tsx](../src/Example.tsx).

## Texto e marcação

| Peça | Quando | Não use para |
|---|---|---|
| `SevTag` | severidade (quadradinho + nome) | status |
| `Status` | estado de um item (pílula com ponto) | severidade, contagens |
| `Mono` | id, hora, host, CVE, versão | frases |
| `H` | rótulo de seção dentro do painel lateral | título de tela |
| `KV` | pares chave/valor no painel lateral | tabelas com mais de 2 colunas |
| `Pre` | evidência, regra, comando, payload | texto corrido |

## Blocos

- `Panel`: título caps pequeno + conteúdo, SEM borda. É o "card" deste sistema.
- `Kpis`: 2 a 5 números em tiras separadas por 1px; o último pode ter nota.
- `Bars`: série curta; tudo cinza, só a última barra no acento.
- `Stack`: proporção (abertos por severidade), sempre com a legenda em lista embaixo.

## Listas

- `Table`: largura inteira, cabeçalho caps 11px em `--mfg`, linha de 1px, `onRow` abre o `Sheet`. Vazio diz o que fazer ("Sem eventos ainda. Rode uma rodada em Escopo.").
- `Row`: linha de feed (hora, tipo, texto truncado). Linha nova entra com `fadein`. Tipo importante no acento (`hot`).
- Lista "Precisa de atenção": `ul.-mx-3.border-t` de botões `hov` com `Mono` id, texto, `SevTag`, `Status`.

## Controles

- `Tabs`: filtros no topo da tela. Ativa = `--soft` + texto e contorno no acento.
- `Btn`: `primary` (fundo no acento, texto `#0b0d12`, peso 600) uma vez por bloco; o resto contorno com `hov`.
- `Field` + `field`: rótulo 12px, campo `h-9`, foco com borda no acento, nota 11.5px.
- Hover em tudo que é clicável: classe `hov` (branco 5%). Nada muda de cor no hover além disso.

## Camadas

- `Sheet` (painel lateral): título `ID · nome`, linha de `sub` com `SevTag`/`Status`/`Mono`, corpo com `H` + texto/`Pre`/`KV`, ações `Btn` no fim. Rola por dentro (`data-own-scroll`).
- `Toast`: canto inferior direito, 320px, faixa de 3px na cor da severidade, clique abre o `Sheet`.
- Paleta (⌘K buscar, ⌘J perguntar à IA, Tab alterna): no red/blue está em `src/app/App.tsx` (`Palette`) + `src/app/search.ts`. A casca já chama `onSearch(mode)`; ligue a sua paleta ali. Resposta da IA cita fontes `[n]` e diz que é demonstração quando for.

## Casca

`Shell` monta: menu lateral (grupos, item ativo em `--soft`, recolhe para 56px e lembra no `localStorage`, vira gaveta no celular), barra de topo (`grupo › Tela`, campo de busca largo com `IA` e `⌘K`, chips à direita), `main` com a tela do hash e o `Sheet`. Telas mudam por `#id` (link `href="#id"`); trocar de tela fecha o painel.

- `Chip`: estado global na barra (rodada, "ao vivo" com ponto, "DADOS DE EXEMPLO").
- Seletor de ambiente/projeto e usuário no rodapé do menu: ver `Inner` no red/blue (não estão na casca genérica).
- App dentro de iframe na landing: repasse a roda do mouse para a página (exceto `[data-own-scroll]`) e use `overflow-hidden` no `main`; ver `Inner` no red/blue.
