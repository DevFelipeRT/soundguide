# Logic: Design Foundation

## Data Access (simulated API)

None. Design Foundation introduces no entity and no `api.js` — it holds no product data.

## Operations

### Guide title search normalization

**Rule:** `normalizeForSearch(str)` applies Unicode NFD decomposition, strips combining
diacritics, lowercases, and trims. `matchesAllKeywords(target, query)` normalizes both sides
with it, then requires every whitespace-separated keyword in `query` to be a substring of
`target`; a blank/empty query matches everything.

**Why:** PRODUCT.md §4.2 and ARCHITECTURE.md §4 require guide title search to be case- and
accent-insensitive, with every typed keyword matching. PT-BR (and Spanish-derived) titles carry
accents that users often skip when typing, so both sides must be normalized before comparing.
Centralizing this in `src/lib/text.js` means the `guides` feature calls
`matchesAllKeywords(guide.title, query)` without re-implementing accent handling — and any other
future feature that needs the same normalization reuses it instead of duplicating it.

`src/lib/utils.js`'s `cn()` export is unchanged; the new utility lives in a separate file so the
class-composition helper and the text-matching helper stay independently reusable.
