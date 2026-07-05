# Logic: Home

## Data Access (simulated API)

| Function | Returns | Notes |
|----------|---------|-------|
| `getInstitutionalInfo()` | `InstitutionalInfo` | The single hero object, returned as-is. |
| `getCategoryHighlights()` | `HomeHighlight[]` | `homeHighlights.json` filtered to `kind === "category"`. |
| `getGuidesCtaHighlights()` | `HomeHighlight[]` | `homeHighlights.json` filtered to `kind === "cta"`; shaped as an array even though today it holds one record, so a future second CTA needs no contract change. |
| `getFeaturedHeadphones(count = 3)` | `Headphone[]` | Calls `features/headphones/api.js`'s `getHeadphones()` and returns `.slice(0, count)` — imports only that feature's `api.js`, never its JSON. |
| `getFeaturedGuides(count = 3)` | `Guide[]` | Calls `features/guides/api.js`'s `getGuides()` and returns `.slice(0, count)` — imports only that feature's `api.js`, never its JSON. |

## Operations

### Kind-filtering (Home Highlight, by `kind`)
**Rule:** a single-field, non-branching filter over `homeHighlights.json`.
**Why:** Home Highlight covers two visually distinct sections (category callouts, guides CTA)
from one JSON array; `kind` is the routing key between them.

### Featured-slice selection (Headphone and Guide, first-N)
**Rule:** first `FEATURED_COUNT` (3) entries of each feature's own existing, unfiltered
`getHeadphones()`/`getGuides()` order — no shuffling, no per-visitor variation.
**Why:** the product requires a small, deterministic preview with no personalization
(requirements.md Out of Scope), and headphones' own catalog logic already treats JSON-authored
order as the curated "featured" order (`DEFAULT_SORT = "featured"`), so Home's rule matches an
ordering the catalog itself already establishes as meaningful.

Both operations are colocated in `api.js` rather than a separate `lib/` module: neither is an
independently complex transformation that would benefit from isolation today. If a future
requirement introduces a randomized/rotating "featured" rule, extract that one function into
`src/app/home/lib/featured.js` without touching `api.js`'s public surface.
