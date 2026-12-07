# THIRD-PARTY — public plugins in this catalog

Some plugins in `marketplace.json` are not ours: they come from public repositories. We do not copy them; the
catalog entry points at the upstream repository **pinned to one commit**. A pin is the exact bytes someone on the
team read, so an upstream change never reaches a teammate until we bump the pin in a PR.

## Rules

- A third-party entry has an object `source` (`github`, or `git-subdir` when the plugin is in a subfolder) with a
  full 40-character `sha`. Never a branch, a tag alone or `@latest`.
- It is marked `"tags": ["third-party"]` and carries `license` and `homepage`.
- It is listed in the table below with what it runs.
- Our plugins reference it namespaced (`emil:break-ui`) and list it in `dependencies`: with a range when upstream
  has a `version`, without one when it does not.
- No hooks or MCP servers from a third party without a separate decision: they run on every session. That is why
  `impeccable` is not in the catalog.
- A plugin we change goes the other way: copy it into `plugins/<name>/` with a `THIRD_PARTY.md` (source, commit,
  license text, what changed), like `security-kit/skill-inspector`.

## Pinned plugins

| Plugin | Upstream | Commit | Upstream version | License | Runs | Used by |
|---|---|---|---|---|---|---|
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | `ad81b313fe9708039bde40a286605540bab736e9` | 2.15.0 | MIT | Python and Node scripts inside its skills, only when a skill calls them; no hooks, no MCP | `product-design` |
| `emil` | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | none | MIT | `fix-layout-shift/scripts/shifts.cjs` when that skill calls it; no hooks, no MCP | `product-design` |

Pinned on 2026-12-07.

## Structure

```mermaid
graph TD
  classDef own fill:#1e293b,stroke:#7dd3fc,color:#fff
  classDef ext fill:#422006,stroke:#f59e0b,color:#fff,stroke-dasharray:5 3

  UIR["ui-review 1.0.0"]:::own
  PD["product-design 1.0.0<br/>product-designer · mermaid-diagram"]:::own
  UIP["ui-platform 1.0.0"]:::own
  PW["playwright-mcp 1.0.0<br/>@playwright/mcp@0.0.86"]:::own
  UUX["ui-ux-pro-max · third-party<br/>sha ad81b31"]:::ext
  EM["emil · third-party<br/>sha f2a50de"]:::ext

  UIR -->|"^1.0.0"| UIP
  UIR -->|"^1.0.0"| PW
  PD -->|"^1.0.0"| UIP
  PD -->|"^2.15.0"| UUX
  PD --> EM
```

## Updating a pin

```mermaid
flowchart LR
  A["npm run check:upstream"] --> B{"upstream moved?"}
  B -- no --> Z["done"]
  B -- yes --> C["read the compare link:<br/>new hooks, MCP, scripts?"]
  C --> D["bump sha in marketplace.json<br/>+ the table above"]
  D --> E["consumer CHANGELOG if behaviour changed<br/>npm run validate · PR"]
```

1. `npm run check:upstream` lists every pin that is behind, with a GitHub compare link.
2. Read the diff like any PR (`docs/SECURITY.md`): our linter does not scan third-party files. New hooks, MCP
   servers or network calls are a team decision, not a bump.
3. Change `sha` in `marketplace.json` and the commit and version in the table above. If a skill we reference was
   renamed or removed, fix the consumer plugin and release it (`scripts/release.mjs`).
4. Teammates get it with `/plugin marketplace update` and `/plugin update <plugin>@dev-digest-ai-marketplace`.
