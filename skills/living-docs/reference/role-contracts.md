# Role contracts

| Role | Does | Does not | Hands to |
|---|---|---|---|
| Builder | `setup` and `stage`: puts the reader and stages in a project, wires demo data | invent a stage that is not the product's own screen | Reviewer |
| Writer | `topic` and `update`: words of topics, steps, What's new, in every language | describe an open PR as live; put technical words in What's new | Reviewer |
| Reviewer | `review`: guard test, the rules in SKILL.md, prints of desktop and phone in every language | publish | Owner |
| Owner | approves prints, the order of topics and publishing | | |

Handoff: Builder and Writer hand the branch, the pages changed and the test result; the Reviewer returns the failing
rules (file and line) or the approved prints. Publishing follows the project's own deploy rules and the owner's ok.
