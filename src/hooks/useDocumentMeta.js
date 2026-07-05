import { useEffect } from 'react'

/**
 * Sets the document title and the `<meta name="description">` tag for the
 * currently mounted route. Generic and domain-agnostic — imports only
 * browser DOM APIs, nothing from `components/`, `features/`, or `app/`
 * (design.md Component Decision 2). Each page calls this once with its own
 * literal title/description strings; no head-management library is used.
 *
 * @param {object} options
 * @param {string} options.title
 * @param {string} options.description
 */
function useDocumentMeta({ title, description }) {
  useEffect(() => {
    if (title) {
      document.title = title
    }

    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', 'description')
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', description)
    }
  }, [title, description])
}

export { useDocumentMeta }
