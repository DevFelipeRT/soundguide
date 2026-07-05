# Integration: Guides

## Pages & Routes

| Route | Page | Composes | SEO title / description |
|-------|------|----------|-------------------------|
| `/guides` | `Guides.jsx` | `GuideSearchBar`, `GuideCard` grid (via `Section`), `FaqAccordion` | `"Guides \| SoundGuide"` / a static catalog blurb |
| `/guides/:slug` | `GuideArticle.jsx` | `ArticleRenderer`, `NotFoundState` (miss case) | Hit: the resolved guide's `title` / `description`. Miss: a generic "Guide not found" title/description. |

## jQuery Usage Points

| Where | What it does | Why it is safe |
|-------|--------------|----------------|
| `src/app/pages/articleScroll.js`, bound from a `useEffect` in `GuideArticle.jsx` | Delegated click handler on every `[data-scroll-target]` element (in-article "jump to section" links, the back-to-top link); animates `scrollTop` to the target with `.animate()` and toggles a transient ring-highlight class, removed after 1.2s | Runs only in the hit case, after `ArticleRenderer` has rendered `guide.content`, keyed on `slug`. Cleanup (`unbindArticleScroll`) removes the delegated handler and calls `.stop(true)` before unmount/route change, so jQuery never keeps animating a tree React is swapping out. It only calls `.on`/`.off`/`.animate`/`.stop`/`.addClass`/`.removeClass` — no `.html()`/`.append()` and no state read/write. All `data-scroll-target` values are code-owned constants (`guide-heading-{index}` from `src/features/guides/lib/articleAnchors.js`, and a fixed `guide-article-top` id) built from static data, never from free-text user input — no selector-injection surface. |

## Fallbacks

- Unresolved slug: `GuideArticle.jsx` calls `getGuideBySlug(slug)`; on `null` it renders
  app-shell's `NotFoundState` (title "Guide not found", a link back to `/guides`) rather than a
  new not-found pattern, and the jQuery `useEffect` never binds in this branch.
- Empty search result: `Guides.jsx` renders an `aria-live="polite"` message instead of the grid
  when `searchGuides(query)` returns zero guides; the FAQ accordion below is unaffected.
- Direct URL access (`/guides/some-slug`) on the static host resolves the same way as
  client-side navigation, since `getGuideBySlug` runs on every render regardless of how the
  route was entered — no extra logic needed for the static-hosting fallback.
