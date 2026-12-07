---
name: ui-review
description: "Reviews the Vue screens changed on the current branch against the UI kit: reads ui-platform:ui-kit, takes the diff of changed .vue files from main, opens each changed screen in the running app through the Playwright MCP, takes a screenshot and writes a Must / Should report with file, line and the kit component or token to use. Read-only: never edits code. Use after a UI change and before the PR or the reviewer, or when the user says 'review the UI', 'UI review', 'перевір екран на кіт', /ui-review."
---

# UI review: the changed screens against the kit

Checks what the branch changed in `.vue` files against the UI kit rules, and looks at the result in the running
app. Read-only: report findings, do not fix them.

## 1. Load the rules

Load the skill `ui-platform:ui-kit`. Its component table, tokens and the 9 screen rules are the checklist; its
severities are the report's. A project's `AGENTS.md` (root and the UI module's) wins where it differs: read it too.

## 2. Take the diff

```bash
git fetch origin main --quiet || true
BASE=$(git merge-base HEAD origin/main 2>/dev/null || git merge-base HEAD main)
git diff --name-only "$BASE" -- '*.vue'
git diff "$BASE" -- '*.vue'
```

Uncommitted changes count: the diff is against the working tree. No changed `.vue` files → write
`UI review: nothing to review (no .vue changes from main)` and stop.

Review only the added and changed lines; an old defect in an untouched line is not a finding.

## 3. Check the code

For every hunk, against the kit:

- a native control (`<select>`, `<input type="checkbox">`, `<button>` with own styles, `<table>`) instead of the
  kit component;
- a raw colour (`#hex`, `rgb()`, named colour) or a px spacing value instead of a token;
- a formula, permission or default filter computed in the screen;
- a component that imports a store, a mock or the HTTP client;
- report state (sort, filter, period) kept outside the URL;
- a control without `tip`, an action button without `title`;
- a state (loading, empty, error, no access) not going through `ReportState`;
- non-reactive state (`let x` in `<script setup>`), Options API, filters, event bus, `$listeners` in new code;
- a new or changed component without a story for each state.

## 4. Look at the screen

The browser tools come from the `playwright-mcp` plugin: `mcp__plugin_playwright-mcp_playwright__browser_*`. If
they are missing, say so and give the report as `code only`; do not fall back to curl.

1. Find the route for each changed screen (router config, or the project's `AGENTS.md`). The app URL comes from
   the project's `AGENTS.md`; if none is given, ask.
2. `browser_navigate` to the route. If the app does not answer, the visual part is `inconclusive` with the
   reason: never `pass`.
3. `browser_snapshot`: check that the changed control is there, labelled, and works (use it once, the way a person
   would). Read values and labels from the snapshot, not the picture.
4. `browser_console_messages`: an error is a finding.
5. `browser_take_screenshot` of the changed area, saved as `ui-review/<screen>.png` in the scratchpad (or where
   the user says). Screenshots are evidence, not baselines.

## 5. Report

```markdown
# UI review — <branch> vs main

Files: <n changed .vue>. Screens opened: <routes>. Screenshots: <paths>.
Verdict: <changes needed | ok> (any Must → changes needed)

## Must
- `path/File.vue:12` — native `<select>` for sorting. Use `SelectField` with a `tip`. (rule 1)

## Should
- `path/File.vue:93` — `sortBy` is a plain `let`: not reactive and not in the URL. Use `ref` and the screen's
  URL state. (rules 4, 7)

## Consider
- …
```

Every finding has file, line, what is wrong, the kit component or token to use, and the rule number. No finding
without a line in the diff or something seen on the screen. Empty sections say `none`.
