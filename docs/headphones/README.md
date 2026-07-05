# Headphones

The Headphones feature owns SoundGuide's headphone catalog: the reviewed products
themselves, and the browsing experience that lets a visitor filter by type, sort by
price or rating, and open a full review without leaving the page. It is the first
feature in the tree to ship real product data — the simulated API every later feature
(starting with Home's highlighted headphones) will read from instead of its own copy.

## Layers

| Layer | File | Contents |
|-------|------|---------|
| data | [DATA.md](DATA.md) | The Headphone and Headphone Type entities and their data files |
| logic | [LOGIC.md](LOGIC.md) | The simulated-API client and the filter/sort/price-format operations |
| ui | [UI.md](UI.md) | `HeadphoneCard`, `HeadphoneCatalog`, `HeadphoneDetail` |
| integration | [INTEGRATION.md](INTEGRATION.md) | The `/headphones` page and its SEO |
