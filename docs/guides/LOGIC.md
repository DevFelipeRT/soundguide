# Logic: Guides

## Data Access (simulated API)

| Function | Returns | Notes |
|----------|---------|-------|
| `getGuides()` | `Guide[]` | Identity read of `guides.json`. |
| `getGuideBySlug(slug)` | `Guide \| null` | Exact match on `slug`; `null` drives `GuideArticle.jsx`'s not-found branch — callers must handle both outcomes. |
| `searchGuides(query)` | `Guide[]` | Filters by title only; blank/empty `query` returns every guide (not an empty result). |
| `getFaqItems()` | `FaqItem[]` | Identity read of `faqItems.json`. |

`src/features/guides/api.js` is the only module in the feature that imports the two JSON files
— every page/component reaches guide and FAQ data exclusively through these four functions, so
the JSON source could later be swapped for a real API without touching any caller.

## Operations

### Guide title search
**Rule:** `searchGuides(query)` calls `matchesAllKeywords(guide.title, query)` from
`src/lib/text.js` for every guide — case- and accent-insensitive, and every whitespace-separated
keyword in `query` must match the title for the guide to be included.
**Why:** PRODUCT.md §4.2 and ARCHITECTURE.md §4 both fix this exact rule; the normalization
(Unicode NFD decomposition, diacritic stripping, lowercasing) is centralized in `src/lib/text.js`
so every feature that ever needs keyword search shares one implementation instead of each
feature drifting on its own matching behavior.

## Heading-anchor ids (`src/features/guides/lib/articleAnchors.js`)

A small pure helper, `getHeadingAnchorId(index)`, returns the stable DOM id
(`guide-heading-{index}`) for the heading block at a given position in a Guide's `content`
array. It is not a data-access or filtering operation — it exists so the id convention used by
`ArticleRenderer` (which renders the id) and `GuideArticle.jsx` (which builds matching
"jump to section" links and the jQuery scroll-click targets from it) is defined in exactly one
place instead of duplicated across the ui and integration layers. It was pulled out of
`ArticleRenderer.jsx` during implementation because co-locating it there as a second, non-component
export would have tripped the project's `react-refresh/only-export-components` lint rule outside
`src/components/ui/`, which is the one directory exempted from that rule.
