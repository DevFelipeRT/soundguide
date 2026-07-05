# Integration: Contact

## Pages & Routes

| Route | Page | Composes | SEO title / description |
|-------|------|----------|-------------------------|
| `/contact` | `Contact.jsx` | `ContactForm` | "Contact — SoundGuide" / "Send SoundGuide a message — this form validates your input on the client and never contacts a server." |

`Contact.jsx` is app-shell's pre-existing route container, modified in place — the route path
and `AppLayout` mount are untouched.

## jQuery Usage Points

| Where | What it does | Why it is safe |
|-------|--------------|----------------|
| `src/app/pages/Contact.jsx`, `useEffect` keyed on `[attempt]` | On an invalid submit: adds `shake` to `formRef`'s `<form>` node (removed after 500ms) and animates a scroll to the errored field's ref (`nameRef`/`emailRef`/`messageRef`, looked up by `firstErrorField`). On a successful submit: adds `highlight-flash` to `successRef`'s wrapper `<div>` (removed after 1200ms) | All targets (`formRef`, the per-field refs, `successRef`) are stable, always-mounted nodes React never unmounts mid-animation. jQuery only toggles classes and scrolls — it never sets an input value, never decides whether an error/success message renders (React does, from `submitStatus`/`errors` state), and never touches the `FeedbackMessage` toast. The effect captures each ref's `.current` into a local variable once per run and uses those same variables in its cleanup (avoiding a stale-vs-changed-ref race), clearing the pending timeout and removing both classes before the next run and on unmount. |

## Timer-Race Resolution (design.md Component Decision 4)

The success confirmation jQuery highlights is the **inline `successRef` wrapper inside
`ContactForm`**, not the `FeedbackMessage` toast raised via `useFeedback().notify(...)`. The
toast is a secondary, independent notification whose queue and auto-dismiss timer belong entirely
to `FeedbackProvider` (`src/components/feedback/FeedbackContext.jsx`) — jQuery never references
it. Routing the highlight through the toast instead would have raced jQuery's own cleanup timer
against `FeedbackProvider`'s unmount timer on the same node. Because `successRef`'s wrapper is
always mounted (only its *content* is conditional on `submitStatus`), jQuery and the toast
operate on fully disjoint DOM — there is no timer to reconcile.

## Fallbacks

No dynamic route parameter and no not-found state apply to this page (a single static route).
Direct access to `/contact` is covered by app-shell's static-hosting SPA fallback.
