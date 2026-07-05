// Simulated-API client for the headphones feature. The only module that
// imports the feature's JSON files (ARCHITECTURE.md section 4) — pages and
// components never read JSON directly, so this source can later be swapped
// for a real API without touching any caller. Plain JavaScript: no React, no
// DOM, no jQuery.

import headphonesData from './data/headphones.json'
import typesData from './data/types.json'

/**
 * Returns the full Headphone catalog.
 *
 * @returns {Array<object>} A new array; callers may filter/sort freely
 * without mutating the underlying data.
 */
export function getHeadphones() {
  return [...headphonesData]
}

/**
 * Looks up a single Headphone by its `id`. Completes the data-access
 * contract for future callers (e.g. a Home page highlighting one headphone)
 * — the in-page detail modal does not use this lookup, since the catalog
 * already holds the full selected record.
 *
 * @param {string} id
 * @returns {object | undefined}
 */
export function getHeadphoneById(id) {
  return headphonesData.find((headphone) => headphone.id === id)
}

/**
 * Returns the Headphone Type list (`{ id, label }[]`) used to populate the
 * catalog's filter control.
 *
 * @returns {Array<{ id: string, label: string }>}
 */
export function getTypes() {
  return [...typesData]
}
