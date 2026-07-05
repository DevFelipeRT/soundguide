import { useTranslation } from 'react-i18next'

import {
  getCategoryHighlights,
  getFeaturedGuides,
  getFeaturedHeadphones,
  getGuidesCtaHighlights,
  getInstitutionalInfo,
} from '@/app/home/api'
import {
  CategoryHighlights,
  FeaturedGuides,
  FeaturedHeadphones,
  Hero,
} from '@/app/home/components'
import { useDocumentMeta } from '@/hooks'

/**
 * Home page: pure composition. Reads Home's own application-level content
 * (Institutional Info, Home Highlight) plus a live-read "featured" slice of
 * the Headphones and Guides catalogs, then renders the four Home
 * components. No business logic and no state of its own — filtering,
 * slicing, and rendering all live in `home/api.js` and the components it
 * feeds.
 */
function Home() {
  const { t } = useTranslation()

  useDocumentMeta({
    title: t('seo.home.title'),
    description: t('seo.home.description'),
  })

  const info = getInstitutionalInfo()
  const categoryHighlights = getCategoryHighlights()
  const guidesCtaHighlights = getGuidesCtaHighlights()
  const featuredHeadphones = getFeaturedHeadphones()
  const featuredGuides = getFeaturedGuides()

  return (
    <div className="flex flex-col gap-4">
      <Hero info={info} />
      <CategoryHighlights highlights={categoryHighlights} />
      <FeaturedHeadphones headphones={featuredHeadphones} />
      <FeaturedGuides guides={featuredGuides} ctaHighlights={guidesCtaHighlights} />
    </div>
  );
}

export default Home
