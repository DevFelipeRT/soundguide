# Integration: Headphones

## Pages & Routes

| Route | Page | Composes | SEO title / description |
|-------|------|----------|--------------------------|
| `/headphones` | `Headphones` | `Section` (layout only, no `heading` prop), `HeadphoneCatalog` | "Headphones catalog — SoundGuide" / "Browse the SoundGuide headphone catalog: filter by type and sort by price or rating to find your next pair." |

`src/app/router.jsx` required no change — the `/headphones` route already existed from app-shell.

## jQuery Usage Points

(none) — this feature introduces zero jQuery usage points. Catalog filtering/sorting is plain React re-rendering and the detail modal is owned by the `@base-ui/react` dialog primitive, both places ARCHITECTURE.md §5 explicitly forbids jQuery from touching.

## Fallbacks

No dynamic route or slug lookup exists in this feature (the detail view is modal-based on the existing `/headphones` route, per requirements — no `/headphones/:id` route was created), so there is no not-found state to define here. The empty-state message ("No headphones match this filter.") stands in for the grid when a filter yields zero records, rendered inside an `aria-live="polite"` region so screen reader users are notified without a focus change.
