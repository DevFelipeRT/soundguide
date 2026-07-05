# Data: Headphones

## Entities

| Term | Definition |
|------|-----------|
| Headphone | The central catalog entity — a single real, currently-sold product, with its name, type, description, rating, review, price, and image. |
| Headphone Type | The classification used to filter and sort the catalog, by physical form factor (in-ear, on-ear, over-ear). |

## Data Files

| File | Entity | Records | Coverage rationale |
|------|--------|---------|--------------------|
| `src/features/headphones/data/types.json` | Headphone Type | 3 | One entry per physical form factor (in-ear, on-ear, over-ear) — the taxonomy the audiophile community actually uses, replacing the earlier illustrative set (over-ear, in-ear, wireless, gaming) that mixed form factor with connectivity/use-case. |
| `src/features/headphones/data/headphones.json` | Headphone | 12 | 4 real models per type, researched from audiophile/review sources (RTINGS, Head-Fi, SoundGuys, What Hi-Fi, ASR, r/headphones), spanning entry/mid/upper-mid/high-end price tiers per type. Prices span $20–$900 and ratings span 3.4–4.6; because these are real products, some prices/ratings tie across records (unlike the earlier synthetic dataset, which was hand-spread to avoid ties) — sorting remains stable and every sort option still produces a visibly different order. |

## Field Notes

| Field | Constraint | Why |
|-------|-----------|-----|
| `name` | Real brand + model string (e.g. `"Sony WH-1000XM5"`) | Added beyond PRODUCT.md §4.1's original attribute list once the catalog moved from generic placeholder copy to real, named products — a real product needs a name to be identifiable. Mapped to `Card`'s `title` slot; the type label moved to `Card`'s `badge` slot. |
| `type` | Must equal a `label` in `types.json` exactly (string equality, no id lookup) | Component Decision "Type modeling" in design.md: the filter select uses the label directly as its option value, so filtering stays a direct `h.type === value` comparison with no join table. |
| `price` | Plain number, no currency symbol or formatting | Requirements forbid storing a formatted value; `formatPrice` (logic layer) is the single place that turns it into `"$199"` at render time. Approximate current USD street price per model, as of the research date. |
| `rating` | 0–5, one decimal | Standard star-rating convention (requirements.md); normalized from each model's aggregated review-source consensus (e.g. a 10-point RTINGS-style score halved), not an arbitrarily hand-spread value. |
| `review` / `review_pt` | Original synthesis, not a verbatim quote | Written to summarize the consensus across multiple audiophile sources per model, to avoid reproducing any single reviewer's copyrighted text. |
| `image` | Direct URL to a real product photo (manufacturer press page or a major retailer/review site, e.g. RTINGS) | Replaces the earlier `picsum.photos` seeded placeholder now that real products are named. Each URL was verified (`curl -I`/content-type check) to return `200` with an `image/*` type before being committed. Still a hotlinked external dependency rather than a `public/`-bundled asset — see the updated security note in `.agents/context/security_headphones_20260704.md`. |
| Content language | English (canonical) + Portuguese (`_pt` fields) | Populated by the later `i18n` feature (`src/lib/localize.js`); English remains canonical per the original feature decision, with `_pt` siblings resolved at render time. |
