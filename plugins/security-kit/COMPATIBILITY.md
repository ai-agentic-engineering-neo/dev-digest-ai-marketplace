# Compatibility

- **Claude Code:** requires a version with plugin support for skills.
- **Dependencies:** none.
- **Provides:** 4 skills (`agent-setup-audit`, `plugin-vetting`, `session-secrets-scan`, `skill-inspector`).
- **Namespace:** addressable as `security-kit:<name>`.
- **External tool:** `skill-inspector` runs NVIDIA SkillSpector, installed separately at a pinned commit (see `THIRD_PARTY.md`).
