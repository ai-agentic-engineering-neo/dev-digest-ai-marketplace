# playwright-mcp

Gives the agent a browser through the [Playwright MCP server](https://github.com/microsoft/playwright-mcp).
The plugin holds no skills: only `.mcp.json`. Plugins that open a running app (for example `ui-review`) list it in
their `dependencies`, so installing them brings the browser along.

```text
/plugin install playwright-mcp@dev-digest-ai-marketplace
/mcp        # the server is listed as coming from this plugin
```

Tools appear as `mcp__plugin_playwright-mcp_playwright__browser_*` (`browser_navigate`, `browser_snapshot`,
`browser_click`, `browser_take_screenshot`, …). Your permission rules apply to them like to any other tool.

## What runs on your machine

**This plugin runs code outside the sandbox.** When the plugin is enabled, Claude Code starts
`npx -y @playwright/mcp@0.0.86` with your user's rights. It downloads the package from npm on first start and
drives a headless browser.

- The version is pinned (`@0.0.86`), never `@latest`: an update is a reviewed change to this file and a new plugin
  version.
- `--isolated` keeps the browser profile in memory: no cookies or logins from your own browser.
- No environment variables, tokens or secrets are read or passed.
- Needs Node.js with `npx`. Chrome or Chromium: run `npx playwright install chrome` once if the server cannot start
  a browser.

To turn it off without uninstalling: `/mcp` → disable the server, or disable the plugin.
