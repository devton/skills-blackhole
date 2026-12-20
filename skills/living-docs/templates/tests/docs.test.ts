// The docs at /docs (src/data/docs.ts) stay whole as they change: every topic and step speaks every language and names
// a stage DocsStage.tsx draws, every file a step opens exists, old addresses still open a topic, What's new points at
// real steps and stays customer facing, and a What's new line about an open pull request points at a step marked
// `soon` with it. Run: node --experimental-strip-types --test tests/docs.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DOCS, DOC_ALIASES, DOC_FILES, LANGS, NEWS, UI, docOf, type Tx } from "../src/data/docs.ts";

const stageSrc = readFileSync(new URL("../src/components/DocsStage.tsx", import.meta.url), "utf8");
const STAGES = new Set([...stageSrc.matchAll(/case "([a-z0-9-]+)":/g)].map((m) => m[1]));
const ok = (x: Tx) => LANGS.every((l) => typeof x[l] === "string" && x[l].trim().length > 0);

test("every topic and step has every language and a known stage", () => {
  const slugs = new Set<string>();
  for (const d of DOCS) {
    assert.match(d.slug, /^[a-z0-9-]+$/, `${d.slug}: slug is lowercase, digits and -`);
    assert.ok(!slugs.has(d.slug), `topic ${d.slug} twice`);
    slugs.add(d.slug);
    assert.ok(ok(d.title) && ok(d.lead), `${d.slug}: title or lead misses a language`);
    assert.ok(d.steps.length > 0 && d.steps.length <= 12, `${d.slug}: a topic has 1 to 12 steps (3 to 9 reads best)`);
    const keys = new Set<string>();
    for (const s of d.steps) {
      assert.ok(!keys.has(s.key), `${d.slug}/${s.key} twice`);
      keys.add(s.key);
      assert.ok(ok(s.title) && ok(s.concept) && ok(s.text), `${d.slug}/${s.key}: a text misses a language`);
      assert.ok(STAGES.has(s.stage), `${d.slug}/${s.key}: stage "${s.stage}" is not drawn by DocsStage.tsx`);
      if (s.soon !== undefined) assert.ok(Number.isInteger(s.soon) && s.soon > 0, `${d.slug}/${s.key}: soon is a PR number`);
    }
  }
});

test("the reader's own words have every language", () => {
  for (const [k, x] of Object.entries(UI)) assert.ok(ok(x), `UI.${k} misses a language`);
});

test("every file a step opens is in the docs' files", () => {
  for (const d of DOCS)
    for (const s of d.steps.filter((x) => x.stage === "files" && x.arg))
      assert.ok(s.arg! in DOC_FILES, `${d.slug}/${s.key}: ${s.arg} is not in DOC_FILES`);
});

test("old addresses open a topic and never shadow one", () => {
  for (const [old, now] of Object.entries(DOC_ALIASES)) {
    assert.ok(!DOCS.some((d) => d.slug === old), `alias ${old} is also a topic`);
    assert.ok(docOf(old)?.slug === now, `alias ${old} -> ${now} opens no topic`);
  }
});

test("What's new points at real steps and stays customer facing", () => {
  const step = (t: string, k: string) => DOCS.find((d) => d.slug === t)?.steps.find((s) => s.key === k);
  for (const n of NEWS) {
    assert.match(n.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(ok(n.text), `news ${n.pr}: a language is missing`);
    const s = step(n.topic, n.step);
    assert.ok(s, `news ${n.pr}: ${n.topic}/${n.step} does not exist`);
    if (n.soon) assert.equal(s!.soon, n.pr, `news ${n.pr} is soon but ${n.topic}/${n.step} is not marked soon: ${n.pr}`);
    if (s!.soon === n.pr) assert.ok(n.soon, `news ${n.pr} points at a step still soon: mark the news soon too`);
  }
  const dates = NEWS.map((n) => n.date);
  assert.deepEqual(dates, [...dates].sort().reverse(), "What's new is newest first");
  for (const n of NEWS)
    for (const x of LANGS.map((l) => n.text[l])) {
      assert.ok(x.length <= 90, `news ${n.pr} is too long: ${x}`);
      assert.doesNotMatch(x, /\bPR\b|#\d|\/|\.json|\.md|`/, `news ${n.pr} reads technical: ${x}`);
    }
});
