# UI: Design Foundation

## Components

| Component | Renders | Key props | Placement rationale |
|-----------|---------|-----------|---------------------|
| `Card` | Compound component: root owns the surface + interactive/link behavior; `.Media`, `.Body`, `.Header`, `.Title`, `.Rating`, `.Description`, `.Content`, `.Price` are composed slots | `href`, `onClick`, `className` (root); subcomponents take slot-specific props (`src`/`alt`/`badge` on `.Media`, `value` on `.Rating`) | Generic — both `headphones` and `guides` compose it, mapping their own entity fields onto whichever slots they need and omitting the rest (e.g. `GuideCard` renders no `.Media`/`.Rating`); no entity name appears anywhere in its API |
| `Section` | Page-section wrapper: heading, padding/background variant, max-width, optional responsive grid | `heading`, `padding`, `background`, `maxWidth`, `columns` | Owns section-level layout so pages stay pure composition; `columns` is a numeric/`"auto"` hint, not entity-aware. Kept as flat props (not compound) — `padding`/`background`/`maxWidth`/`columns` are variant enums and `heading`/`description` are plain text, not the boolean-flag-explosion or coordinated-state cases that justify a compound API |
| `HighlightBlock` | Compound component: root owns surface/alignment/variant; `.Media`, `.Icon`, `.Title`, `.Description`, `.Action` are composed slots | `align`, `variant`, `className` (root) | Renders a Home Highlight or a guide `highlight` content block equally; `.Action`'s children are always a caller-supplied node, never a route literal, keeping it domain-free. `.Media`/`.Icon` are mutually exclusive by construction — the caller renders whichever one it has, rather than the component guessing precedence between an `image` and an `icon` prop |
| `FormField` | Compound component: root shares field-identity state (`fieldId`, `messageId`, `error`, `hint`, `required`) via an internal Context; `.Label`, `.Control`, `.Message` are composed slots | `htmlFor`, `error`, `required`, `hint`, `className` (root) | Owns no validation rules — `error` is a string `contact` computes. `.Control` clones its single child to wire `id`/`aria-invalid`/`aria-describedby`/`required` from the shared context, so the field control itself never needs to know its own field id |
| `FeedbackMessage` | One presentational toast | `variant`, `title`, `message`, `action`, `onDismiss` | Site-wide and React-owned; lives in `components/` (not a feature) because it carries no domain data |
| `FeedbackContext` / `FeedbackProvider` | Toast queue + auto-dismiss timers + viewport | — | Co-located with `FeedbackMessage` under `src/components/feedback/` rather than in `src/hooks/`, because the provider must *render* `FeedbackMessage` and `hooks/` may not import from `components/` (ARCHITECTURE.md dependency rule) |
| `useFeedback` | Hook: `{ notify(options), dismiss(id) }` | — | Same rationale as above — colocated with the context it wraps, not in `src/hooks/`, since it is inseparable from the `components/feedback/` module it belongs to |

## shadcn/ui Primitives Used

- `dialog` — `@base-ui/react/dialog` parts (Root, Trigger, Portal, Backdrop, Viewport, Popup,
  Title, Description, Close), for the future `headphones` detail view.
- `accordion` — `@base-ui/react/accordion` parts (Root, Item, Header, Trigger, Panel), for the
  future `guides` FAQ.
- `input` / `textarea` — plain styled `forwardRef` native elements (no compositional part
  needed), for the future `contact` fields and `guides` search bar.
- `select` — `@base-ui/react/select` parts (Root, Trigger, Value, Icon, Portal, Backdrop,
  Positioner, Popup, List, Item, ItemText, ItemIndicator, Group, GroupLabel), for the future
  `headphones` sort/filter controls.
- `alert` — CVA `variant` (`default | success | warning | info | destructive`), the visual base
  reused by `FeedbackMessage` and the future `contact` confirmation.

All six follow `button.jsx`'s existing pattern: compose classes with `cn()`, base-nova/JSX,
consumed only via `@/components/ui`.

## State Decisions

- The toast queue (list of active `FeedbackMessage` items, auto-dismiss timers) lives in
  `FeedbackProvider`, not in `useFeedback` or in each caller — so any feature can call
  `notify()` without tracking dismissal itself. App-shell mounting `FeedbackProvider` at the root
  is out of scope for this feature.
- `Card`'s interactive/link behavior branches on which of `href`/`onClick` is supplied (`href`
  renders an anchor; `onClick` alone renders a keyboard-operable `role="button"` div) so callers
  never need a wrapper element to make a card clickable or navigable.
- `Card` and `HighlightBlock` are compound components *without* an internal Context: each
  subcomponent (`.Media`, `.Title`, `.Rating`, ...) is a self-contained styled fragment that only
  needs its own props — there is no state shared *between* slots, so there is nothing for a
  Context to carry. `FormField` is the one case here with real shared state (`fieldId`,
  `messageId`, `error`, `hint`, `required` all need to reach `.Label`, `.Control`, and `.Message`
  without the caller repeating them at each subcomponent), so it uses `FormFieldContext`
  internally. Each of its subcomponents calls a `useFormFieldContext` guard that throws if
  rendered outside `<FormField>`, matching `HeadphoneCatalog`'s and `GuideCatalog`'s pattern
  (`docs/headphones/UI.md`, `docs/guides/UI.md`).

## Token Baseline

`src/index.css` retunes `--primary`/`--primary-foreground`/`--ring` to an electric-violet hue
(OKLCH hue ~293, aligning with the existing `--brand-accent`) for both light and dark, and adds
`--success`/`--warning`/`--info` tokens (plus `-foreground` pairs) mapped through `@theme inline`
as `--color-success`/`--color-warning`/`--color-info` so `alert` and `FeedbackMessage` variants
draw from tokens rather than ad hoc hex values. The neutral scale, `--radius` scale, and the
Geist Variable typography wiring are unchanged.

## Known Advisories

_(none — see Changelog below for the resolved `Card` price-formatting advisory this section used
to list)_

## Changelog

- **Compound-component pass**: `Card`, `HighlightBlock`, and `FormField` converted from flat-prop
  APIs to compound components with slot subcomponents (see Components table above). As part of
  this, `Card`'s `price` slot (`Card.Price`) dropped the hardcoded `pt-BR`/`BRL`
  `toLocaleString` formatting previously listed here as a locale assumption baked into an
  otherwise domain-agnostic component — `Card.Price` now renders pre-formatted `children`, so
  each feature owns its own currency/locale convention (`headphones` already did this in practice
  via `formatPrice` + the generic content slot; this just makes it the primitive's actual
  contract instead of a workaround). Also fixed two latent bugs found while rewriting `Card`: a
  `h-f` Tailwind typo (meant `h-full`) and a `classname` (lowercase) prop passed at one
  `HighlightBlock` call site in `CategoryHighlights.jsx` that never matched the component's actual
  `className` prop, so that call's sizing classes were silently dropped.
