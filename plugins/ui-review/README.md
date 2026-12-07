# ui-review

One skill, `ui-review:ui-review`: reviews the Vue screens changed on the current branch against the UI kit.

1. Reads the kit rules from `ui-platform:ui-kit`.
2. Takes the diff of changed `.vue` files from `main`.
3. Opens each changed screen in the running app through the Playwright MCP and takes a screenshot.
4. Writes a report: **Must** (breaks kit rules 1–3, 8), **Should** (rules 4–7, 9), **Consider**, each with file,
   line and the kit component or token to use.

```text
/plugin install ui-review@dev-digest-ai-marketplace
/ui-review
```

Installing it brings its dependencies: `ui-platform` (the rules) and `playwright-mcp` (the browser).

The skill is read-only: it never edits code. The app must already be running; the URL comes from the project's
`AGENTS.md`. Without the browser it still reviews the code and marks the report `code only`.
