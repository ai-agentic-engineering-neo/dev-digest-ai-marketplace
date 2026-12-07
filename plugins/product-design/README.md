# product-design

Decide what a report screen shows, and to whom, before anyone styles or codes it.

| Skill | Purpose |
|---|---|
| `product-designer` | Per-persona questions → the numbers that answer them → how each number is explained and drawn → what must stay hidden; 2–3 concepts scored against the scenarios, with a recommendation. Output: `docs/design/<topic>.md`. |
| `mermaid-diagram` | Small Mermaid flowchart, sequence and ER diagrams for docs, specs and ADRs, with ready templates in `examples.md`. |

```text
/plugin install product-design@dev-digest-ai-marketplace
```

Installing it brings its dependencies:

- `ui-platform` — the UI kit the concepts are built from.
- `ui-ux-pro-max` and `emil` — **third-party**, pinned to a commit in `marketplace.json`
  (see [docs/THIRD-PARTY.md](../../docs/THIRD-PARTY.md)). `product-designer` uses `ui-ux-pro-max:ui-ux-pro-max` as a
  chart and UX checklist and `emil:break-ui` to find the states a concept forgets.

The paths and the vocabulary in both skills are the exchange demo's; a project's `AGENTS.md` wins.
