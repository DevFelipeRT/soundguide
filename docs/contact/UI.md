# UI: Contact

## Components

| Component | Renders | Key props | Placement rationale |
|-----------|---------|-----------|---------------------|
| `ContactForm` | The three-field form, submit button, and the always-mounted inline success region | `formRef`, `nameRef`/`emailRef`/`messageRef`, `successRef`, `onSubmitResult` | Lives in `src/app/contact/components/`, not `src/components/`, because it is domain-aware (Contact Message fields) app-level content, mirroring how app-shell grouped its own app-owned artifacts (design.md Component Decision 1) |

## shadcn/ui Primitives Used

- `FormField` (design-foundation, `src/components/FormField.jsx`) — one per field, passing
  `label`, `required`, and the computed `error` string.
- `Input` / `Textarea` — controlled field values; `ContactForm` attaches the `nameRef`/
  `emailRef`/`messageRef` handed down from `Contact.jsx` directly (`ref={xRef}`, the same
  pattern used for `formRef`/`successRef` — no ref is mutated by hand) so the integration
  layer's jQuery effect can scroll to the errored field.
- `Button` — submit control, default (non-`icon`) size, inheriting the ≥44px touch target
  app-shell already established.
- `Alert` / `AlertTitle` / `AlertDescription` — the success confirmation, rendered only when
  `submitStatus === "success"`, always inside the stable `successRef` wrapper.

## State Decisions

All form state (`values`, `errors`, `touched`, `submitStatus`) lives inside `ContactForm`, not
lifted to `Contact.jsx` — the page only needs the *outcome* of a submit (`status` and, when
invalid, `firstErrorField`), reported via `onSubmitResult`. This keeps validation and rendering
decisions in one place while letting the integration layer own only the DOM refs and the jQuery
effect it triggers, per design.md's Sequence. Live error-clearing (requirements.md AC) works by
re-running `validateField` on `onChange` once a field is `touched`, and on every `onBlur`.

`ContactForm` also calls `useFeedback().notify(...)` on success as a secondary, independent
toast — this is deliberately not the surface jQuery highlights (see INTEGRATION.md).
