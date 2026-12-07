# Compatibility

- **Claude Code:** requires a version with plugin support for skills and the `dependencies` field.
- **Dependencies:**
  - `ui-platform ^1.0.0` — `ui-platform:ui-kit`.
  - `ui-ux-pro-max ^2.15.0` — third-party (MIT), pinned by commit; `product-designer` runs only its
    `search.py --domain chart|ux`.
  - `emil` — third-party (MIT), pinned by commit; upstream has no version, so no range. Used: `emil:break-ui`.
- **Optional, not in this catalog:** `impeccable` (runs hooks on every edit), `dataviz` (built into Claude).
- **Provides:** 2 skills (`product-designer`, `mermaid-diagram`).
- **Namespace:** addressable as `product-design:<name>`.
- **Runs code:** none of its own. `ui-ux-pro-max` ships Python and Node scripts, run only when a skill calls them.
