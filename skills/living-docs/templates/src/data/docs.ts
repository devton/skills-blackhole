/**
 * The docs at /docs (living-docs pattern). One topic per page, a few steps each: short text on one side and, on the
 * other, a stage with the product's real screen on demo data, which the step drives. Stages live in
 * src/components/DocsStage.tsx; `stage` names one, `arg` tells it what to show.
 *
 * Every text carries both languages here ({ en, pt }) instead of going through the app's dictionary: these are long
 * explanations that are written, and rewritten, together. Keep the docs in step with the product in the same pull
 * request (the host project's `docs` workflow). tests/docs.test.ts guards this file.
 *
 * Replace <Product>, the topics and the demo values below with the project's own. Demo values stay fictional.
 */

/** the languages, primary first: the primary one is served at /docs, the others at /<lang>/docs */
export const LANGS = ["en", "pt"] as const;
export type Lang = (typeof LANGS)[number];
export type Tx = Record<Lang, string>;

export type DocStep = {
  key: string;
  /** a short line above the title: what this step shows, often "A · B" */
  concept: Tx;
  /** one sentence */
  title: Tx;
  /** one paragraph */
  text: Tx;
  /** which stage draws this step, and what it opens */
  stage: string;
  arg?: string;
  /** still being built: the open pull request that brings it. The step shows "soon" until that PR merges; then drop
   *  `soon` and rewrite the steps it changes. */
  soon?: number;
};
export type DocTopic = { slug: string; title: Tx; lead: Tx; steps: DocStep[] };

const s = (key: string, stage: string, arg: string | undefined, concept: Tx, title: Tx, text: Tx, soon?: number): DocStep => ({
  key,
  stage,
  arg,
  concept,
  title,
  text,
  ...(soon ? { soon } : {}),
});

export const DOCS: DocTopic[] = [
  {
    slug: "how-it-works",
    title: { en: "How <Product> works", pt: "Como o <Product> funciona" },
    lead: { en: "The few ideas everything else is built on, each with the real screen beside it.", pt: "As poucas ideias em que todo o resto se apoia, cada uma com a tela de verdade ao lado." },
    steps: [
      s("whole", "demo", undefined, { en: "One workspace · everything in it", pt: "Um espaço · tudo nele" }, { en: "Your whole work, in one place.", pt: "O seu trabalho inteiro, num lugar só." }, {
        en: "Every team gets a workspace. Everything it runs lives there: who does what, when it runs, what it delivered and what waits for you. Here, the demo workspace: click around, it is the real product on example data.",
        pt: "Cada time ganha um espaço. Tudo o que ele roda mora ali: quem faz o quê, quando roda, o que entregou e o que espera por você. Aqui, o espaço da demo: clique à vontade, é o produto de verdade com dados de exemplo.",
      }),
      s("items", "list", "all", { en: "Items · the unit of work", pt: "Itens · a unidade de trabalho" }, { en: "Work is a list of items.", pt: "O trabalho é uma lista de itens." }, {
        en: "Each item has a name, an owner and a state: running, waiting for you or paused. Whatever waits for you is marked in every view.",
        pt: "Cada item tem um nome, um dono e um estado: rodando, esperando você ou pausado. O que espera por você aparece marcado em qualquer visão.",
      }),
      s("waiting", "list", "wait", { en: "Waiting for you", pt: "Esperando você" }, { en: "What needs you comes first.", pt: "O que precisa de você vem primeiro." }, {
        en: "The Waiting filter shows only the items that need a decision from you. Open one, decide, and it goes back to work.",
        pt: "O filtro Esperando mostra só os itens que precisam de uma decisão sua. Abra um, decida, e ele volta a trabalhar.",
      }),
      s("files", "files", "config/example.json", { en: "config/<id>.json", pt: "config/<id>.json" }, { en: "Everything is a file you can read.", pt: "Tudo é um arquivo que você pode ler." }, {
        en: "Each item keeps its settings in a small file. You can read it here, and change it from the screen or from your own tools.",
        pt: "Cada item guarda a sua configuração num arquivo pequeno. Você lê aqui, e muda pela tela ou pelas suas próprias ferramentas.",
      }),
    ],
  },
  {
    slug: "get-started",
    title: { en: "Get started", pt: "Comece por aqui" },
    lead: { en: "From the Sign in button to your first item.", pt: "Do botão Entrar ao seu primeiro item." },
    steps: [
      s("sign-in", "show", undefined, { en: "Sign in", pt: "Entrar" }, { en: "It all starts at Sign in.", pt: "Tudo começa pelo Entrar." }, {
        en: "The Sign in button, at the top of the home page, opens the login. Once in, you land on your workspace.",
        pt: "O botão Entrar, no alto da home, abre o login. Feito o login, você cai no seu espaço.",
      }),
      s("first", "list", "new", { en: "New item", pt: "Item novo" }, { en: "Create your first item.", pt: "Crie o seu primeiro item." }, {
        en: "New item asks for a name and an owner. It starts paused, so nothing runs before you say so.",
        pt: "Item novo pede um nome e um dono. Ele começa pausado, então nada roda antes de você mandar.",
      }, 12),
    ],
  },
];

/** old addresses still open the topic they became: a renamed or split topic keeps its slug here */
export const DOC_ALIASES: Record<string, string> = { start: "get-started" };
export const docOf = (slug: string | undefined) => DOCS.find((d) => d.slug === (slug && DOC_ALIASES[slug] ? DOC_ALIASES[slug] : slug));

/** What's new, on the docs' home: newest first, short, in the customer's words; each line opens the step that tells it */
export type News = { date: string; pr: number; topic: string; step: string; text: Tx; soon?: boolean };
export const NEWS: News[] = [
  { date: "2026-01-12", pr: 12, topic: "get-started", step: "first", text: { en: "Create an item in one click, paused until you start it", pt: "Crie um item num clique, pausado até você mandar rodar" }, soon: true },
  { date: "2026-01-05", pr: 9, topic: "how-it-works", step: "waiting", text: { en: "A Waiting filter shows only what needs you", pt: "Um filtro Esperando mostra só o que precisa de você" } },
];

/** files a `files` step opens (fictional demo content) */
export const DOC_FILES: Record<string, string> = {
  "config/example.json": JSON.stringify({ version: 1, id: "example", name: "Weekly report", owner: "Ana", state: "paused", schedule: "0 9 * * 1" }, null, 2) + "\n",
};

/** the words of the reader itself (not of the topics) */
export const UI = {
  docs: { en: "docs", pt: "docs" },
  headline: { en: "How <Product> works.", pt: "Como o <Product> funciona." },
  intro: { en: "Each page tells one part in a few steps, with the real screen beside it. Scroll, or use the arrows.", pt: "Cada página conta uma parte em poucos passos, com a tela de verdade ao lado. Role, ou use as setas." },
  steps: { en: "steps", pt: "passos" },
  news: { en: "What's new", pt: "Novidades" },
  soon: { en: "soon", pt: "em breve" },
  next: { en: "Next", pt: "Próximo" },
  start: { en: "Start", pt: "Início" },
  topics: { en: "Topics", pt: "Tópicos" },
  prev: { en: "Previous step", pt: "Passo anterior" },
  nextStep: { en: "Next step", pt: "Próximo passo" },
  step: { en: "Step", pt: "Passo" },
  demo: { en: "See the demo", pt: "Ver a demo" },
} satisfies Record<string, Tx>;
