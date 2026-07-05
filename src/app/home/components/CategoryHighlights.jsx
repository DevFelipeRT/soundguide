import { BookOpen, Ear, Headphones, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { HighlightBlock } from '@/components/HighlightBlock';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { localize } from '@/lib/localize';

// Lookup from a Home Highlight's plain string `icon` key to a `lucide-react`
// component — JSON cannot hold a component reference, so this small local
// map resolves it at the UI boundary. An unrecognized key falls back to
// `Sparkles` so every highlight still renders a consistent visual anchor.
// Not exported (mirrors `Section.jsx`'s own local variant-map convention):
// `FeaturedGuides.jsx` keeps its own copy for its guides CTA highlight rather
// than importing a shared constant, avoiding a cross-component-file export
// of a non-component value.
const HIGHLIGHT_ICONS = {
  headphones: Headphones,
  ear: Ear,
  'book-open': BookOpen,
};

// Shared hover/focus transition classes applied to every highlighted element
// on the Home page (category highlights, featured cards, guides CTA) —
// PRODUCT.md section 7.1's "interactive visual effect on highlighted
// elements," implemented declaratively with Tailwind `:hover`/
// `:focus-within` pseudo-classes and zero jQuery.
const HIGHLIGHT_HOVER_CLASSES =
  'transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-lg focus-within:-translate-y-1 focus-within:shadow-lg rounded-xl';

/**
 * Resolves a Home Highlight's `icon` string key to a rendered `lucide-react`
 * icon element, falling back to `Sparkles` for an unrecognized key.
 *
 * @param {string} iconKey
 * @returns {import('react').ReactNode}
 */
function resolveHighlightIcon(iconKey) {
  const Icon = HIGHLIGHT_ICONS[iconKey] ?? Sparkles;
  return <Icon aria-hidden="true" />;
}

/**
 * Renders the "Explore by type" section: one `HighlightBlock` per Home
 * Highlight category record. All content arrives via the `highlights` prop
 * — no hardcoded copy.
 *
 * @param {object} props
 * @param {object[]} props.highlights - HomeHighlight[] filtered to `kind === "category"`.
 */
function CategoryHighlights({ highlights }) {
  const { t, i18n } = useTranslation();

  return (
    <Section heading={t('home.categoryHeading')} columns={3}>
      {highlights.map((highlight) => (
        <div key={highlight.id} className={HIGHLIGHT_HOVER_CLASSES}>
          <HighlightBlock className="h-full grow">
            <HighlightBlock.Icon>{resolveHighlightIcon(highlight.icon)}</HighlightBlock.Icon>
            <HighlightBlock.Title>{localize(highlight, 'title', i18n.language)}</HighlightBlock.Title>
            <HighlightBlock.Description>
              {localize(highlight, 'description', i18n.language)}
            </HighlightBlock.Description>
            <HighlightBlock.Action>
              <Button
                variant="outline"
                render={
                  <Link to={highlight.actionTo}>
                    {localize(highlight, 'actionLabel', i18n.language)}
                  </Link>
                }
              />
            </HighlightBlock.Action>
          </HighlightBlock>
        </div>
      ))}
    </Section>
  );
}

export { CategoryHighlights };
