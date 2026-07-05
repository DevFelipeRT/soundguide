# Data: Home

## Entities

| Term | Definition |
|------|-----------|
| Institutional Info | SoundGuide's own identity and purpose (PRODUCT.md §4.3) — a single record, not a catalog. |
| Home Highlight | Featured content promoted on the home page: headphone-type category callouts and the calls to action toward the guides (PRODUCT.md §4.3, §7.1). |

## Data Files

| File | Entity | Records | Coverage rationale |
|------|--------|---------|--------------------|
| `src/app/home/data/institutionalInfo.json` | Institutional Info | 1 | A single object, not an array — one site, one identity; matches the design.md contract exactly. |
| `src/app/home/data/homeHighlights.json` | Home Highlight | 5 | 4 `kind: "category"` records, one per Headphone Type in `features/headphones/data/types.json` (over-ear, in-ear, wireless, gaming), so `CategoryHighlights` never shows a partial type spread; 1 `kind: "cta"` record for the guides call-to-action, the floor design.md requires. |

## Field Notes

| Field | Constraint | Why |
|-------|-----------|-----|
| `kind` | `"category" \| "cta"` | Routes each record to the section that renders it (`CategoryHighlights` vs. the guides CTA block in `FeaturedGuides`) — no other value is read anywhere. |
| `icon` | Plain lookup-key string (e.g. `"headphones"`, `"book-open"`) | JSON cannot hold a component reference; resolved to a `lucide-react` icon at the UI boundary, with an unrecognized key falling back to a default icon rather than omitting one. |
| `actionTo` (Home Highlight) / `primaryAction.to`, `secondaryAction.to` (Institutional Info) | Must match an existing ARCHITECTURE.md §6 route (`/headphones`, `/guides`) | Every Home CTA composes a real, working `Link` — never a dead or literal route string. |
