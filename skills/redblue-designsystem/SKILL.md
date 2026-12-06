---
name: redblue-designsystem
description: Design system minimalista da Vipnix (o de red.vipnix.cloud e blue.vipnix.cloud). Use para montar, mudar ou revisar landing ou app de um site Vipnix nesse visual: preto, mono, quadrado, linhas de 1px, um acento, sem cards, detalhe sempre no painel lateral.
version: 1.0.0
author: skills-blackhole
license: MIT
---

# redblue-designsystem

Tirado em 2026-12-06 do código de red.vipnix.cloud e blue.vipnix.cloud (Workers `red` e `blue`; fonte em `/mnt/project-files/red/` e `/blue/`, mesmo código, `src/side.ts` escolhe o lado). Stack de referência: Astro 5 estático + React 19 + Tailwind 4 + lucide-react. Cópia canônica também em `devton/agentcloud` (`design-system/mono/`, nome interno Vipnix Mono). O app segue a navegação do painel do firewall (menu expansível, ⌘K, painel lateral) com o visual da prévia preta do red/blue.

## O que vive aqui

| Peça | Arquivo | Explicação |
|---|---|---|
| Tokens e escopo `.app` | [src/mono.css](src/mono.css) | [reference/tokens.md](reference/tokens.md) |
| Peças do app | [src/primitives.tsx](src/primitives.tsx) | [reference/components.md](reference/components.md) |
| Casca do app | [src/Shell.tsx](src/Shell.tsx) | [reference/components.md](reference/components.md#casca) |
| Peças da landing | [src/landing.tsx](src/landing.tsx) | [reference/layout.md](reference/layout.md) |
| Exemplo | [src/Example.tsx](src/Example.tsx) | ponto de partida e prévia |
| Tom dos textos | | [reference/voice.md](reference/voice.md) |

## Orquestrador

1. Classifique o pedido com [reference/routing-matrix.md](reference/routing-matrix.md).
2. Carregue só o contrato do workflow escolhido.
3. Feche sempre pelo [review](workflows/review/SKILL.md): print de desktop e celular antes de entregar.

## Command routing (router-only)

Invocação: `/redblue-designsystem <cmd>`. Se o agente não lê subcomandos, pegue `<cmd>` da mensagem.

| cmd | contrato |
|---|---|
| `landing` | [workflows/landing/SKILL.md](workflows/landing/SKILL.md) |
| `app` | [workflows/app/SKILL.md](workflows/app/SKILL.md) |
| `component` | [workflows/component/SKILL.md](workflows/component/SKILL.md) |
| `review` | [workflows/review/SKILL.md](workflows/review/SKILL.md) |

Sem aliases fora desta tabela.

## Regras (testáveis)

1. Fundo `#06070a`. Só tema escuro.
2. Um acento por site em `--a` (red `#ff5a5a`, blue `#4da3ff`, outro site escolhe o seu). O acento aparece em: lema, `›` das listas, botão principal, item ativo do menu, aba ativa, última barra do gráfico. Em mais nada.
3. Texto em mono (`ui-monospace`). Sans só em `h1`, `h2` de seção e `h3` do app.
4. Quadrado: nenhum `border-radius` no app (o `mono.css` zera `rounded-sm/md/lg/xl`). Única forma redonda: pílula de status e pontos.
5. Linhas de 1px em `white/10` (`--line`). Grades e números separados por `gap-px` sobre fundo de linha, nunca por cards.
6. Sem cards, sem card dentro de card, sem sombra no conteúdo. Sombra só em camada que flutua (painel lateral, toast, paleta, frame do app na landing).
7. Listas e tabelas em largura inteira (sangram o padding do `main` com `-mx-3 md:-mx-4`).
8. Todo detalhe de algo clicável abre no painel lateral direito (`Sheet`, 520px, fecha no X, Esc e clique fora). Nunca popover, linha expandida, modal central ou coluna extra.
9. Primeiro item do menu é o que está acontecendo agora ("Ao vivo").
10. Dados de exemplo são fictícios e marcados ("DADOS DE EXEMPLO"); IPs só de faixas de documentação (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24).
11. Textos em português, curtos, sem travessão longo ([reference/voice.md](reference/voice.md)).
12. Movimento só `slidein` (painel) e `fadein` (linha nova, toast), e respeita `prefers-reduced-motion`.

## Referências

- [reference/tokens.md](reference/tokens.md), [reference/components.md](reference/components.md), [reference/layout.md](reference/layout.md), [reference/voice.md](reference/voice.md)
- [reference/routing-matrix.md](reference/routing-matrix.md), [reference/role-contracts.md](reference/role-contracts.md)
- [docs/runbooks/agent-role-system.md](docs/runbooks/agent-role-system.md)
- Parente: o painel do firewall (`firewall/skills/vipnix-gateway/` em `devton/agentcloud`) usa a mesma navegação com outro visual (monoscope, azul-marinho).
