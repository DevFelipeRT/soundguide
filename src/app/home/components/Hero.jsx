import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { localize } from '@/lib/localize'

/**
 * Presentational hero for the Home page: renders the page's single `<h1>`,
 * the site's intro paragraph, and the two hero calls to action. All content
 * arrives via the `info` prop (an Institutional Info object) — no hardcoded
 * copy.
 *
 * @param {object} props
 * @param {object} props.info - An InstitutionalInfo record ({ name, tagline,
 *   description, primaryAction: { label, to }, secondaryAction: { label, to } }).
 */
function Hero({ info }) {
  const { i18n } = useTranslation()

  return (
    <section
      aria-labelledby="home-heading"
      className="flex flex-col items-start gap-6 py-8 sm:py-12">
      <h1
        id="home-heading"
        className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
        {localize(info, 'tagline', i18n.language)}
      </h1>

      <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
        {localize(info, 'description', i18n.language)}
      </p>

      <div className="flex flex-wrap gap-3">
        <Button
          size="lg"
          render={
            <Link to={info.primaryAction.to}>
              {localize(info.primaryAction, 'label', i18n.language)}
            </Link>
          } />

        <Button
          size="lg"
          variant="outline"
          render={
            <Link to={info.secondaryAction.to}>
              {localize(info.secondaryAction, 'label', i18n.language)}
            </Link>
          } />
      </div>
    </section>
  );
}

export { Hero }
