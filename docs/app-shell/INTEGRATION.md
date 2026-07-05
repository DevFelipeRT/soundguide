# Integration: App Shell

## Pages & Routes

| Route | Page | Composes | SEO title / description |
|-------|------|----------|--------------------------|
| `/` | `Home` | `AppLayout` (via router) | "SoundGuide — Headphone guides, reviews, and recommendations" / SoundGuide's value proposition |
| `/headphones` | `Headphones` | `AppLayout` | "Headphones catalog — SoundGuide" / catalog filter/sort teaser |
| `/guides` | `Guides` | `AppLayout` | "Buying guides — SoundGuide" / guide search + FAQ teaser |
| `/guides/:slug` | `GuideArticle` | `AppLayout` | `Guide: {slug} — SoundGuide` (placeholder; real title comes from the future `guides` feature once it resolves the slug) |
| `/contact` | `Contact` | `AppLayout` | "Contact — SoundGuide" / simulated-submission note |
| `*` | `NotFound` | `AppLayout`, `NotFoundState`, `Button` (`render` prop wrapping a `Link`) | "Page not found — SoundGuide" |

All six pages call `useDocumentMeta` once at the top with literal strings and render exactly one
`<h1>` inside an `aria-labelledby`-linked `<section>`. None fetch data, filter/sort/search,
validate, or use jQuery — pure route containers per ARCHITECTURE.md §3, ready for the future
`home`, `headphones`, `guides`, and `contact` features to compose their content in.

`router.jsx` was verified, not modified — the six routes already matched ARCHITECTURE.md §6
exactly (index `/`, `/headphones`, `/guides`, `/guides/:slug`, `/contact`, catch-all `*`), all
nested under `AppLayout`.

## Not-Found Pattern

- `NotFound.jsx` (catch-all route) composes `NotFoundState` live, with its action supplied as
  `<Button render={<Link to="/">Back to Home</Link>} />` — Base UI's `render` prop (this
  project's shadcn/ui primitives are Base UI-backed, not Radix) lets `Button` apply its visual
  classes to the underlying `<Link>` instead of rendering its own `<button>`, avoiding a nested
  interactive-element conflict. This is the reference pattern for any future primitive-wraps-
  `Link` composition in the app.
- `GuideArticle.jsx` documents the identical hook point as a comment (not live code): the future
  `guides` feature adds the slug lookup and, on a miss, uncomments/activates a `<NotFoundState
  action={<Link to="/guides">Back to the guides catalog</Link>} />` branch. App-shell intentionally
  does not import `NotFoundState` or `Link` into this file's live code path, since neither is used
  until that lookup exists (avoids a dead/unused import).

## jQuery Usage Points

| Where | What it does | Why it is safe |
|-------|--------------|-----------------|
| (none) | App-shell introduces zero jQuery usage points | Both reserved usage points (contact form post-validation feedback; guide article internal scroll) belong to the future `contact` and `guides` features per ARCHITECTURE.md §5 — header, footer, nav, and mobile menu here are plain React + Tailwind |

## FeedbackProvider Mount

`main.jsx` wraps `<RouterProvider>` with `<FeedbackProvider>` (from
`src/components/feedback/FeedbackContext.jsx`), above the router and inside `<StrictMode>` — see
design.md Component Decision 3 for the full rationale (root placement reaches every routed page
and any future feature component via `useFeedback()`, and its toast viewport persists as a fixed
overlay across route changes since `AppLayout` never remounts on navigation).

## Fallbacks

- **Unmatched URL**: the catch-all `*` route renders `NotFound`, which shows a clear message and
  a working link back to Home.
- **Unresolved guide slug**: not implemented by app-shell (see Not-Found Pattern above) — the
  rendering pattern is documented and ready; the future `guides` feature activates it.
- **Direct-URL access on static hosting**: `public/.htaccess` (Apache `mod_rewrite`) serves
  `index.html` for any request that isn't an existing file or directory, so a hard refresh on an
  internal route (e.g. `/guides/some-slug`) resolves client-side instead of a server 404. If the
  eventual host allows no rewrite configuration, the documented contingency is switching
  `router.jsx` from `createBrowserRouter` to `createHashRouter` (a one-line change).
