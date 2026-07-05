# UI: App Shell

## Components

| Component | Renders | Key props | Placement rationale |
|-----------|---------|-----------|---------------------|
| `AppLayout` | Header (brand + desktop nav + `MobileNav`), routed `<Outlet>` inside `<main>`, static footer | — | App-owned layout, not `components/`, since it is application shell per ARCHITECTURE.md §5 ("`app/` — base layout, header, navigation menu, footer") |
| `MobileNav` | Icon toggle button + disclosure panel of `NavLink`s, `lg:hidden` | — (reads `navItems` directly) | Lives under `src/app/layout/`, not `components/`, because the nav menu is app-owned domain per ARCHITECTURE.md §5; not extracted to a shared primitive since design-foundation scaffolded no `Sheet`/off-canvas component and a plain disclosure fully satisfies the accessibility requirement without a focus trap |
| `NotFoundState` | Centered heading + description + caller-supplied action node | `title`, `description`, `action` | Generic (`components/`) — free of routing coupling so both the catch-all `NotFound` page and the future `guides` feature's unresolved-slug branch can reuse it; `action` stays a `ReactNode` rather than a route string so this component never imports React Router |

`navItems.js` is a plain shared array (not a component) — see INTEGRATION.md's routing notes for
how it maps to ARCHITECTURE.md §6's four main routes.

## Hooks

| Hook | Returns | Notes |
|------|---------|-------|
| `useDocumentMeta({ title, description })` | nothing (side-effect only) | Sets `document.title` and creates-or-updates `<meta name="description">` in a single `useEffect`; imports nothing beyond `react`, satisfying the `hooks/` "imports nothing outside itself" rule. Chosen over `react-helmet-async` — the per-route need is a two-line effect, not enough to justify a new dependency (design.md Component Decision 2). |

## shadcn/ui Primitives Used

- `button` (`src/components/ui/button.jsx`) — reused as-is for `MobileNav`'s icon toggle
  (`variant="ghost" size="icon"`, `min-h-11 min-w-11` for the touch-target floor). No new
  primitive introduced.

## State Decisions

- `MobileNav`'s `isOpen` is local `useState`, not lifted to `AppLayout` or a shared hook — it is
  ephemeral UI state used at exactly one call site (design.md Component Decision 1). It closes on
  `Escape` (`keydown` listener while open) and on any route change (`useEffect` keyed on
  `location.pathname`), so the panel never lingers on the page the user just navigated to.
- Active-link indication is computed independently in `AppLayout` (horizontal nav: bottom-border
  indicator) and `MobileNav` (vertical panel: no indicator, color only) via each `NavLink`'s
  `className` callback — the two renderings are visually different enough (horizontal vs. vertical
  list) that a shared helper was not extracted; both read from the same `navItems.js` array so the
  link set and active-state *rule* (not the exact class string) stay identical.
