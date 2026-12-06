# Compatibility

- **Claude Code:** requires a version with plugin support for agents + skills and the `dependencies` field.
- **Dependencies (all `^1.0.0`):**
  - `laravel-vue-skills`
  - `review-gate`
  - `sdd-ledger`
- **Provides:** 2 agents (`implementer`, `reviewer`); 3 skills (`run-plan`, `write-plan`, `write-spec`).
- **Namespace:** addressable as `sdd-workflow-2:<name>`.
- **Cross-plugin references** are namespaced (`laravel-vue-skills:<skill>`, `review-gate:<skill>`, `sdd-ledger:<skill>`).
