// Dependency-free string helpers shared by any feature that needs case- and
// accent-insensitive text matching (e.g. the guides feature's title search).
// Plain JavaScript only: no React, no DOM, no jQuery, no imports.

/**
 * Normalize a string for accent- and case-insensitive comparison: Unicode NFD
 * decomposition, strip combining diacritics, lowercase, trim.
 *
 * @param {string} str
 * @returns {string}
 *
 * @example
 * normalizeForSearch("Fones Bluetooth com ANC") // -> "fones bluetooth com anc"
 * normalizeForSearch("Cancelación de Ruído")     // -> "cancelacion de ruido"
 */
export function normalizeForSearch(str) {
  return str
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
}

/**
 * True iff every whitespace-separated keyword in `query` is found in `target`
 * (both normalized with `normalizeForSearch` first). A blank/empty query
 * matches everything.
 *
 * @param {string} target
 * @param {string} query
 * @returns {boolean}
 *
 * @example
 * matchesAllKeywords("Guía de fones over-ear", "over ear") // -> true
 * matchesAllKeywords("Guía de fones over-ear", "ANC over") // -> false
 */
export function matchesAllKeywords(target, query) {
  const normalizedQuery = normalizeForSearch(query)

  if (!normalizedQuery) {
    return true
  }

  const normalizedTarget = normalizeForSearch(target)
  const keywords = normalizedQuery.split(/\s+/).filter(Boolean)

  return keywords.every((keyword) => normalizedTarget.includes(keyword))
}
