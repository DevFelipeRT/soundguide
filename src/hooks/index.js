// Barrel for `src/hooks/`, the conventional home for shared, domain-agnostic
// React hooks, reached via the `@/hooks` alias.
//
// Convention for future authors: a hook placed in this directory must be
// generic (no knowledge of Headphone/Guide/FAQ/Home-Highlight or any other
// product entity), import only from `lib/`/`hooks/` (never from
// `components/`, `features/`, or `app/`), and be re-exported below as
// `export { useX } from "./useX.js"` once added.
//
// No concrete hook is in scope for the design-foundation feature; this file
// establishes the convention so a later feature (e.g. a debounced guide
// search) has a wired, conventional place to add one.

export { useDocumentMeta } from './useDocumentMeta.js'
