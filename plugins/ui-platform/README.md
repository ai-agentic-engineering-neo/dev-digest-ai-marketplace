# ui-platform

The UI platform of a Vue 2.7 reporting app, packaged as one skill: `ui-platform:ui-kit`.

It holds the report kit (which component for which job), the design tokens and the rules every screen follows.
Other plugins depend on it instead of copying the rules: `ui-review` reads it to review a changed screen.

```text
/plugin install ui-platform@dev-digest-ai-marketplace
```

Nothing here runs code: the plugin only adds instructions to the agent's context. The kit and its tokens describe
the course's training app; for your product, fork the plugin and replace the table and tokens with your own kit.
