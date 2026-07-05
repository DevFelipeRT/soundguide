import { useTranslation } from 'react-i18next'

import { useDocumentMeta } from '@/hooks'
import { Section } from '@/components/Section'
import { HeadphoneCatalog } from '@/features/headphones/components'

function Headphones() {
  const { t } = useTranslation()

  useDocumentMeta({
    title: t('seo.headphones.title'),
    description: t('seo.headphones.description'),
  })

  return (
    <Section>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-foreground">{t('headphones.pageHeading')}</h1>
        <p className="text-muted-foreground">{t('headphones.pageIntro')}</p>
      </div>

      <HeadphoneCatalog>
        <HeadphoneCatalog.Toolbar />
        <HeadphoneCatalog.Grid />
        <HeadphoneCatalog.Detail />
      </HeadphoneCatalog>
    </Section>
  );
}

export default Headphones
