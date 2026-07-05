// Simulated-API client for the Home page's own application-level content
// (ARCHITECTURE.md section 3: "home highlights, institutional info ...
// belongs to `app/`"). This is the only module in this feature that imports
// `institutionalInfo.json` and `homeHighlights.json`. It also composes
// `features/headphones/api.js`'s `getHeadphones()` and
// `features/guides/api.js`'s `getGuides()` — never their JSON — into two
// deterministic "featured" slices, so a headphone's or guide's data never
// drifts out of sync with its owning catalog. Plain JavaScript: no React, no
// DOM, no jQuery.

import { getHeadphones } from '@/features/headphones/api'
import { getGuides } from '@/features/guides/api'

import institutionalInfo from './data/institutionalInfo.json'
import homeHighlights from './data/homeHighlights.json'

const FEATURED_COUNT = 3

/**
 * The single Institutional Info object (site identity/purpose, hero copy).
 *
 * @returns {object} InstitutionalInfo
 */
function getInstitutionalInfo() {
  return institutionalInfo
}

/**
 * Home Highlight records for the "explore by type" category callouts.
 *
 * @returns {object[]} HomeHighlight[] filtered to `kind === "category"`
 */
function getCategoryHighlights() {
  return homeHighlights.filter((highlight) => highlight.kind === 'category')
}

/**
 * Home Highlight records for the calls to action toward the guides.
 *
 * @returns {object[]} HomeHighlight[] filtered to `kind === "cta"`
 */
function getGuidesCtaHighlights() {
  return homeHighlights.filter((highlight) => highlight.kind === 'cta')
}

/**
 * The first `count` Headphone records from the catalog's own existing,
 * unfiltered order — a deterministic "featured" slice with no new field on
 * the Headphone entity and no special export in
 * `features/headphones/api.js`.
 *
 * @param {number} [count]
 * @returns {object[]} Headphone[]
 */
function getFeaturedHeadphones(count = FEATURED_COUNT) {
  return getHeadphones().slice(0, count)
}

/**
 * The first `count` Guide records from the catalog's own existing,
 * unfiltered order — a deterministic "featured" slice with no new field on
 * the Guide entity and no special export in `features/guides/api.js`.
 *
 * @param {number} [count]
 * @returns {object[]} Guide[]
 */
function getFeaturedGuides(count = FEATURED_COUNT) {
  return getGuides().slice(0, count)
}

export {
  getInstitutionalInfo,
  getCategoryHighlights,
  getGuidesCtaHighlights,
  getFeaturedHeadphones,
  getFeaturedGuides,
}
