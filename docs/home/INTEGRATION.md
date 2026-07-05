# Integration: Home

## Pages & Routes

| Route | Page | Composes | SEO title / description |
|-------|------|----------|-------------------------|
| `/` | `Home.jsx` | `Hero`, `CategoryHighlights`, `FeaturedHeadphones`, `FeaturedGuides` (all from `src/app/home/components`), read from `src/app/home/api.js` | "SoundGuide — Headphone guides, reviews, and recommendations" / "SoundGuide helps you choose the right headphones with buying guides, reviews, and recommendations for every form factor and budget." |

No new route: `/` was already wired by app-shell; `Home.jsx` only replaces the placeholder body.

## jQuery Usage Points

None. Home adds **zero** jQuery usage points by design — PRODUCT.md §7.1's "interactive visual
effect on highlighted elements" is met with declarative Tailwind `:hover`/`:focus-within`
transitions. ARCHITECTURE.md §5 fixes exactly two jQuery usage points (contact-form feedback,
guide-article scroll navigation), both owned by other features; introducing a third here would
exceed that fixed count.

## Fallbacks

Home has no dynamic route segment and no empty/loading state: all five `home/api.js` reads are
synchronous over local JSON/feature exports, so there is no lookup-miss or async-loading case to
handle. Direct-URL access to `/` is unaffected by this feature (app-shell's static-host fallback
already covers it).
