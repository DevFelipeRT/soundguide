import { localize } from '@/lib/localize'
import { matchesAllKeywords } from '@/lib/text'

import faqItems from './data/faqItems.json'
import guides from './data/guides.json'

/**
 * Simulated API client for the guides feature (ARCHITECTURE.md section 4).
 * This is the only module in `features/guides/` that imports `guides.json`
 * and `faqItems.json` — every page/component reaches the data exclusively
 * through the functions below, so the JSON source can later be swapped for
 * a real API without touching any caller. Plain JavaScript: no React, no
 * DOM, no jQuery.
 */

/**
 * All Guide records.
 *
 * @returns {object[]} Guide[]
 */
function getGuides() {
  return guides
}

/**
 * Look up a single Guide by its route-friendly slug.
 *
 * @param {string} slug
 * @returns {object | null} the matching Guide, or `null` when no guide has that slug
 */
function getGuideBySlug(slug) {
  return guides.find((guide) => guide.slug === slug) ?? null
}

/**
 * Guides whose title matches every whitespace-separated keyword in `query`,
 * case- and accent-insensitively. Matches against the title in `lang` (the
 * active i18n language — see `src/lib/localize.js`), falling back to the
 * English title when no translation exists, so a Portuguese-speaking visitor
 * searches against the title they actually see. Delegates all normalization
 * to `matchesAllKeywords` (design-foundation's `src/lib/text.js`) — no
 * normalization is reimplemented here. A blank/empty query returns every
 * guide.
 *
 * @param {string} query
 * @param {string} [lang]
 * @returns {object[]} Guide[]
 */
function searchGuides(query, lang = 'en') {
  return guides.filter((guide) => matchesAllKeywords(localize(guide, 'title', lang), query))
}

/**
 * All FAQ Item records.
 *
 * @returns {object[]} FaqItem[]
 */
function getFaqItems() {
  return faqItems
}

export { getGuides, getGuideBySlug, searchGuides, getFaqItems }
