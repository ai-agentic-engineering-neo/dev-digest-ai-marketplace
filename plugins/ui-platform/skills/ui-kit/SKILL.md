---
name: ui-kit
description: "The report UI kit of a Vue 2.7 reporting app: which kit component to use for each job, the design tokens, and the rules every screen follows (kit controls only, tokens only, no business rules in the frontend, report state in the URL). Use when building, changing or reviewing a screen, a component or a story; when choosing a control; or when another skill (ui-review, a planner, an implementer) needs the UI rules."
---

# Report UI kit

The UI platform every product screen is built from. Components live in `src/components/<Kit>/`, one folder per
component with its stories; tokens in `src/design/` (`tokens.css` = `tokens.js`). A project's own AGENTS.md wins
where it differs.

## Which component for which job

| Job | Use | Never |
|---|---|---|
| Single choice | `SelectField` (listbox, keyboard, option groups) | native `<select>` |
| Several choices | `MultiSelect` | a row of checkboxes |
| Numeric range | `RangeField` | two free text inputs |
| On / off | `ToggleSwitch` (`label`, `tip`) | a checkbox |
| 2–4 views of one thing | `SegmentedControl` | tabs made of buttons |
| Action | `AppButton` (`variant`: `secondary` default, `primary` once per screen; `icon`) | `<button>` with own styles |
| Explain a control | `InfoTip` or the control's `tip` prop | a `title` on a filter |
| Headline number | `KpiTile` (`label`, `value`, `format`, `delta`) or `HeroFigure` | a styled `<div>` |
| Change vs a period | `DeltaBadge` | a coloured `+3%` string |
| Table of rows | `DataTable` (`fields`, `items`, `totals`, sorting); companies: `CompanyTable` | `<table>` markup |
| Time series | `TrendChart`, `Sparkline`; two sides: `MirroredBarChart` | any chart library |
| Share of a whole | `ShareChart`, `ShareDonut` | a pie from a library |
| Loading, empty, error, no access | `ReportState` (`status`, `context`) | a spinner or blank space |
| Filters row | `FilterBar` (`variant`: `exchange` or `cabinet`) | filters laid out by hand |

A component that is not in the kit is a kit change: add it under `src/components/<Name>/` with a story, not inside
a screen.

## Tokens

Colours, spacing, radii and type come only from `src/design/` variables. No raw hex, `rgb()` or px colour in a
component; a missing token is a kit change.

- Colour: `--color-ground`, `--color-surface`, `--color-ink`, `--color-secondary`, `--color-line*`;
  the two sides of a deal `--color-bought` / `--color-sold` (+ `-tint`, `-pill`); loss `--color-loss`,
  gain `--color-gain`; series `--color-series-1` … `-10`.
- Spacing: `--space-1` (2px) … `--space-14` (64px). Radii: `--radius-control` (6px) for controls,
  `--radius-card` (10px) for cards, `--radius-pill`.
- Type: `--font-family` (Archivo), numbers with `--font-numeric` (tabular), wide headings `--font-width-wide`.

## Rules for every screen

1. **Kit controls only** (table above). A native control in a screen is a defect.
2. **Tokens only.** No raw colour, no magic spacing.
3. **No business rules in the frontend.** Formulas, permissions and default filters come from the API; the screen
   shows what the API returns. Capabilities only hide UI; the server enforces access.
4. **Report parameters live in the URL.** A report opens with data: on the URL's parameters, else on its defaults.
5. **Every control says what it does:** a filter, toggle or switch has a `tip`; an action button a `title`. Copy is
   in the user's words.
6. **Every state is designed:** loading, empty, error and no access go through `ReportState`.
7. **New code is `<script setup>`**, Composition API; no filters, event bus or `$listeners`.
8. **Components get data as props.** Only screens use a store; components never import stores, mocks or the
   HTTP client.
9. **A story per component and per state**, named with the acceptance criterion it shows (` · AC-n`).

## Review checklist

When a skill reviews a changed screen against this kit, report each finding as `Must` (breaks rules 1–3 or 8),
`Should` (rules 4–7, 9) or `Consider` (consistency, copy), with file, line and the kit component or token to use.
