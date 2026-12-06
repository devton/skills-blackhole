id: redblue-designsystem.workflow.landing

# landing

## Goal
Montar ou mudar a landing de um site Vipnix no visual Vipnix Mono, na ordem e com as peças de [layout.md](../../reference/layout.md).

## Scope
- Applies to: `src/pages/index.astro` (ou equivalente) do site, textos da página, `public/favicon.svg`.
- Does not cover: o app embutido no iframe (ver [app](../app/SKILL.md)), mudar peças do design system (ver [component](../component/SKILL.md)).

## Triggers
- Arquivos: `src/pages/index.astro`, `src/content.ts`.
- Pedidos: "landing nova no estilo do red/blue", "hero", "muda o texto", "seção nova", "site irmão".

## Inputs
- Site alvo (repo ou pasta, domínio) e acento escolhido.
- Fatos de venda aprovados pelo dono, palavra por palavra.
- Se tem app: rota da demo (`/demo#<tela>`).

## Invariants
- Regras 1 a 12 do [SKILL.md](../../SKILL.md#regras-testáveis).
- Ordem da [landing](../../reference/layout.md#landing-uma-página-nesta-ordem); nada da lista "Não entra".
- Textos pelo [voice.md](../../reference/voice.md); conteúdo num objeto (`src/content.ts`) e não espalhado no markup.
- Um botão no acento por página.
- Copie `src/mono.css` e `src/landing.tsx` para o site; não reescreva as classes à mão.

## Procedure
1. Copie `src/{mono.css,landing.tsx}` para o site (ex.: `src/ds/`) e importe `mono.css` depois do Tailwind.
2. Escreva `src/content.ts` com `motto`, `h1`, `sub`, `items`, `cta`, `steps`, `more`, `accent`.
3. Monte `index.astro` com `TopBar`, `Hero`, `AppFrame` (se há app), `Steps`, `Grid`, `Footer` (sem `client:*`); cole `APP_FRAME_SCRIPT` num `<script is:inline>`.
4. `npx astro build` sem erro.
5. Siga para [review](../review/SKILL.md).

## Outputs
- Página no site alvo, `content.ts`, favicon no padrão, prints do review.

## Review gate
- [ ] Ordem e peças batem com layout.md.
- [ ] Acento só nos lugares da regra 2.
- [ ] Um botão principal; nenhum card, preço ou depoimento.
- [ ] Build passa; prints conferidos.

## References
- [SKILL.md](../../SKILL.md), [layout.md](../../reference/layout.md), [voice.md](../../reference/voice.md), [tokens.md](../../reference/tokens.md)
