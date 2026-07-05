// Pure, React-free catalog operations for the headphones feature: filtering by
// Headphone Type and sorting by type/price/rating. No React, no DOM, no jQuery,
// no side effects — every function returns a new array and never mutates its
// input (ARCHITECTURE.md section 4: catalog operations live in the feature,
// not in pages or visual components).

/**
 * Sentinel value for "no type filter" — selects every Headphone regardless of
 * type.
 */
export const ALL_TYPES = 'all'

/**
 * Ordered, closed set of legal sort keys for the catalog's sort control. Also
 * populates the sort `select` directly, so its order is the display order.
 */
export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'type-asc', label: 'Type: A–Z' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating-desc', label: 'Rating: high to low' },
  { value: 'rating-asc', label: 'Rating: low to high' },
]

/**
 * The sort value the catalog resets to on every mount (no persistence across
 * navigation — requirements.md "Filter and sort selections are local to the
 * current page visit").
 */
export const DEFAULT_SORT = 'featured'

/**
 * Filters a Headphone list down to a single type, or returns every record
 * when `type` is `ALL_TYPES`.
 *
 * @param {Array<object>} list
 * @param {string} type - A Headphone Type label, or `ALL_TYPES`.
 * @returns {Array<object>} A new array; `list` is never mutated.
 */
export function filterByType(list, type) {
  if (type === ALL_TYPES) {
    return [...list]
  }

  return list.filter((headphone) => headphone.type === type)
}

/**
 * Orders a Headphone list according to one of `SORT_OPTIONS`'s values.
 * `featured` preserves the input (authored) order. Unknown sort values fall
 * back to `featured` rather than throwing, since the sort control only ever
 * offers the closed set of legal values.
 *
 * @param {Array<object>} list
 * @param {string} sort - One of `SORT_OPTIONS[].value`.
 * @returns {Array<object>} A new, sorted array; `list` is never mutated.
 */
export function sortHeadphones(list, sort) {
  const sorted = [...list]

  switch (sort) {
    case 'type-asc':
      return sorted.sort((a, b) => a.type.localeCompare(b.type))
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'rating-desc':
      return sorted.sort((a, b) => b.rating - a.rating)
    case 'rating-asc':
      return sorted.sort((a, b) => a.rating - b.rating)
    case 'featured':
    default:
      return sorted
  }
}

/**
 * Single entry point the catalog UI calls: filters then sorts the full
 * catalog. Composes `filterByType` and `sortHeadphones` (each also exported
 * for isolated testing).
 *
 * @param {Array<object>} headphones - The full Headphone catalog.
 * @param {object} options
 * @param {string} options.type - A Headphone Type label, or `ALL_TYPES`.
 * @param {string} options.sort - One of `SORT_OPTIONS[].value`.
 * @returns {Array<object>} A new array — never the input array, never mutated.
 */
export function selectCatalog(headphones, { type, sort }) {
  const filtered = filterByType(headphones, type)
  return sortHeadphones(filtered, sort)
}
