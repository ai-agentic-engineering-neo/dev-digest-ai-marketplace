# Compatibility

- **Claude Code:** requires a version with plugin support for agents + skills and the `dependencies` field.
- **Dependencies (all `^1.0.0`):**
  - `laravel-vue-skills`
  - `review-gate`
  - `sdd-ledger`
- **Provides:** 7 agents (`wf1-implementer`, `wf1-planner`, `wf1-pr-self-review`, `wf1-reviewer`, `wf1-spec-creator`, `wf1-test-writer`, `wf1-verifier`); 1 skill (`workflow-1`).
- **Namespace:** addressable as `sdd-workflow-1:<name>`.
- **Cross-plugin references** are namespaced (`laravel-vue-skills:<skill>`, `review-gate:<skill>`, `sdd-ledger:<skill>`).
