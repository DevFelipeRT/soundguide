import { BookOpen, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { HighlightBlock } from '@/components/HighlightBlock';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { localize } from '@/lib/localize';
import { GuideCard } from '@/features/guides/components';

// Lookup from a Home Highlight's plain string `icon` key to a `lucide-react`
// component, scoped to the icon keys the guides CTA highlight actually uses.
// Kept local (mirrors `Section.jsx`'s own local variant-map convention and
// `CategoryHighlights.jsx`'s equivalent map) rather than a shared cross-file
// export of a non-component value.
const HIGHLIGHT_ICONS = {
  'book-open': BookOpen,
};

// Shared hover/focus transition classes applied to every highlighted element
// on the Home page — see `CategoryHighlights.jsx` for the full rationale.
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
 * Renders the "Guides to help you choose" section: a small, read-only
 * preview slice of the Guide catalog using `features/guides/`'s own
 * `GuideCard`, unmodified — `GuideCard` already supplies its own `Link` to
 * `/guides/:slug`, so no navigation wiring is needed here. Below the cards,
 * renders the guides call-to-action `HighlightBlock`(s). Pure presentational
 * composition; all content arrives via props.
 *
 * @param {object} props
 * @param {object[]} props.guides - Guide[] (the featured slice).
 * @param {object[]} props.ctaHighlights - HomeHighlight[] filtered to `kind === "cta"`.
 */
function FeaturedGuides({ guides, ctaHighlights }) {
  const { t, i18n } = useTranslation();

  return (
    <Section heading={t('home.guidesHeading')} columns={3}>
      {guides.map((guide) => (
        <div key={guide.id} className={HIGHLIGHT_HOVER_CLASSES}>
          <GuideCard guide={guide} />
        </div>
      ))}

      {ctaHighlights.map((highlight) => (
        <div key={highlight.id} className={`col-span-full h-full ${HIGHLIGHT_HOVER_CLASSES}`}>
          <HighlightBlock align="center" className="flex-1 grow">
            <HighlightBlock.Icon>{resolveHighlightIcon(highlight.icon)}</HighlightBlock.Icon>
            <HighlightBlock.Title>
              {localize(highlight, 'title', i18n.language)}
            </HighlightBlock.Title>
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

export { FeaturedGuides };
