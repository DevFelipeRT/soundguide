# Data: Guides

## Entities

| Term | Definition |
|------|-----------|
| Guide | An educational article about choosing and understanding headphones — title, subtitle, slug, summary, description, and an ordered array of content blocks. |
| Content Block | One unit of a guide's body: a section heading, paragraph, list, or highlight/tip. Inline within a Guide's `content`, not a separate data file. |
| FAQ Item | A frequently asked question with its answer, shown in expandable form on the Guides page. |

## Data Files

| File | Entity | Records | Coverage rationale |
|------|--------|---------|--------------------|
| `src/features/guides/data/guides.json` | Guide | 6 | Titles spread distinct search keywords (over-ear/in-ear, wireless, noise cancellation, budget, comfort, drivers/impedance) so `searchGuides` produces visibly different result sets; every guide's `content` uses all four block types, so the all-four-types coverage requirement is exercised repeatedly, not just once. |
| `src/features/guides/data/faqItems.json` | FAQ Item | 5 | Covers the buying questions most likely to recur (ANC necessity, wired vs. wireless, warranty/fit, exercise use, battery lifespan) with a mix of short and longer answers, so the accordion's expand/collapse is visibly meaningful rather than trivial. |

## Field Notes

| Field | Constraint | Why |
|-------|-----------|-----|
| `slug` | Unique, kebab-case (`^[a-z0-9]+(-[a-z0-9]+)*$`) | Doubles as the `/guides/:slug` route param and the `getGuideBySlug` lookup key — it must be URL-safe with no encoding step. |
| `title` | The only field `searchGuides` matches against | PRODUCT.md §4.2: "the guide title is the search target of the catalog." `subtitle`/`summary`/`description` are not search targets. |
| `content[].type: "highlight"` | `title` is always non-empty | `ArticleRenderer`'s highlight branch maps it directly onto `HighlightBlock`'s required `title` prop; an omitted title would pass `undefined` into a mandatory prop. |
| `content[].type: "list"` | `items` is a flat array of plain strings | `ListBlock` renders one `<li>` per string; no nested structure is expected or rendered. |
