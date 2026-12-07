# PLUGIN-GUIDELINES — how our plugins are built

The reference every plugin in this catalog follows. Defines structure, manifest fields, and dependency rules.

## Directory structure

```
plugins/<name>/
├── .claude-plugin/
│   └── plugin.json                 # REQUIRED
├── skills/
│   └── <skill>/SKILL.md            # optional
├── agents/*.md                     # optional
├── commands/*.md                   # optional
├── hooks/hooks.json                # optional
├── .mcp.json                       # optional (MCP servers)
├── README.md
├── CHANGELOG.md
└── COMPATIBILITY.md
```

The directory `name` = `name` in `plugin.json` = `name` of the entry in `marketplace.json`. All `kebab-case`.

## `plugin.json` — the manifest

Required fields:

| Field | Type | Note |
| --- | --- | --- |
| `name` | string | kebab-case, public, **effectively immutable** after publication |
| `version` | string | SemVer; controls updates (see `RELEASES.md`) |
| `description` | string | short purpose statement |
| `author` | object | `{ "name": "...", "email": "..." }` (`name` required). Effectively required: per-plugin CI runs `claude plugin validate --strict`, which fails on a missing-author warning |

Recommended:

| Field | Type | Note |
| --- | --- | --- |
| `repository` | **string** | URL string, **NOT** an object `{type,url}` (object → validation error) |
| `displayName` | string | UI label; may contain spaces/casing |
| `keywords` | array | array of strings (not a string!) |
| `homepage`, `license` | string | optional |

Example:

```json
{
  "$schema": "https://json.schemastore.org/claude-code-plugin-manifest.json",
  "name": "engineering-practices",
  "version": "1.0.0",
  "description": "Shared engineering skills for the team.",
  "author": { "name": "DevDigest AI Engineering" },
  "repository": "https://github.com/burnjohn/dev-digest-ai-marketplace"
}
```

## Component rules

- **Paths to scripts/files** in hooks and MCP configs go through `${CLAUDE_PLUGIN_ROOT}` (a plugin is copied into the cache `~/.claude/plugins/cache` on install). For state that must survive updates, use `${CLAUDE_PLUGIN_DATA}`.
- **Do not reference paths outside the plugin directory** (`../`) — those files are not copied. For shared files, use a symlink inside the directory.
- `strict` defaults to `true` — `plugin.json` is the source of truth for components.

## Cross-plugin dependencies

- Extract shared skills/agents into a single canonical source (e.g. `engineering-practices`) rather than duplicating them.
- Reference dependency components **namespaced**: `engineering-practices:react-best-practices`, `research-tools:researcher`. Replace bare names with namespaced ones during extraction.
- Pin dependency versions with constraints (e.g. `^1.0.0`) so the installer can show the full dependency graph before confirmation.

## Third-party plugins

- A public plugin we use as is goes into `marketplace.json` as an object `source` pinned to a full commit `sha`,
  marked `"tags": ["third-party"]`, with `license` and `homepage`, and listed in [`THIRD-PARTY.md`](./THIRD-PARTY.md).
- A public skill we change is copied into our plugin with a `THIRD_PARTY.md` (source, commit, license, changes).
- `npm run check:upstream` shows which pins are behind; a bump is a reviewed PR.

## Before a PR

```bash
claude plugin validate ./plugins/<name>   # manifest + frontmatter shape
claude --plugin-dir ./plugins/<name>       # plugin actually loads, no missing-skill warnings
```

Schema validation checks **shape**; evals check **behavior**. Keep both.
