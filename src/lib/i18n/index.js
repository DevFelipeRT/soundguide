// i18next setup: two supported languages (English, Portuguese), detected
// from localStorage first, then the browser, falling back to English.
// Imported once, for its side effect, before the app renders (design.md
// Component Decision 1). UI-chrome copy lives in the two resource bundles
// below; site content (guide/headphone/FAQ text) is translated separately,
// as `_pt` sibling fields on the JSON records themselves, resolved by
// `src/lib/localize.js` — not through this bundle.

import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import en from './locales/en.json'
import pt from './locales/pt.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      pt: { translation: pt },
    },
    supportedLngs: ['en', 'pt'],
    fallbackLng: 'en',
    load: 'languageOnly',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'soundguide-lang',
    },
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
