# Routing matrix

| Pedido | Arquivos tocados | Comando |
|---|---|---|
| "landing nova no estilo do red/blue", "hero", "seção", "texto da página" | `src/pages/index.astro` do site | `/redblue-designsystem landing` |
| "painel", "/app", "tela nova", "menu", "⌘K", "painel lateral", "demo" | `src/app/*` do site | `/redblue-designsystem app` |
| "muda o token", "peça nova", "acento novo", "a pílula/tabela/botão do design system" | `src/*`, `reference/*` | `/redblue-designsystem component` |
| "confere", "está no padrão?", "print", antes de qualquer entrega | página publicada ou build local | `/redblue-designsystem review` |

Pedido que mistura landing e app: rode `app` primeiro (a landing mostra o app no iframe), depois `landing`, depois `review`.
