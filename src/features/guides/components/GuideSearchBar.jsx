import { useTranslation } from 'react-i18next'

import { Input } from '@/components/ui/input'

/**
 * Controlled search input built on design-foundation's `input` primitive.
 * Fully controlled — `value`/`onChange` are lifted to the caller (`Guides.jsx`
 * owns the query state, per design.md's state-placement decision); this
 * component holds no internal query state and fires on every keystroke with
 * no debounce, so the catalog grid updates instantly as the visitor types.
 *
 * @param {object} props
 * @param {string} props.value - Current search query (controlled).
 * @param {(nextValue: string) => void} props.onChange - Called with the raw input value on every keystroke.
 */
function GuideSearchBar({ value, onChange }) {
  const { t } = useTranslation()

  function handleChange(event) {
    onChange(event.target.value)
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="guide-search" className="text-sm font-medium text-foreground">
        {t('guides.searchLabel')}
      </label>
      <Input
        id="guide-search"
        type="search"
        value={value}
        onChange={handleChange}
        placeholder={t('guides.searchPlaceholder')} />
    </div>
  );
}

export { GuideSearchBar }
