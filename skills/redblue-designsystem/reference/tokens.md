# Tokens

Fonte da verdade: [src/mono.css](../src/mono.css). Esta página explica o uso; não copie valores para outro lugar, importe o CSS.

## Cor

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#06070a` | fundo da página, do app e das tiras de grade |
| `--fg` | `#e5e7eb` | texto do app |
| `--card` | `#0a0c10` | só camadas: painel lateral, menus, toast, paleta |
| `--rail` | `#050608` | menu lateral, blocos `<pre>` |
| `--muted` | `#11141a` | fundo neutro raro |
| `--mfg` | `#7b8494` | texto secundário, rótulos, cabeçalho de tabela, ids |
| `--line` | `rgba(255,255,255,.1)` | toda borda (o `.app *` já aplica) |
| `--a` | por site | acento; quente `#ff5a5a`, frio `#4da3ff` |
| `--soft` | `--a` a 14% | fundo do item ativo e do ícone da marca |
| `--ok` / `--warn` / `--bad` | `#3ddc84` / `#f5c84b` / `#ff4d6a` | estado do sistema (ponto "ao vivo", rodando, erro) |

Na landing (fora de `.app`) use as classes do Tailwind: texto `neutral-300` (corpo), `neutral-400/500` (secundário), `neutral-600` (rodapé, números de passo), `white` (títulos); bordas `white/10`, `white/15` no frame e no botão "Entrar".

### Nível e status

Em [src/primitives.tsx](../src/primitives.tsx) (`LEVEL_COLOR`, `STATUS_COLOR`). Nível: Urgente `#ff4d6a`, Alta `#ff8a3d`, Média `#f5c84b`, Baixa `#8a94a6`, Info `#5b6577`. Status verde = concluído (`Concluído`, `Resolvido`, `Ativo`, `Publicado`), amarelo = em curso, azul = em revisão, laranja = aberto, cinza = novo/pausado/rascunho, vermelho = erro. Novo status: acrescente no mapa, não pinte na tela.

## Tipo

- Corpo: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Na landing, `font-mono` no `<body>`.
- Títulos: `ui-sans-serif, system-ui, Inter`, peso 600, `tracking-tight`. Landing h1 `text-4xl/6xl/7xl` com `leading-[1.02]`; h2 `text-2xl/3xl`. App h1 18px.
- Escala do app: 10.5px (grupo do menu), 11px (rótulos caps `uppercase tracking-wider`), 11.5px (notas, pílula), 12px (mono, ids), 12.5px (botões, abas, campos), 13px (base), 13.5px (menu, corpo do painel), 16px (título do painel), 26px (número de KPI).
- Rótulos de seção na landing: 11px, `uppercase`, `tracking-[0.3em]`.

## Forma e espaço

- Raio 0 no app. `rounded-full` só em status e pontos; `rounded-[2px]` no quadradinho de nível.
- Alturas: botão, aba de busca, chip 32px (`h-8`); aba 28px (`h-7`); campo 36px (`h-9`); barra de topo 52px; topo do menu 48px.
- Menu lateral 232px aberto, 56px fechado. Painel lateral 520px.
- Padding do `main`: 12px, 16px a partir de `md`. Entre blocos de tela: `space-y-8`; grade de painéis `gap-8 lg:grid-cols-3`.
- Landing: `max-w-6xl px-6`, seções com `mt-16 lg:mt-24` (ou `lg:mt-20`).

## Movimento

`slidein .2s ease-out` (painel lateral), `fadein .25-.3s` (linha nova no feed, toast), `transition-[transform,width] 200ms` (menu). Ponto "ao vivo" com `animate-pulse`. Tudo desliga em `prefers-reduced-motion`.
