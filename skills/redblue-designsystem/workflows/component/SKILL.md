id: redblue-designsystem.workflow.component

# component

## Goal
Criar ou mudar uma peça ou token do design system em `src/` mantendo as referências em dia.

## Scope
- Applies to: `src/*`, `reference/*`.
- Does not cover: aplicar a mudança nos sites (cada site copia de novo via [landing](../landing/SKILL.md) ou [app](../app/SKILL.md)).

## Triggers
- Arquivos: `src/**`.
- Pedidos: "peça nova", "muda o token", "acento novo", "a tabela/pílula/botão do design system".

## Inputs
- Peça ou token alvo; onde já aparece num site (print ou caminho).

## Invariants
- `mono.css` é a fonte dos valores; `tokens.md` só explica. Sem valor duplicado em prosa que contradiga o CSS.
- Peça nova só se já existe em pelo menos um site em produção ou o dono pediu; nada especulativo.
- Peça respeita as regras 1 a 12 do [SKILL.md](../../SKILL.md#regras-testáveis); sem dependência nova além de React, Tailwind 4 e lucide-react.
- Comentário de uma linha no topo de cada peça dizendo quando usar.

## Procedure
1. Ache a peça no site de origem (red/blue: `/mnt/project-files/red/src/app/App.tsx`).
2. Edite `src/primitives.tsx`, `src/Shell.tsx`, `src/landing.tsx` ou `src/mono.css`.
3. Use a peça em `src/Example.tsx` se for do app.
4. Atualize a tabela/linha em `tokens.md`, `components.md` ou `layout.md`.
5. Build de checagem: copie `src/` para um projeto Astro de teste (ex.: cópia do red em `/tmp`) e rode `npx astro build`.
6. Siga para [review](../review/SKILL.md) com print do `Example`.

## Outputs
- Arquivos em `src/` e referências atualizadas, print do exemplo.

## Review gate
- [ ] Referência e código dizem a mesma coisa.
- [ ] Build de checagem passa.
- [ ] Nenhuma regra do SKILL.md quebrada pela peça.

## References
- [SKILL.md](../../SKILL.md), [tokens.md](../../reference/tokens.md), [components.md](../../reference/components.md)
