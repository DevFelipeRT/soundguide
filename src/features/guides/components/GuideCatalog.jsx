import { createContext, useContext, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Section } from '@/components/Section'
import { searchGuides } from '../api.js'
import { GuideCard } from './GuideCard.jsx'
import { GuideSearchBar } from './GuideSearchBar.jsx'

const GuideCatalogContext = createContext(null)

function useGuideCatalogContext(subcomponentName) {
  const context = useContext(GuideCatalogContext)
  if (!context) {
    throw new Error(`${subcomponentName} must be rendered inside <GuideCatalog>`)
  }
  return context
}

/**
 * Owns the guide catalog's search-query state behind a compound component —
 * `SearchBar` and `Grid` share that state through an internal Context
 * instead of the page owning it and threading `value`/`onChange` down
 * (mirrors `HeadphoneCatalog`'s shape, so both catalogs keep their
 * interactive state in the feature layer rather than in `app/pages`). Title
 * matching itself is delegated to `searchGuides`; this component holds no
 * search logic of its own (ARCHITECTURE.md section 4).
 */
function GuideCatalog({ children }) {
  const { i18n } = useTranslation()
  const [query, setQuery] = useState('')
  const guides = searchGuides(query, i18n.language)

  const contextValue = { query, setQuery, guides }

  return (
    <GuideCatalogContext.Provider value={contextValue}>
      <div className="flex flex-col gap-6">{children}</div>
    </GuideCatalogContext.Provider>
  );
}

/** The controlled search input. Reads and writes the shared query state. */
function GuideCatalogSearchBar() {
  const { query, setQuery } = useGuideCatalogContext('GuideCatalog.SearchBar')
  return <GuideSearchBar value={query} onChange={setQuery} />;
}

/** The responsive card grid (or its empty state) for the current query. */
function GuideCatalogGrid() {
  const { t } = useTranslation()
  const { guides } = useGuideCatalogContext('GuideCatalog.Grid')

  if (guides.length === 0) {
    return (
      <p
        aria-live="polite"
        className="rounded-lg border border-dashed border-border p-8 text-center text-muted-foreground">
        {t('guides.emptyState')}
      </p>
    );
  }

  return (
    <Section padding="none" background="transparent" maxWidth="full" columns={3}>
      {guides.map((guide) => (
        <GuideCard key={guide.id} guide={guide} />
      ))}
    </Section>
  );
}

GuideCatalog.SearchBar = GuideCatalogSearchBar
GuideCatalog.Grid = GuideCatalogGrid

export { GuideCatalog }
