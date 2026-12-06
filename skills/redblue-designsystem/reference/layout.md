# Layout

## Landing (uma página, nesta ordem)

Peças em [src/landing.tsx](../src/landing.tsx).

1. `<body class="min-h-dvh text-neutral-300 antialiased font-mono" style="--a:<acento>">`.
2. `HeroBackdrop`: a animação do produto (canvas) apagada a 22%, sem texto, some para baixo. Opcional.
3. `<main class="relative mx-auto max-w-6xl px-6 pt-10 lg:pt-14">` com:
   - `TopBar`: `MARCA / TIME` em caps espaçado; à direita o site irmão (`site irmão →`) e "Entrar".
   - `Hero`: lema (3 verbos com `·`), h1 curto, uma frase, tags `›`, UM botão no acento ("Falar com a gente"), link secundário e nota pequena.
   - `AppFrame`: o app real (`/demo#visao`) num iframe com barra de janela, sobe com parallax (`APP_FRAME_SCRIPT`).
4. Segundo `<main class="mx-auto max-w-6xl px-6 pb-10 lg:pb-14">` com:
   - `Steps`: a oferta em 4 passos + linha "↺ e recomeça".
   - `Grid`: 4 itens "Além de…" separados por 1px.
   - `Footer`: cidade e ano à esquerda, domínio à direita.

Não entra: seção de preços, depoimentos, logos de clientes, FAQ, cards com ícone, segundo botão colorido, prévia estática do app (o app real no iframe substitui).

## App

1. Casca `Shell` em tela cheia (`h-dvh`), menu à esquerda, barra de topo 52px.
2. Tela = sequência vertical (`space-y-8`): `Kpis` → grade de `Panel` (`lg:grid-cols-3`) → lista "Precisa de atenção".
3. Tela de lista = `Tabs` + `Table` (ou `Row`s) em largura inteira. Sem coluna lateral de detalhe.
4. Detalhe = `Sheet`. Sempre.
5. Celular (390px): menu vira gaveta, chips somem (ficam rótulos essenciais), tabela rola na horizontal (`min-w-[680px]`).

## Imagens e marca

- Favicon: quadrado `#06070a` com raio 6, barra cinza `#2a303a` + bloco no acento.
- Marca do app: svg 14px em `size-6` com fundo `--soft`; `currentColor` + `var(--a)`.
- Sem fotos, sem ilustração colorida. Arte = canvas/linhas do próprio produto.
