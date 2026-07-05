// Pure, React-free price-formatting helper for the headphones feature. No
// React, no DOM, no jQuery. Kept feature-local (no shared currency utility
// exists yet in src/lib/) so HeadphoneCard and HeadphoneDetail define the
// display format exactly once.

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

/**
 * Formats a Headphone's plain numeric `price` for display (e.g. `199` ->
 * `"$199"`). The stored value never carries formatting or a currency
 * selector — this is a render-time concern only.
 *
 * @param {number} price
 * @returns {string}
 */
export function formatPrice(price) {
  return priceFormatter.format(price)
}
