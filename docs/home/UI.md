# UI: Home

## Components

| Component | Renders | Key props | Placement rationale |
|-----------|---------|-----------|---------------------|
| `Hero` | The page's single `<h1>` (site tagline), intro paragraph, two CTA `Button`s | `info` (InstitutionalInfo) | Holds the page's only `<h1>`, wrapped in its own `<section>` landmark so the "one `<h1>` inside a semantic landmark" acceptance criterion holds regardless of how the page composes the rest of its sections. |
| `CategoryHighlights` | `Section heading="Explore by type"` wrapping one `HighlightBlock` per category highlight | `highlights` (HomeHighlight[]) | Resolves each record's `icon` string key via a local, unexported lookup map (mirrors `Section.jsx`'s own local variant-map convention) — kept private rather than a shared cross-file export so no non-component value crosses a component file boundary. |
| `FeaturedHeadphones` | `Section heading="Featured headphones" columns={3}` wrapping `features/headphones/`'s `HeadphoneCard`, unmodified, plus a "See the full catalog" link | `headphones` (Headphone[]) | Lives in `app/home/` (not `features/headphones/`) because deciding *which* headphones to preview and how to frame them on the landing page is Home's own concern; the card itself stays owned and unmodified by `features/headphones/`. |
| `FeaturedGuides` | `Section heading="Guides to help you choose" columns={3}` wrapping `features/guides/`'s `GuideCard`, unmodified, plus the guides CTA `HighlightBlock`(s) | `guides` (Guide[]), `ctaHighlights` (HomeHighlight[]) | Same reasoning as `FeaturedHeadphones`; keeps its own local icon lookup (scoped to the one CTA icon key it uses) rather than importing `CategoryHighlights.jsx`'s map, avoiding a cross-component-file import of a non-component export. |

## shadcn/ui Primitives Used

`Button` (via design-foundation's `render` prop pattern, e.g.
`<Button render={<Link to={...}>{...}</Link>} />`, matching the codebase's existing convention in
`NotFound.jsx` and `HeadphoneDetail.jsx` rather than an `asChild`-style API). No new
`components/ui/` primitive introduced.

## State Decisions

Home holds no interaction state of its own. `Home.jsx` reads all five `home/api.js` functions
once per render and passes the results straight down; every highlighted element's visual
response lives entirely in CSS (`:hover`/`:focus-within` via a shared, per-file-local
`HIGHLIGHT_HOVER_CLASSES` Tailwind string), so no `useState`/`useEffect` is needed to satisfy
PRODUCT.md §7.1's interactive-effect requirement.
