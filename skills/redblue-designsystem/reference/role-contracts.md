# Role contracts

| Papel | Faz | Não faz | Entrega para |
|---|---|---|---|
| Builder | aplica tokens e peças num site (workflows `landing`, `app`) | inventa token, cor ou peça fora de `src/` | Reviewer |
| Maintainer | muda `src/*` e as referências (`component`) | muda um site específico | Reviewer |
| Reviewer | roda `review`: regras 1 a 12 do SKILL.md, prints 1440×900 e 390×844 | publica | Dono |
| Dono (ton) | aprova print e publicação | | |

Handoff: o Builder entrega caminho do build + rota; o Reviewer devolve a lista de regras que falham ou os prints aprovados. Publicar (deploy do Worker) só depois do ok do dono.
