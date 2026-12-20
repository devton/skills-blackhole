# Agent role system: living-docs

How an agent runs this skill end to end.

1. **Classify** with [reference/routing-matrix.md](../../reference/routing-matrix.md); load one workflow contract.
2. **Builder** (`setup`, `stage`) or **Writer** (`topic`, `update`) does the work on a branch.
3. **Reviewer** runs [review](../../workflows/review/SKILL.md): guard test, addresses, prints, rules 1 to 12.
4. **Owner** sees the prints and approves; publishing follows the project's deploy rules.

In a project that adopted the pattern, `update` is not a separate request: it runs inside every user-facing pull
request, because the project's own skill carries the rule ([templates/workflow-docs.md](../../templates/workflow-docs.md)).

Prints of the templates as shipped (example content):

| Computer, topic | Computer, dark, second language | Phone |
|---|---|---|
| ![](../img/desktop-topic-en.png) | ![](../img/desktop-topic-pt-dark.png) | ![](../img/phone-topic-pt.png) |
