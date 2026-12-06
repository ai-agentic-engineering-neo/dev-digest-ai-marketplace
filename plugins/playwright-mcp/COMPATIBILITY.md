# Compatibility

- **Claude Code:** requires a version with plugin support for MCP servers.
- **Dependencies:** none.
- **Provides:** 1 MCP server (`playwright`), tools `mcp__plugin_playwright-mcp_playwright__browser_*`.
- **Runs code:** yes, outside the sandbox: `npx -y @playwright/mcp@0.0.86` starts when the plugin is enabled.
- **External tool:** Node.js with `npx`; a Chrome or Chromium the server can start.
