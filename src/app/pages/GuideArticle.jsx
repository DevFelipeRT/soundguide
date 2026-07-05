import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'

import { NotFoundState } from '@/components/NotFoundState'
import { getGuideBySlug } from '@/features/guides/api'
import { ArticleRenderer } from '@/features/guides/components'
import { getHeadingAnchorId } from '@/features/guides/lib/articleAnchors'
import { useDocumentMeta } from '@/hooks'
import { localize, localizeBlocks } from '@/lib/localize'

import { bindArticleScroll, unbindArticleScroll } from './articleScroll.js'

const ARTICLE_CONTAINER_SELECTOR = '[data-guide-article]'
const ARTICLE_TOP_ID = 'guide-article-top'

/**
 * Guide article page: resolves `:slug` via `getGuideBySlug` and either
 * renders the full article (title, subtitle, description, then
 * `ArticleRenderer`'s content blocks) or activates app-shell's documented
 * `NotFoundState` hook point on a miss (design.md Sequence 3–4). Also owns
 * the feature's one jQuery usage point (ARCHITECTURE.md section 5, point 2):
 * a `useEffect` binds `articleScroll.js`'s animated in-article navigation
 * only after the resolved guide's content is rendered, and unbinds it on
 * cleanup — so jQuery only ever touches a stable, already-rendered tree.
 */
function GuideArticle() {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const guide = getGuideBySlug(slug)
  const lang = i18n.language

  useDocumentMeta({
    title: guide ? `${localize(guide, 'title', lang)} — SoundGuide` : t('seo.guideNotFound.title'),
    description: guide ? localize(guide, 'description', lang) : t('seo.guideNotFound.description'),
  })

  const headingBlocks = guide
    ? localizeBlocks(guide.content, lang)
        .map((block, index) => ({ ...block, index }))
        .filter((block) => block.type === 'heading')
    : []

  useEffect(() => {
    if (!guide) {
      return undefined
    }

    bindArticleScroll(ARTICLE_CONTAINER_SELECTOR)
    return () => unbindArticleScroll(ARTICLE_CONTAINER_SELECTOR)
  }, [slug, guide])

  if (!guide) {
    return (
      <NotFoundState
        title={t('guides.guideNotFoundTitle')}
        description={t('guides.guideNotFoundDescription')}
        action={<Link to="/guides">{t('guides.backToGuides')}</Link>}
      />
    );
  }

  return (
    <article aria-labelledby="guide-article-heading" data-guide-article className="flex flex-col gap-8">
      <header id={ARTICLE_TOP_ID} className="scroll-mt-24 flex flex-col gap-3">
        <h1 id="guide-article-heading" className="text-3xl font-semibold text-foreground">
          {localize(guide, 'title', lang)}
        </h1>
        <p className="text-lg text-muted-foreground">{localize(guide, 'subtitle', lang)}</p>
        <p className="text-muted-foreground">{localize(guide, 'description', lang)}</p>
      </header>

      {headingBlocks.length > 0 && (
        <nav aria-label={t('guides.jumpToSectionAriaLabel')} className="rounded-lg border border-border p-4">
          <p className="mb-2 text-sm font-medium text-foreground">{t('guides.jumpToSection')}</p>
          <ul className="flex flex-col gap-1 text-sm">
            {headingBlocks.map((block) => (
              <li key={block.index}>
                <a
                  href={`#${getHeadingAnchorId(block.index)}`}
                  data-scroll-target={`#${getHeadingAnchorId(block.index)}`}
                  className="text-primary underline-offset-4 hover:underline">
                  {block.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <ArticleRenderer content={guide.content} />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <a
          href={`#${ARTICLE_TOP_ID}`}
          data-scroll-target={`#${ARTICLE_TOP_ID}`}
          className="text-sm text-primary underline-offset-4 hover:underline">
          {t('guides.backToTop')}
        </a>
        <Link
          to="/guides"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          {t('guides.backToGuides')}
        </Link>
      </div>
    </article>
  );
}

export default GuideArticle
