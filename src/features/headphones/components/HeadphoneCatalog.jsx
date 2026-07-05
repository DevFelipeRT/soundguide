import { createContext, useContext, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { getHeadphones, getTypes } from '../api.js'
import { ALL_TYPES, DEFAULT_SORT, SORT_OPTIONS, selectCatalog } from '../lib/catalog.js'
import { HeadphoneCard } from './HeadphoneCard.jsx'
import { HeadphoneDetail } from './HeadphoneDetail.jsx'

const HeadphoneCatalogContext = createContext(null)

function useHeadphoneCatalogContext(subcomponentName) {
  const context = useContext(HeadphoneCatalogContext)
  if (!context) {
    throw new Error(`${subcomponentName} must be rendered inside <HeadphoneCatalog>`)
  }
  return context
}

/**
 * Owns the headphones catalog's interactive state — active type filter,
 * active sort, and the currently open detail headphone — behind a compound
 * component: `Toolbar`, `Grid`, and `Detail` are independent subcomponents
 * that share this state through an internal Context instead of the caller
 * threading it between them. All catalog data-shaping (filtering, sorting)
 * is delegated to `selectCatalog`; this component holds no business logic
 * of its own (ARCHITECTURE.md section 4).
 *
 * State resets on every mount by design: `filterType`, `sortValue`, and
 * `selectedHeadphone` are local `useState`, so navigating away and back
 * always restores the defaults (requirements.md — filter/sort selections
 * are local to the current page visit, no persistence required).
 */
function HeadphoneCatalog({ children }) {
  const [headphones] = useState(() => getHeadphones())
  const [types] = useState(() => getTypes())
  const [filterType, setFilterType] = useState(ALL_TYPES)
  const [sortValue, setSortValue] = useState(DEFAULT_SORT)
  const [selectedHeadphone, setSelectedHeadphone] = useState(null)

  const visibleHeadphones = useMemo(
    () => selectCatalog(headphones, { type: filterType, sort: sortValue }),
    [headphones, filterType, sortValue]
  )

  const contextValue = {
    types,
    filterType,
    setFilterType,
    sortValue,
    setSortValue,
    visibleHeadphones,
    selectedHeadphone,
    setSelectedHeadphone,
  }

  return (
    <HeadphoneCatalogContext.Provider value={contextValue}>
      <div className="flex flex-col gap-6">{children}</div>
    </HeadphoneCatalogContext.Provider>
  );
}

/** Type filter + sort controls. Reads and writes the shared catalog state. */
function HeadphoneCatalogToolbar() {
  const { t } = useTranslation()
  const { types, filterType, setFilterType, sortValue, setSortValue } =
    useHeadphoneCatalogContext('HeadphoneCatalog.Toolbar')

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <label className="flex flex-1 flex-col gap-1.5 text-sm font-medium text-foreground sm:max-w-56">
        {t('headphones.filterLabel')}
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger aria-label={t('headphones.filterAriaLabel')}>
            <SelectValue placeholder={t('headphones.allTypes')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_TYPES}>{t('headphones.allTypes')}</SelectItem>
            {types.map((type) => (
              <SelectItem key={type.id} value={type.label}>
                {t(`headphones.types.${type.label}`, type.label)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </label>

      <label className="flex flex-1 flex-col gap-1.5 text-sm font-medium text-foreground sm:max-w-56">
        {t('headphones.sortLabel')}
        <Select value={sortValue} onValueChange={setSortValue}>
          <SelectTrigger aria-label={t('headphones.sortAriaLabel')}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {t(`headphones.sortOptions.${option.value}`, option.label)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </label>
    </div>
  );
}

/** Responsive card grid (or its empty state). Opens `Detail` via the shared state. */
function HeadphoneCatalogGrid() {
  const { t } = useTranslation()
  const { visibleHeadphones, setSelectedHeadphone } =
    useHeadphoneCatalogContext('HeadphoneCatalog.Grid')

  return (
    <div aria-live="polite">
      {visibleHeadphones.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border bg-muted/50 p-8 text-center text-sm text-muted-foreground">
          {t('headphones.emptyState')}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleHeadphones.map((headphone) => (
            <HeadphoneCard
              key={headphone.id}
              headphone={headphone}
              onSelect={setSelectedHeadphone} />
          ))}
        </div>
      )}
    </div>
  );
}

/** The single detail modal instance, controlled by the shared selection state. */
function HeadphoneCatalogDetail() {
  const { selectedHeadphone, setSelectedHeadphone } =
    useHeadphoneCatalogContext('HeadphoneCatalog.Detail')

  function handleOpenChange(open) {
    if (!open) {
      setSelectedHeadphone(null)
    }
  }

  return <HeadphoneDetail headphone={selectedHeadphone} onOpenChange={handleOpenChange} />;
}

HeadphoneCatalog.Toolbar = HeadphoneCatalogToolbar
HeadphoneCatalog.Grid = HeadphoneCatalogGrid
HeadphoneCatalog.Detail = HeadphoneCatalogDetail

export { HeadphoneCatalog }
