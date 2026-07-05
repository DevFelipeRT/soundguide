import { useTranslation } from 'react-i18next'

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const LANGUAGES = [
  { code: 'en', label: 'EN', ariaLabelKey: 'languageSwitcher.switchToEnglish' },
  { code: 'pt', label: 'PT', ariaLabelKey: 'languageSwitcher.switchToPortuguese' },
]

/**
 * App-wide EN/PT toggle built on design-foundation's `toggle-group` primitive
 * — the correct primitive for "exactly one of a small fixed set is active"
 * (rather than two independently-styled buttons with hand-synced
 * `aria-pressed`). Sized to mirror `MobileNav`'s icon-button touch target
 * (`min-h-11 min-w-11`) at every breakpoint. Mounted once in `AppLayout`'s
 * header, visible at all screen sizes. `i18n.changeLanguage` updates every
 * `useTranslation()`-subscribed component immediately; no reload, no
 * re-fetch of any feature's data.
 */
function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const activeLanguage = i18n.language?.startsWith('pt') ? 'pt' : 'en'

  function handleValueChange(value) {
    // Single-select: ignore the deselect-to-empty case so a language is
    // always active — this is a toggle between two states, never "none".
    if (value.length > 0) {
      i18n.changeLanguage(value[0])
    }
  }

  return (
    <ToggleGroup
      value={[activeLanguage]}
      onValueChange={handleValueChange}
      aria-label={t('languageSwitcher.groupLabel')}>
      {LANGUAGES.map(({ code, label, ariaLabelKey }) => (
        <ToggleGroupItem
          key={code}
          value={code}
          variant="outline"
          className="min-h-11 min-w-11 px-2 text-xs font-semibold"
          aria-label={t(ariaLabelKey)}>
          {label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export { LanguageSwitcher }
