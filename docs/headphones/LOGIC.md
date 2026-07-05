# Logic: Headphones

## Data Access (simulated API)

| Function | Returns | Notes |
|----------|---------|-------|
| `getHeadphones()` | `Headphone[]` | Returns a copy of the full catalog; callers (currently only `HeadphoneCatalog`) may filter/sort freely without touching the underlying JSON. |
| `getHeadphoneById(id)` | `Headphone \| undefined` | Not called by this feature's own UI — the catalog already holds the full record when a card is clicked, so no round-trip is needed. Exists to complete the data-access contract for a future consumer (e.g. Home's highlighted headphones) that only has an `id`. |
| `getTypes()` | `HeadphoneType[]` | The `{ id, label }[]` list backing the filter control's options. |

## Operations

### Catalog filtering (by Headphone Type)
**Rule:** `filterByType(list, type)` returns every record when `type === ALL_TYPES` (`"all"`); otherwise it keeps only records whose `type` string equals the given value exactly.
**Why:** `Headphone.type` stores the display label directly (see DATA.md), so filtering needs no id-to-label join — a plain equality check is both correct and the cheapest implementation the data shape allows.

### Catalog sorting (by type, price, rating)
**Rule:** `sortHeadphones(list, sort)` accepts exactly one of `SORT_OPTIONS`'s six values and returns a newly ordered array; `featured` preserves the authored JSON order; an unrecognized value falls back to `featured` rather than throwing. Sorting never removes records (only filtering can produce an empty result).
**Why:** Requirements mandate single-key sort with unambiguous, individually selectable directions — six named options (rather than a dimension + direction toggle) keep every choice self-explanatory in the `select` control and make "exactly one active at a time" trivial to enforce (it is just the current string value).

### Combined selection
**Rule:** `selectCatalog(headphones, { type, sort })` always filters before sorting, and returns a new array — the input array is never mutated by either step.
**Why:** This is the one function the UI layer calls; keeping filter-then-sort composition inside `lib/catalog.js` (not the component) is what lets `HeadphoneCatalog` stay a pure `useMemo` consumer with no business logic of its own.

### Price formatting
**Rule:** `formatPrice(price)` formats a plain number as USD with no decimal places (`Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })`), e.g. `199` → `"$199"`.
**Why:** Kept in its own module (`lib/format.js`) rather than inside `api.js` or a component so both `HeadphoneCard` and `HeadphoneDetail` share one formatting definition — the price is never stored formatted, only ever rendered that way.
