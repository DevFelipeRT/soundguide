import { useTranslation } from 'react-i18next'

import { Section } from '@/components/Section'
import { getFaqItems } from '@/features/guides/api'
import { FaqAccordion, GuideCatalog } from '@/features/guides/components'
import { useDocumentMeta } from '@/hooks'

/**
 * Guide catalog page: composes the guides feature's search+grid catalog and
 * the FAQ accordion. Holds no interactive state of its own — query state and
 * title matching both live in `GuideCatalog` (mirrors `HeadphoneCatalog`'s
 * catalog-owns-its-state shape) so this page is pure composition.
 */
function Guides() {
  const { t } = useTranslation()

  useDocumentMeta({
    title: t('seo.guides.title'),
    description: t('seo.guides.description'),
  })

  const faqItems = getFaqItems()

  return (
    <div className="flex flex-col gap-12">
      <section aria-labelledby="guides-heading" className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 id="guides-heading" className="text-3xl font-semibold text-foreground">
            {t('guides.pageHeading')}
          </h1>
          <p className="text-muted-foreground">{t('guides.pageIntro')}</p>
        </div>

        <GuideCatalog>
          <GuideCatalog.SearchBar />
          <GuideCatalog.Grid />
        </GuideCatalog>
      </section>

      <Section
        heading={t('guides.faqHeading')}
        padding="none"
        background="transparent"
        maxWidth="lg">
        <FaqAccordion items={faqItems} />
      </Section>
    </div>
  );
}

export default Guides
