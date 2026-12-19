# skills-blackhole

Repository of agentic workflow skills. Each skill is a scoped, agent-oriented documentation contract for a specific technology or flow — agents load only what they need.

Built on the [agentic-workflow-blueprint](https://github.com/devton/agentic-workflow-blueprint) contract format.

## Structure

```
skills-blackhole/
  blueprint/                   ← agentic-workflow-blueprint (template + reference)
  skills/
    <technology>/
      SKILL.md                 ← entry point: goal, scope, auth, routing, pitfalls
      reference/               ← progressive disclosure: endpoint maps, routing matrices
      workflows/               ← chained workflows (optional)
  README.md
```

## How it works

1. **Blueprint** defines the contract format (Goal → Scope → Triggers → Procedure → Outputs → Review gate).
2. Pick a technology/flow → generate a skill following the blueprint.
3. Each skill is self-contained: the agent classifies the task → loads the right skill → executes deterministically.

## Available Skills

- **Pagar.me v5** (`skills/pagarme/v5/`) — Brazilian payment gateway (Stone). Full API v5 reference: auth, credit card, Pix, boleto, subscriptions, marketplace split, webhooks, recipients, anti-fraud. ~100 endpoints mapped.
- **Sim Studio AI** (`skills/sim-ai/`) — Open-source agent workflow platform with visual canvas editor (ReactFlow). Orchestrator skill routing to 7 sub-skill workflows: block system, toolbar, subblock system, block node canvas, canvas editor, knowledge/RAG, MCP integration. v0.6.84.
- **Container hardening** (`skills/devops/container-hardening/`) — Harden Docker / docker-compose services (also on Dokploy): capabilities, namespaces, seccomp, read-only rootfs, limits, docker.sock and userns-remap. Orchestrator routing to 7 workflows, each closed by an audit gate (`scripts/hardening-audit.sh`).
- **Red/Blue design system** (`skills/redblue-designsystem/`) — Minimalist dark design system for a landing + app: black, mono, square, 1px lines, one accent, no cards, details always in the right side panel. Tokens (`src/mono.css`), React + Tailwind 4 pieces (app shell, tables, sheet, landing), 12 testable rules, workflows landing/app/component/review.
- **Edge MCP platform** (`skills/devops/edge-mcp-platform/`) — Multi-tenant platform on Cloudflare where people and agents act through one policy-gated MCP server: Worker + OAuth 2.1 MCP, Durable Objects (alarms, WebSockets, SQLite), Open Policy Agent compiled to Wasm (users and agents as subjects), per-tenant sealed vault, Worker-generated SSH keys with an outbound runner, Astro + React + Zustand, and go-to-market with sales-machine-scaffold. Orchestrator routing to 7 workflows, tested reference code.
- **Living docs** (`skills/living-docs/`) — Product docs at `/docs` told as short steps beside the product's real screens (its own components on demo data, the live demo, files, animations), in two languages side by side, kept true in the same PR as every change (`soon` for open PRs, a customer-facing What's new). React + Tailwind 4 templates (reader, stages, tokens light/dark), a guard test, 12 testable rules, workflows setup/topic/stage/update/review.

## Adding a new skill

Use the blueprint as template:

1. Read `blueprint/SKILL.md` for the scaffolding procedure.
2. Create `skills/<tech>/SKILL.md` following the contract format.
3. Add `reference/` files for progressive disclosure (endpoint maps, routing matrices).
4. Update the **Available Skills** list above.
5. Commit.

## License

MIT
