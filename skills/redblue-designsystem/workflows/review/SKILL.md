id: redblue-designsystem.workflow.review

# review

## Goal
Conferir uma página (landing ou app) contra as regras do Vipnix Mono e produzir prints para o dono aprovar.

## Scope
- Applies to: qualquer build local ou URL publicada que diz seguir o Vipnix Mono.
- Does not cover: publicar (deploy é do projeto do site, com ok do dono).

## Triggers
- Fim de [landing](../landing/SKILL.md), [app](../app/SKILL.md) ou [component](../component/SKILL.md).
- Pedidos: "confere", "está no padrão?", "manda print".

## Inputs
- URL (build local com `npx astro preview` ou publicada) e rotas.

## Invariants
- Dados fictícios nos prints.
- Regra que falha é listada com arquivo e linha; não "parece ok".

## Procedure
1. Prints Playwright de cada rota em 1440×900 e 390×844 (deviceScaleFactor 2 para o dono, 1 para conferência própria), console sem erro.
2. No app: um print com o `Sheet` aberto e um com o menu recolhido.
3. Confira as regras 1 a 12 do [SKILL.md](../../SKILL.md#regras-testáveis) no print e no código:
   - `grep -nE "rounded-(lg|xl|2xl)|shadow-(sm|md|lg)" src/app` só pode achar camadas (Sheet, Toast, paleta).
   - `grep -n "—" src/` vazio (sem travessão longo nos textos).
   - cor hex fora de `mono.css`, `SEV_COLOR`, `STATUS_COLOR` e do acento = falha.
4. Liste o que falha; volte ao workflow de origem; repita até passar.
5. Entregue os prints ao dono.

## Outputs
- Prints (pasta do projeto, ex.: `/mnt/project-files/<site>/prints/`) e lista de regras conferidas.

## Review gate
- [ ] 12 regras conferidas, cada uma com passa/falha.
- [ ] Prints de desktop e celular, nada cortado ou sobreposto.
- [ ] Console sem erro.

## References
- [SKILL.md](../../SKILL.md), [layout.md](../../reference/layout.md), [voice.md](../../reference/voice.md)
