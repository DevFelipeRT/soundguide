import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { HeadphoneCard } from '@/features/headphones/components';

// Shared hover/focus transition classes applied to every highlighted element
// on the Home page (PRODUCT.md section 7.1's "interactive visual effect on
// highlighted elements") — declarative Tailwind `:hover`/`:focus-within`,
// zero jQuery. Kept as a local constant (mirrors `Section.jsx`'s own local
// variant-map convention) rather than a shared cross-file export.
const HIGHLIGHT_HOVER_CLASSES =
  'transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-lg focus-within:-translate-y-1 focus-within:shadow-lg rounded-xl';

/**
 * Renders the "Featured headphones" section: a small, read-only preview
 * slice of the Headphone catalog using `features/headphones/`'s own
 * `HeadphoneCard`, unmodified. Selecting a card routes to the full catalog
 * rather than opening a modal Home does not own or duplicate state for.
 * Holds no filter/sort/detail-modal logic — pure presentational
 * composition; all content arrives via the `headphones` prop.
 *
 * @param {object} props
 * @param {object[]} props.headphones - Headphone[] (the featured slice).
 */
function FeaturedHeadphones({ headphones }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Section heading={t('home.featuredHeadphonesHeading')} columns={3}>
      {headphones.map((headphone) => (
        <div key={headphone.id} className={HIGHLIGHT_HOVER_CLASSES}>
          <HeadphoneCard headphone={headphone} onSelect={() => navigate('/headphones')} />
        </div>
      ))}
      <div className="col-span-full">
        <Button
          variant="outline"
          render={<Link to="/headphones">{t('home.seeFullCatalog')}</Link>}
        />
      </div>
    </Section>
  );
}

export { FeaturedHeadphones };
