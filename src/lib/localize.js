// Locale-content selection for bilingual JSON records. Plain JavaScript
// only: no React, no DOM, no jQuery, no imports (ARCHITECTURE.md section 3 —
// `lib/` implements nothing specific to the product domain). Translated
// content lives as `{field}_{lang}` sibling keys directly on the same
// record (design.md Component Decision 3/4) — this helper is the single
// place that resolves which one to read.

/**
 * Reads `field` from `entity`, preferring its `{field}_{lang}` sibling when
 * `lang` isn't `"en"` and that sibling exists. Falls back to the English
 * field whenever the translated sibling is absent, so untranslated content
 * degrades gracefully instead of rendering `undefined`.
 *
 * @param {object} entity
 * @param {string} field
 * @param {string} lang
 * @returns {*}
 */
export function localize(entity, field, lang) {
  if (!entity) {
    return entity
  }

  if (lang && lang !== 'en') {
    const translated = entity[`${field}_${lang}`]
    if (translated !== undefined) {
      return translated
    }
  }

  return entity[field]
}

/**
 * Applies `localize` to every translatable field of a Guide's ordered
 * `content` block array. Each block only carries the fields its own `type`
 * uses (`text`, `title`, `items`), so only present fields are resolved.
 *
 * @param {object[]} blocks
 * @param {string} lang
 * @returns {object[]} A new array of new block objects; `blocks` is never mutated.
 */
export function localizeBlocks(blocks, lang) {
  return blocks.map((block) => {
    const next = { ...block }
    if ('text' in block) next.text = localize(block, 'text', lang)
    if ('title' in block) next.title = localize(block, 'title', lang)
    if ('items' in block) next.items = localize(block, 'items', lang)
    return next
  })
}
