# ARCHITECTURE.md — SoundGuide

## 1. Overview

SoundGuide is a static frontend SPA. There is no backend: all content comes from local JSON files treated as a simulated API. The production artifact is a static build deployed to shared hosting.

The academic exercise requires the project to be built with **HTML, CSS, JavaScript, and jQuery** (see `PRODUCT.md`, Exercise constraints). The modern stack satisfies each of these:

| Required technology | How the stack satisfies it |
| --- | --- |
| HTML | JSX compiles to HTML; the static build output is plain HTML served to the browser. Semantic markup is written directly in the components. |
| CSS | Tailwind CSS generates the stylesheet; the build output is plain CSS. Custom CSS is used for global adjustments and animations. |
| JavaScript | React, the form validation, and all interactivity are JavaScript; the build output is plain JavaScript bundles. |
| jQuery | Used punctually in isolated interactions, as detailed in section 5. |

The final artifact deployed to shared hosting is therefore composed exclusively of HTML, CSS, and JavaScript files.

## 2. Stack

| Technology | Role |
| --- | --- |
| React | UI construction and componentization. |
| Vite | Development environment and static build generation. |
| Tailwind CSS | Responsive styling (mobile-first). |
| shadcn/ui | Accessible, reusable base components. |
| React Router | Client-side navigation between pages. |
| jQuery | Punctual interactions only, required by the exercise. |
| Local JSON | Simulated API data source. |
| Shared hosting | Static publication target. |

**Justification.** React provides componentization and interface control; Vite gives a light dev environment and static builds; Tailwind enables fast, responsive styling; shadcn/ui supplies accessible reusable components; React Router enables navigation without full reloads. jQuery is confined to isolated spots so it satisfies the exercise requirement without touching the core architecture. Local JSON simulates a dynamic application without requiring a backend, keeping the project deployable to shared hosting.

## 3. Project structure

The source code is organized in four main folders, each one a layer with explicit dependency rules:

```
src/
  app/          Application shell: routing, navigation menu, layouts, pages
  lib/          Shared, self-contained functionality (utils, helpers, constants)
  hooks/        Shared React hooks (part of the same shared layer as lib/)
  components/   Site UI: shadcn/ui primitives and generic visual components
  features/     Main product logic, one folder per feature
    headphones/
    guides/
```

`lib/` and `hooks/` follow the shadcn/ui aliases (`@/lib`, `@/hooks`); together they form the
shared layer (called `common` in earlier drafts of this document).

### Layer responsibilities

- **`app/`** — the application shell. Owns routing (React Router), the navigation menu, layouts, and the pages: Home, Headphones, Guides, Guide Article, Contact. Pages compose features and components into screens; they hold no business logic of their own.
- **`lib/` + `hooks/`** — shared functionality, usually self-contained: utilities, formatting helpers, generic hooks, constants. It implements nothing specific to the product domain.
- **`components/`** — the site's UI vocabulary: shadcn/ui base components and generic visual components (cards, sections, buttons, feedback, form fields). Purely presentational; no domain knowledge.
- **`features/`** — the main logic of the product, one folder per feature. Each feature owns its domain types, its simulated-API data, its data-access logic, and its feature-specific components.

### Dependency rules

| Layer | May depend on | Available to |
| --- | --- | --- |
| `app/` | any layer | — (entry point) |
| `features/` | `lib/`, `hooks/`, `components/` | `app/` (pages) |
| `components/` | `lib/`, `hooks/` | `app/`, `features/` |
| `lib/`, `hooks/` | nothing | all layers |

Dependencies flow strictly downward: `app → features → components → lib`. Features never import from other features or from `app/`; `components/` never imports from `features/`; `lib/` and `hooks/` import nothing outside themselves.

### Features

- **`features/headphones/`** — owns the headphone catalog: the Headphone entity (type, description, rating, review, price, image), the catalog data, the filtering and sorting logic (by type, price, and rating), the interactive headphone card, and the detail view (modal/panel) with the full review. Consumed by the Headphones page and by the Home page (highlighted headphones).
- **`features/guides/`** — owns the educational content: the Guide entity (title, subtitle, slug, summary, description, content blocks) and the FAQ items, their data, the data-access functions (list guides, find guide by slug, search by title), the title-keyword search logic, the guide card, the search bar, the article renderer (one component per content block type), and the FAQ accordion. Consumed by the Guides page, the Guide Article page, and the Home page (calls to action toward the guides).

Application-level content (home highlights, institutional info, contact form auxiliary data) belongs to `app/`, since it is tied to specific pages rather than to a feature.

### Delivery layers (implementation order)

A feature is implemented in four sequential delivery layers, using these exact names:

| # | Delivery layer | Contains | Typical paths |
| --- | --- | --- | --- |
| 1 | `data` | JSON data files — the simulated API payloads — and their entity shape | `src/features/{feature}/data/*.json`, `src/app/data/*.json` |
| 2 | `logic` | Data-access modules (simulated API clients) and pure logic: filtering, sorting, search, validation | `src/features/{feature}/api.js`, `src/features/{feature}/lib/*.js`, `src/lib/*.js` |
| 3 | `ui` | React components: shadcn/ui primitives, generic visual components, feature components | `src/components/**`, `src/features/{feature}/components/*.jsx` |
| 4 | `integration` | Pages, routes, layouts, per-route SEO, and the jQuery enhancement points from section 5 | `src/app/**` |

Order: `data → logic → ui → integration`. A feature may leave layers empty (e.g., a pure UI-kit feature has no `data` or `logic` tasks). Logic modules are plain JavaScript: no React, no DOM, no jQuery. UI components receive all content via props. Integration files compose; they hold no business logic.

### Styling

Tailwind CSS complemented by shadcn/ui components across all layers. Custom CSS only for global adjustments, specific animations, or small visual details.

## 4. Data architecture

The application must behave as if it consumed a real API, even though the data lives in local JSON files.

Rules:

- Components must not depend on fixed content; they receive data via props and only render the interface.
- Each feature owns its JSON data and exposes it through its own data-access functions (a simulated API client); pages never read JSON files directly.
- Application-level page content (home, institutional, contact) is organized the same way inside `app/`.
- Data access is centralized per feature so the JSON source can later be swapped for a real API without touching components or pages.
- Catalog operations live in their features, not in pages or visual components: headphone filtering and sorting (by type, price, and rating) in `features/headphones/`; guide lookup by slug and title-keyword search in `features/guides/`.
- The guide search matches typed keywords against guide titles, case- and accent-insensitive (normalize both sides before comparing); every typed keyword must match for a guide to appear.

## 5. Componentization

Main components, by layer:

- **`app/`** — base layout, header, navigation menu, footer, contact form.
- **`components/`** — content card, page section, highlight block, reusable button, form field, feedback message, and the shadcn/ui primitives (dialog, accordion, inputs, etc.).
- **`features/headphones/`** — headphone card, catalog grid with filter/sort controls, headphone detail modal.
- **`features/guides/`** — guide card, guide search bar, article renderer with one component per content block type (section heading, paragraph, list, highlight), FAQ accordion.

All components receive their content by props so it can come from the JSON files. Recurring visual structure must never be duplicated inside pages — it is extracted to `components/` (generic) or to the owning feature (domain-specific).

### shadcn/ui usage

shadcn/ui is the base for accessible visual components: buttons, cards, dialog/modal, accordion, inputs, textarea, select, alerts, and navigation elements. Visual customization is done with Tailwind, keeping SoundGuide's own identity.

### Tailwind CSS usage

Tailwind handles responsiveness, spacing, typography, colors, grid/flexbox, visual states, mobile-first layout, component adjustments, and visual consistency across pages. The approach is mobile-first: small screens work first, then the layout expands to tablet and desktop.

### jQuery usage

jQuery is used only in isolated parts of the application to satisfy the exercise requirement. It is never responsible for the main interface structure or global state. It only touches things React does not track: scroll position, transient CSS classes, and decorative animations on stable elements.

Defined usage points:

1. **Contact form — post-validation visual feedback** (satisfies the exercise's "jQuery in the form" requirement). Validation logic (rules, per-field errors, success state) is plain JavaScript inside React; jQuery runs *after* validation as a purely visual layer:
   - Shake/highlight animation on the form container when submission is invalid.
   - Animated scroll to the first field with an error.
   - Temporary highlight (transient CSS class) on the success message.
2. **Guide article — internal navigation**: animated smooth scroll when navigating between content blocks, and optionally a back-to-top button that appears on scroll.

Places where jQuery must **not** be used:

- Form validation logic or controlled input values — owned by React state.
- Showing/hiding error or success messages — rendered from React state; jQuery may only animate elements React already rendered.
- Modal and accordion behavior — owned by shadcn/ui (Radix).
- Catalog filtering/sorting and guide search — list re-rendering is React's job.

**Rule:** jQuery must never directly mutate elements whose content or presence depends on React state, and must only animate stable containers React will not unmount mid-animation.

## 6. Navigation and routing

Navigation uses React Router: client-side transitions without full reloads, visual indication of the active route, and a menu that is horizontal on desktop and adapts to an accessible mobile version on small screens.

Routes:

| Route | Page |
| --- | --- |
| `/` | Home |
| `/headphones` | Headphones catalog |
| `/guides` | Guide catalog |
| `/guides/:slug` | Guide article (dynamic, resolved by the guide's slug) |
| `/contact` | Contact |

The menu links the four main pages; article pages are reached from the guide catalog (and from home calls to action). The slug-based article route provides the friendly URLs required by the SEO guidelines. If a slug does not match any guide, the page shows a not-found state with a link back to the catalog.

Because the site is deployed to shared hosting, the routing strategy must handle direct access to internal routes: configure a fallback to the application's entry file, or — if the host does not allow fallback configuration — adjust the routing strategy (e.g., hash-based routing) to avoid errors when refreshing an internal route.

## 7. Form validation

Validation runs entirely on the frontend, implemented in JavaScript inside the React application:

- Required fields must not be empty; email must have a valid format; text fields must respect a minimum length.
- Errors are reported per field; a visual success confirmation is shown after valid submission.
- No data is sent to a real server.
- jQuery provides the post-validation visual feedback (shake on invalid submit, scroll to first error, success highlight), following the usage points defined in section 5 — it never implements the validation itself.

## 8. SEO implementation

Even as a SPA, the application applies basic SEO within the exercise's scope: per-route title and description, a single main heading per page with correct hierarchy, semantic HTML structure, alternative text on images, friendly URLs, and clear internal links. The optimization targets academic purposes and basic content-structuring good practices.

## 9. Build and deploy

- The production artifact is a static build generated by Vite.
- The build output folder is uploaded to the shared hosting.
- The server must serve the application's entry file, and all build assets must be uploaded with it.
- Internal React Router routes must work when accessed directly (see section 6).
- No backend, database, or authentication is required.
