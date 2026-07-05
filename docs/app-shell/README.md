# App Shell

App Shell is the persistent frame every SoundGuide page renders inside: the client-side router,
the header with its responsive navigation menu, the footer, per-route SEO, the once-at-the-root
toast provider mount, and a shared not-found rendering pattern. It introduces no product entities,
no JSON, and no business logic — its job is to give the future `home`, `headphones`, `guides`, and
`contact` features a stable, token-styled container to compose their content into.

## Layers

| Layer | File | Contents |
|-------|------|---------|
| ui | [UI.md](UI.md) | `AppLayout`, `MobileNav`, `navItems`, `useDocumentMeta`, `NotFoundState` |
| integration | [INTEGRATION.md](INTEGRATION.md) | Six routed pages, router verification, `FeedbackProvider` mount, static-hosting fallback |
