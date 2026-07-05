import $ from 'jquery'

/**
 * The single guides jQuery touch point (ARCHITECTURE.md section 5, point 2:
 * "guide article — internal navigation"). Lives beside its sole caller,
 * `GuideArticle.jsx`, per design.md's jQuery module decision — not inside
 * `features/guides/lib/` (the logic layer, banned from DOM/jQuery) and not
 * inside `ArticleRenderer` (which stays a pure React renderer).
 *
 * It touches only: animated `scrollTop` and a transient CSS class on stable
 * containers already rendered by React (`ArticleRenderer`'s heading anchors
 * and the article's top/back-to-top targets). It never mutates block
 * content or DOM structure React renders, never drives show/hide logic, and
 * never reads or writes React-owned state (query, slug, the resolved guide).
 *
 * Selector safety: every `data-scroll-target` value clicked here is a
 * code-owned string built from a fixed algorithm over static data
 * (`guide-heading-{index}` / a constant top id) in `GuideArticle.jsx` — never
 * raw user input or a free-text slug — so there is no selector-injection
 * surface.
 */

const SCROLL_TARGET_SELECTOR = '[data-scroll-target]'
const SCROLL_ANIMATION_MS = 400
const HIGHLIGHT_CLASS = 'ring-3 ring-primary/60 rounded-md'
const HIGHLIGHT_DURATION_MS = 1200
const CLICK_NAMESPACE = 'click.articleScroll'

let highlightTimeoutId

function handleScrollClick(event) {
  const targetSelector = $(event.currentTarget).attr('data-scroll-target')
  if (!targetSelector) {
    return
  }

  const $target = $(targetSelector)
  if ($target.length === 0) {
    return
  }

  event.preventDefault()

  $('html, body')
    .stop(true)
    .animate({ scrollTop: $target.offset().top }, SCROLL_ANIMATION_MS)

  $target.addClass(HIGHLIGHT_CLASS)
  clearTimeout(highlightTimeoutId)
  highlightTimeoutId = setTimeout(() => {
    $target.removeClass(HIGHLIGHT_CLASS)
  }, HIGHLIGHT_DURATION_MS)
}

/**
 * Attaches one delegated click handler, scoped to `containerSelector`, for
 * every element carrying `data-scroll-target` (in-article "jump to section"
 * links and the back-to-top control). Call once content is rendered (hit
 * case only), inside a `useEffect` keyed on the guide's slug.
 *
 * @param {string} containerSelector
 */
function bindArticleScroll(containerSelector) {
  $(containerSelector).on(CLICK_NAMESPACE, SCROLL_TARGET_SELECTOR, handleScrollClick)
}

/**
 * Removes the delegated click handler and halts any in-flight scroll
 * animation and pending highlight timeout — call from the same
 * `useEffect`'s cleanup, so jQuery never keeps animating a tree React is
 * unmounting or swapping for a new article.
 *
 * @param {string} containerSelector
 */
function unbindArticleScroll(containerSelector) {
  $(containerSelector).off(CLICK_NAMESPACE, SCROLL_TARGET_SELECTOR, handleScrollClick)
  $('html, body').stop(true)
  clearTimeout(highlightTimeoutId)
}

export { bindArticleScroll, unbindArticleScroll }
