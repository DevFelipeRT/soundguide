# Guides

The Guides feature is SoundGuide's educational-content subsystem: a searchable catalog of
buying guides plus an FAQ, and the article reader for a single guide. It owns the Guide and
FAQ Item entities, their simulated-API data, the title-keyword search, and the components that
turn a Guide's typed content blocks into a readable article — everything a visitor needs to go
from "which headphones do I need?" to a specific recommendation, without leaving the site's
data-driven, no-backend model.

## Layers

| Layer | File | Contents |
|-------|------|---------|
| data | [DATA.md](DATA.md) | Guide and FAQ Item records — `guides.json`, `faqItems.json` |
| logic | [LOGIC.md](LOGIC.md) | `api.js` — the simulated API and the title-keyword search rule |
| ui | [UI.md](UI.md) | `GuideCard`, `GuideSearchBar`, `ArticleRenderer`, `FaqAccordion` |
| integration | [INTEGRATION.md](INTEGRATION.md) | `Guides.jsx`, `GuideArticle.jsx`, the jQuery in-article navigation |
