# Design Foundation

Design Foundation is the shared UI vocabulary and cross-cutting infrastructure that every
other SoundGuide feature (`app-shell`, `headphones`, `guides`, `contact`, `home`) builds on. It
introduces no product entities and no pages: only the visual token baseline, the shadcn/ui
primitives, a handful of domain-agnostic components, a site-wide toast mechanism, and the one
pure string-matching utility the guides feature will reuse for title search. Nothing here reads
JSON, nothing here imports from `features/` or `app/`.

## Layers

| Layer | File | Contents |
|-------|------|---------|
| logic | [LOGIC.md](LOGIC.md) | `normalizeForSearch`/`matchesAllKeywords` string utility for guide title search |
| ui | [UI.md](UI.md) | Token baseline, six shadcn/ui primitives, five generic components, the feedback/toast mechanism |
