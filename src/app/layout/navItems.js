// Shared nav-link configuration consumed identically by AppLayout's desktop
// <nav> and by MobileNav's disclosure panel, so both render the same links
// and the same active-state rules. UI configuration, not domain data — see
// design.md's Entities and Data section. Exactly the four main pages per
// ARCHITECTURE.md section 6: no link to /guides/:slug, the catch-all, or the
// app shell itself. `labelKey` is an i18n key (see `src/lib/i18n/locales/`)
// rather than a literal string, resolved by each consumer via `t()`.
const navItems = [
  { to: '/', labelKey: 'nav.home', end: true },
  { to: '/headphones', labelKey: 'nav.headphones' },
  { to: '/guides', labelKey: 'nav.guides' },
  { to: '/contact', labelKey: 'nav.contact' },
]

export default navItems
