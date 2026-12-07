# Compatibility

- **Claude Code:** requires a version with plugin support for skills and the `dependencies` field.
- **Dependencies (all `^1.0.0`):**
  - `ui-platform` — `ui-platform:ui-kit`, the rules and severities the review applies.
  - `playwright-mcp` — the browser (`mcp__plugin_playwright-mcp_playwright__browser_*`) to open and screenshot the screen.
- **Provides:** 1 skill (`ui-review`).
- **Namespace:** addressable as `ui-review:<name>`.
- **Runs code:** no code of its own; `playwright-mcp` starts its server (see that plugin's README).
- **Needs:** git with a `main` branch; the app running at the URL the project's `AGENTS.md` gives.
- **Stack:** Vue 2.7 single-file components (`.vue`).
