---
name: ui-review
description: "Review a changed screen before the PR: diff the changed .vue files against the UI kit rules (ui-platform:ui-kit), open the screen in a real browser through the Playwright MCP, take a screenshot, and report Must / Should / Consider findings with file and line. Use after a UI change, when the user says 'review the screen', 'check the UI against the kit', or /ui-review [route]."
---

# UI review: the kit rules plus a real browser

Two checks on one change: does the code follow the UI kit, and does the screen open and look right.

## 1. Load the rules

Read the skill `ui-platform:ui-kit`. Its component table, tokens and 9 rules are the only rules this review uses;
the project's AGENTS.md wins where it differs.

## 2. Collect the change

- Changed files: `git diff --name-only $(git merge-base HEAD main)` (or the base the user names). Keep `*.vue`,
  `*.js` under `src/components`, `src/reports`, `src/design`.
- No UI file changed: report `UI review: not needed (<why>)` and stop.
- The route to open: the argument (for example `/ui-review /finance/financialreport/traffic`), else the route of
  the changed screen from the router, else ask.

## 3. Check the code against the kit

For each changed file, look for:

- a native `<select>`, `<table>`, checkbox or own-styled `<button>` where the kit has a component (Must);
- a raw colour (`#…`, `rgb(`) or magic spacing instead of a token (Must);
- a formula, permission check or default filter in the frontend (Must);
- a component importing a store, a mock or the HTTP client (Must);
- report parameters kept outside the URL; a control without `tip` / `title`; a state not handled by
  `ReportState`; Options API in new code; a new component without a story (Should);
- naming and copy that differs from the neighbouring screens (Consider).

Quote the line. Each finding names the kit component or token to use instead.

## 4. Open the screen

Use the Playwright MCP tools from the `playwright-mcp` plugin
(`mcp__plugin_playwright-mcp_playwright__browser_*`):

1. `browser_navigate` to the local URL from AGENTS.md (for example http://localhost:8080) plus the route.
2. `browser_snapshot`: the screen renders with data, labels match the spec, no `ReportState` error.
3. `browser_console_messages`: no errors.
4. `browser_take_screenshot` of the final state; save it next to the report.

If the browser tools are missing, the `playwright-mcp` plugin is not enabled or the session started before it
was installed: say so, report the code findings only, and mark the browser part `inconclusive`. Never `pass`.

## 5. Report

```markdown
## UI review: <route>
Browser: pass | fail | inconclusive — <1 line>. Screenshot: <path>

### Must
- <file>:<line> — <what> → use <kit component / token>
### Should
- …
### Consider
- …
```

At most 15 findings, Must first. No findings: say so in 1 line, with the screenshot.
