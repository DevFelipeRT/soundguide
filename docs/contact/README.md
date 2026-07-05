# Contact

Contact turns app-shell's placeholder `/contact` route into a working, client-side-validated
form for the Contact Message entity (PRODUCT.md §4.3): a visitor composes `name`, `email`, and
`message`, gets live per-field feedback, and sees a success confirmation — with no data ever
leaving the browser. It is application-level content tied to one page, not a `features/`
feature, so it lives under `src/app/contact/` (ARCHITECTURE.md §3). Its one job beyond the form
itself is to host the exercise's contact-form jQuery requirement as a strictly post-validation
visual layer, never as validation or show/hide logic.

## Layers

| Layer | File | Contents |
|-------|------|---------|
| logic | [LOGIC.md](LOGIC.md) | Pure validation rules and thresholds for `name`/`email`/`message` |
| ui | [UI.md](UI.md) | `ContactForm` — form state, per-field errors, the stable success region |
| integration | [INTEGRATION.md](INTEGRATION.md) | `Contact.jsx` page, the `/contact` route, and the jQuery post-validation effect |
