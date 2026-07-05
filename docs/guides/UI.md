# UI: Guides

## Components

| Component | Renders | Key props | Placement rationale |
|-----------|---------|-----------|---------------------|
| `GuideCard` | A `Card` wrapped in a router `Link` to `/guides/:slug` | `guide` | Wraps `Card` rather than passing `href` to it directly, so the anchor is React Router's `Link` (client-side navigation) instead of `Card`'s own plain `<a>`; `Card`'s public `className` prop supplies the cursor/hover/focus treatment so the card still reads as clickable without a second focusable element nested inside the `Link`. |
| `GuideCatalog` | Compound component: the provider owns the search-query state; `.SearchBar` and `.Grid` render the search input and the responsive card grid or its empty state | `children` (root); subcomponents take no props | Mirrors `HeadphoneCatalog`'s shape (state lives in the feature component, not the page) via an internal Context. `Guides.jsx` composes `<GuideCatalog><GuideCatalog.SearchBar /><GuideCatalog.Grid /></GuideCatalog>`. |
| `GuideSearchBar` | A labeled `input` | `value`, `onChange` | Used internally by `GuideCatalog.SearchBar`; still exported standalone for direct use. |
| `ArticleRenderer` | One sub-component per content-block `type` (`SectionHeading`, `Paragraph`, `ListBlock`, `HighlightBlock`) | `content` | Sub-components are co-located in this one file (design.md) since the four block types are a small, closed set defined together in the data contract. |
| `FaqAccordion` | Design-foundation's `accordion`, one item per FAQ Item | `items` | — |

## shadcn/ui Primitives Used

- `input` (`GuideSearchBar`) — no customization beyond the project defaults.
- `accordion` (`FaqAccordion`) — used in `type="single" collapsible` mode: one answer open at a
  time, and the open item can be collapsed back to none.

## State Decisions

- Search-query state lives in `GuideCatalog`'s provider, exposed to `.SearchBar` and `.Grid`
  through an internal `GuideCatalogContext` — not `Guides.jsx` and not threaded as props between
  the two subcomponents. This moved out of the page (previous shape) to match `HeadphoneCatalog`'s
  catalog-owns-its-state pattern and to keep `Guides.jsx` free of the `searchGuides` call, which is
  feature logic, not page composition. Each subcomponent calls a `useGuideCatalogContext` guard
  that throws if rendered outside `<GuideCatalog>`.
- `ArticleRenderer` and `FaqAccordion` are fully controlled by props; neither holds state of its
  own beyond what the underlying `accordion` primitive manages internally.
