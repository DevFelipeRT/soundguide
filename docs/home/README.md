# Home

Home turns app-shell's placeholder `/` route into SoundGuide's landing page. It owns two
application-level entities (PRODUCT.md §4.3) — Institutional Info (the site's identity/purpose)
and Home Highlight (category callouts and the guides call-to-action) — and composes them with a
small, deterministic "featured" slice read live from the Headphones and Guides catalogs. Home
introduces no new route, no new entity field, and no jQuery: the required interactive visual
effect on highlighted elements is pure CSS/Tailwind hover/focus.

## Layers

| Layer | File | Contents |
|-------|------|---------|
| data | [DATA.md](DATA.md) | Institutional Info and Home Highlight JSON payloads |
| logic | [LOGIC.md](LOGIC.md) | `home/api.js` — data access plus the featured-slice/kind-filter operations |
| ui | [UI.md](UI.md) | `Hero`, `CategoryHighlights`, `FeaturedHeadphones`, `FeaturedGuides` |
| integration | [INTEGRATION.md](INTEGRATION.md) | `Home.jsx` page composition, SEO, no new jQuery usage point |
