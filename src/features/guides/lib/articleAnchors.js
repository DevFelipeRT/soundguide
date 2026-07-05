// Pure logic helper (ARCHITECTURE.md section 3 delivery layers: plain
// JavaScript, no React, no DOM, no jQuery). Shared by `ArticleRenderer.jsx`
// (which renders the id onto each heading block) and `GuideArticle.jsx`
// (which builds matching "jump to section" links and the jQuery scroll
// targets from it) so the heading-anchor id convention is defined in exactly
// one place instead of duplicated across the ui and integration layers.

/**
 * Stable anchor id for a heading block at a given position in a Guide's
 * `content` array.
 *
 * @param {number} index - The block's position in the `content` array.
 * @returns {string}
 */
export function getHeadingAnchorId(index) {
  return `guide-heading-${index}`
}
