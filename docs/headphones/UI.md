# UI: Headphones

## Components

| Component | Renders | Key props | Placement rationale |
|-----------|---------|-----------|----------------------|
| `HeadphoneCard` | A single catalog card (image, type, description, rating, price) | `headphone`, `onSelect` | — |
| `HeadphoneCatalog` | Compound component: the provider owns catalog state; `.Toolbar`, `.Grid`, and `.Detail` render the filter/sort controls, the responsive card grid or its empty state, and the detail modal respectively | `children` (root); subcomponents take no props | Owns all interactive catalog state itself (see State Decisions) rather than the page, since it is the single interactive unit on the route. `Headphones.jsx` composes `<HeadphoneCatalog><HeadphoneCatalog.Toolbar /><HeadphoneCatalog.Grid /><HeadphoneCatalog.Detail /></HeadphoneCatalog>` — the three subcomponents share state through an internal Context rather than the page threading it between them. |
| `HeadphoneDetail` | The full-review modal for the selected headphone | `headphone`, `onOpenChange` | — |

## shadcn/ui Primitives Used

- `dialog.jsx` (`Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose`) — the detail modal, with no custom open/close logic beyond the `headphone !== null` check.
- `select.jsx` (`Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`) — both the type filter and the sort control.
- `button.jsx` (`Button`) — the dialog's close control, rendered through `DialogClose`'s `render` prop (Base UI's slot-forwarding pattern, not `asChild`).
- `Card` (generic, `src/components/`) — the card's visual shell; see the price note below.

## State Decisions

All interaction state (`filterType`, `sortValue`, `selectedHeadphone`) lives in `HeadphoneCatalog`'s provider, exposed to `.Toolbar`/`.Grid`/`.Detail` through an internal `HeadphoneCatalogContext` — not the page, and not threaded as props between the three subcomponents. This keeps `Headphones.jsx` pure composition and gives the "reset filter/sort on every mount" requirement for free, since remounting the catalog naturally resets its `useState`. A single `HeadphoneDetail` instance is controlled by `selectedHeadphone` (open when non-null) rather than one dialog per card, so only one modal subtree ever exists in the DOM. Each subcomponent calls a `useHeadphoneCatalogContext` guard that throws if rendered outside `<HeadphoneCatalog>`, so a misuse fails immediately rather than reading `undefined`.

**Price rendering deviation from the initial design sketch:** the real `Card` component renders its `price` slot only when given a `number`, and formats that number itself in `pt-BR`/BRL — a different convention than this feature's `formatPrice` (USD, no decimals). Passing `formatPrice`'s string output to `Card`'s `price` prop would silently not render (the `typeof price === "number"` guard would fail). `HeadphoneCard` instead renders `formatPrice(headphone.price)` through `Card`'s `children` slot, keeping this feature's own price format as the only one ever displayed. This resolves the "Card price/rating prop expectations" item design.md flagged as an Open Question, without changing `formatPrice` itself or `Card`.

`HeadphoneCard` also passes `headphone.description` into `Card`'s `subtitle` slot — the entity's `description` field is documented in design.md as "shown on the card area," and `Card` already exposes a slot for exactly this purpose.
