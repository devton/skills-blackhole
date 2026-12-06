id: redblue-designsystem.workflow.app

# app

## Goal
Montar ou mudar um app/painel (casca, telas, detalhe, busca) no visual Vipnix Mono, com a navegação do red/blue.

## Scope
- Applies to: `src/app/*` e `src/pages/{app,demo}.astro` do site.
- Does not cover: landing (ver [landing](../landing/SKILL.md)), backend/API, mudar peças do design system (ver [component](../component/SKILL.md)).

## Triggers
- Arquivos: `src/app/**`, `src/pages/app.astro`, `src/pages/demo.astro`.
- Pedidos: "painel", "/app", "tela nova", "menu", "⌘K", "painel lateral", "demo".

## Inputs
- Site alvo, acento, lista de telas (grupo, id, rótulo, ícone lucide).
- Dados: fictícios (demo) ou fonte real (logado).

## Invariants
- Regras 1 a 12 do [SKILL.md](../../SKILL.md#regras-testáveis), em especial 6, 7 e 8 (sem cards, largura inteira, detalhe no `Sheet`).
- Primeiro item do menu = "Ao vivo" (ou o equivalente "o que acontece agora").
- Telas por hash; nunca navegar de página para mostrar detalhe.
- Peças só de `primitives.tsx`/`Shell.tsx`; peça que falta vai por [component](../component/SKILL.md), não inline.
- Demo marcada com chip "DADOS DE EXEMPLO".
- App em iframe na landing repassa a roda do mouse para a página ([components.md](../../reference/components.md#casca)).

## Procedure
1. Copie `src/{mono.css,primitives.tsx,Shell.tsx}` para o site; use `Example.tsx` como esqueleto.
2. Defina `NAV` (primeiro grupo sem título) e uma função por tela.
3. Cada tela: `Kpis` → `Panel`s → "Precisa de atenção", ou `Tabs` + `Table`. Clique chama `useSheet()`.
4. Página `app.astro`: `<App client:only="react" />`, `meta robots noindex`, `theme-color #06070a`.
5. Se houver busca: ligue a paleta em `onSearch` (modelo: `Palette` + `search.ts` do red/blue).
6. `npx tsc --noEmit` e `npx astro build` sem erro.
7. Siga para [review](../review/SKILL.md) com prints de `/app#<id>` de cada tela tocada e de um `Sheet` aberto.

## Outputs
- `src/app/*` do site, prints do review.

## Review gate
- [ ] Toda tela abre por `#id`, aparece no menu e (se houver) na busca.
- [ ] Todo clique de detalhe abre o `Sheet`; Esc fecha.
- [ ] Nenhuma caixa com borda em volta de bloco; nenhum `rounded` visível fora de status.
- [ ] Menu recolhe para 56px e vira gaveta no celular.
- [ ] tsc e build passam; prints conferidos.

## References
- [SKILL.md](../../SKILL.md), [components.md](../../reference/components.md), [layout.md](../../reference/layout.md#app), [tokens.md](../../reference/tokens.md)
