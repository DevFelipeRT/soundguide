import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Card } from '@/components/Card'
import { localize } from '@/lib/localize'

/**
 * Thin, presentational adapter composing a Guide record onto
 * design-foundation's generic `Card` subcomponents: `guide.title` →
 * `Card.Title`, `guide.subtitle` → `Card.Description`, `guide.summary` →
 * `Card.Content`. No `Card.Media` or `Card.Rating` — guides have neither, so
 * those slots are simply omitted rather than passed as `undefined`. The
 * catalog is read-only, so the whole card is a single navigational link to
 * `/guides/:slug` — no onClick/modal interaction. Navigation is supplied by
 * wrapping `Card` in a router `Link` (design.md Component Decision
 * "GuideCard") rather than baking routing into `Card` itself; `Card`'s own
 * `className` prop carries the interactive (cursor/hover/focus) treatment so
 * the card still reads as clickable. Holds no search/filter logic; all
 * content arrives via the `guide` prop.
 *
 * @param {object} props
 * @param {object} props.guide - A Guide record ({ id, title, subtitle, slug, summary, ... }).
 */
function GuideCard({ guide }) {
  const { i18n } = useTranslation()

  return (
    <Link
      to={`/guides/${guide.slug}`}
      className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
      <Card className="h-full cursor-pointer transition-shadow hover:shadow-md">
        <Card.Body>
          <Card.Header>
            <Card.Title>{localize(guide, 'title', i18n.language)}</Card.Title>
          </Card.Header>
          <Card.Description>{localize(guide, 'subtitle', i18n.language)}</Card.Description>
          <Card.Content>{localize(guide, 'summary', i18n.language)}</Card.Content>
        </Card.Body>
      </Card>
    </Link>
  );
}

export { GuideCard }
