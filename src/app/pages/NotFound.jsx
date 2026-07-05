import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { NotFoundState } from '@/components/NotFoundState'
import { Button } from '@/components/ui/button'
import { useDocumentMeta } from '@/hooks'

function NotFound() {
  const { t } = useTranslation()

  useDocumentMeta({
    title: t('seo.notFound.title'),
    description: t('seo.notFound.description'),
  })

  return (
    <NotFoundState
      title={t('notFound.pageTitle')}
      description={t('notFound.pageDescription')}
      action={<Button render={<Link to="/">{t('notFound.backToHome')}</Link>} />}
    />
  )
}

export default NotFound
