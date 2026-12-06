# ui-review

Reviews a changed screen in 2 ways: the changed `.vue` files against the UI kit rules, and the screen itself in a
real browser. Writes a Must / Should / Consider report with a screenshot.

```text
/plugin install ui-review@dev-digest-ai-marketplace
/ui-review /finance/financialreport/traffic
```

## Dependencies

Installing `ui-review` also installs:

| Plugin | Gives | Runs code |
|---|---|---|
| `ui-platform` | the skill `ui-platform:ui-kit`: components, tokens, rules | no |
| `playwright-mcp` | a browser through the Playwright MCP server | yes, `npx @playwright/mcp@0.0.86` |

Read the `playwright-mcp` README before installing: its MCP server starts with your user's rights.
