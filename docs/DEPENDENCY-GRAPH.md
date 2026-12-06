# Dependency graph — what we are building

A visual map of the four plugins. Full specification — [`PLUGINS-SPEC.md`](./PLUGINS-SPEC.md).

## 1. Install-time: who depends on whom

`sdd-engineering` (the consumer) depends on three reusable plugins at `^1.0.0`. In addition, `architecture-review` itself depends on `engineering-practices` — its `architecture-reviewer` builds on the same engineering best practices (architecture/security/testing skills), so this is **a DAG, not a star**.

```mermaid
graph TD
  classDef consumer fill:#4c1d95,stroke:#c4b5fd,color:#fff,rx:8,ry:8;
  classDef dep fill:#1e293b,stroke:#7dd3fc,color:#fff,rx:8,ry:8;

  SDD["<b>sdd-engineering</b> · consumer<br/><i>agents:</i> spec-creator · implementation-planner · implementer · plan-verifier<br/><i>skills:</i> run-plan · workflow-retro<br/><i>+ evals, docs</i>"]:::consumer

  EPP["<b>engineering-practices</b> · dependency<br/><i>skills:</i> react · next · fastify · testing · security · architecture<br/>(+ typescript · zod · drizzle · postgres)"]:::dep
  RT["<b>research-tools</b> · dependency<br/><i>agent:</i> researcher (read-only)"]:::dep
  AR["<b>architecture-review</b> · dependency<br/><i>agent:</i> architecture-reviewer (generalized)"]:::dep

  SDD -->|"depends ^1.0.0"| EPP
  SDD -->|"depends ^1.0.0"| RT
  SDD -->|"depends ^1.0.0"| AR
  AR  -->|"depends ^1.0.0"| EPP
```

> `engineering-practices` is the shared foundation: both `sdd-engineering` and `architecture-review` depend on it. It depends on nothing.

## 2. Runtime: how `sdd-engineering` pulls in its dependencies (via namespace)

The consumer's components reference other plugins' skills/agents **only namespaced** (never by bare name).

```mermaid
graph LR
  classDef sdd fill:#4c1d95,stroke:#c4b5fd,color:#fff;
  classDef ext fill:#1e293b,stroke:#7dd3fc,color:#fff;

  subgraph SDD["sdd-engineering"]
    SC["spec-creator"]:::sdd
    IP["implementation-planner"]:::sdd
    RP["skill: run-plan"]:::sdd
    IM["implementer"]:::sdd
    PV["plan-verifier"]:::sdd
    WR["skill: workflow-retro"]:::sdd
  end

  RES["research-tools:researcher"]:::ext
  ARR["architecture-review:architecture-reviewer"]:::ext
  SK["engineering-practices:&lt;skill&gt;<br/>(react / next / fastify / testing / security / architecture)"]:::ext

  SC -->|research| RES
  IP -->|research| RES
  RP -->|gate, in parallel| ARR
  RP --> IM
  RP --> PV
  IM -->|best practices| SK
```

## 3. Build and release order

Dependencies come first (the consumer won't install cleanly without them):

```
1. engineering-practices   (skills only — the foundation, no dependencies)
2. research-tools           (researcher — clean, almost as-is)
3. architecture-review      (generalize architecture-reviewer; depends on engineering-practices)
4. sdd-engineering          (agents + run-plan + workflow-retro; depends on all three)
```

Each is registered as its own entry in `.claude-plugin/marketplace.json`. The `dependencies` field in `plugin.json` is an **array** of `{ "name", "version" }` entries (not an object map):

```jsonc
// plugins/sdd-engineering/.claude-plugin/plugin.json
"dependencies": [
  { "name": "engineering-practices", "version": "^1.0.0" },
  { "name": "research-tools",         "version": "^1.0.0" },
  { "name": "architecture-review",    "version": "^1.0.0" }
]

// plugins/architecture-review/.claude-plugin/plugin.json
"dependencies": [
  { "name": "engineering-practices", "version": "^1.0.0" }
]
```

## Added after lesson 8: Laravel/Vue pipelines and kits

The four plugins above are what lesson 8 builds. The catalog later gained two Spec-Driven pipelines for a Laravel + Vue product and five standalone kits. The pipelines share three dependencies, so a fix in `review-gate` reaches both.

```mermaid
graph TD
  classDef consumer fill:#4c1d95,stroke:#c4b5fd,color:#fff,rx:8,ry:8;
  classDef dep fill:#1e293b,stroke:#7dd3fc,color:#fff,rx:8,ry:8;
  W1["<b>sdd-workflow-1</b> · an agent per stage"]:::consumer
  W2["<b>sdd-workflow-2</b> · main session + implementer + reviewer"]:::consumer
  LV["<b>laravel-vue-skills</b>"]:::dep
  RG["<b>review-gate</b>"]:::dep
  LG["<b>sdd-ledger</b>"]:::dep
  W1 --> LV & RG & LG
  W2 --> LV & RG & LG
```

Kits with no dependencies: `presentation-kit`, `demo-video-kit`, `productivity-kit`, `seo-kit`, `security-kit`.
