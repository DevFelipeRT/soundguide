# PRODUCT.md — SoundGuide

## 1. Introduction

**SoundGuide** is a responsive, content-driven website about headphones. It works as an informational portal offering buying guides, product reviews, recommendations, and a contact channel.

The site is a frontend-only application with no backend, authentication, or database. All content is rendered dynamically from local data, simulating consumption of an external API.

## 2. Motivation

Choosing a headphone is confusing for most consumers: there are many form factors, technical terms (drivers, impedance, ANC, codecs), and price ranges. SoundGuide addresses this by concentrating reviews and educational buying guidance in a single, easy-to-navigate place.

The project is also developed as an academic exercise. The exercise defines a minimum set of requirements (multiple pages, responsive layout, functional navigation, validated form, interactive effects, basic SEO), and SoundGuide is designed to meet and exceed them while staying close to how real-world frontend products are organized.

## 3. Objectives

- Deliver a responsive, interactive, and well-organized website about headphones.
- Help users understand headphone concepts and choose products through guides and reviews.
- Render all page content dynamically from data, keeping content separate from presentation.
- Satisfy every requirement of the academic exercise (see Requirements below).
- Provide a technical report documenting the decisions made.

## 4. Domain

The product domain is **headphone guidance content**, organized in two features: **Headphones** and **Guides**.

### 4.1 Headphones feature

Responsible for the headphone catalog and its reviews.

| Entity | Description |
| --- | --- |
| Headphone | The central entity of the catalog. Attributes: **name**, **type**, **description**, **rating**, **review**, **price**, and **image**. |
| Headphone Type | The classification of a headphone by physical form factor (in-ear, on-ear, over-ear). Used for filtering and sorting the catalog. |

### 4.2 Guides feature

Responsible for the educational content, organized as articles.

| Entity | Description |
| --- | --- |
| Guide | An educational article about choosing and understanding headphones. Attributes: **title**, **subtitle**, **slug** (URL-friendly identifier), **summary** (short text shown on the catalog card), **description** (introductory text of the article, also used as its SEO description), and **content** (the article body as an ordered list of content blocks). |
| Content Block | One unit of a guide's body: a section heading, paragraph, list, or highlight/tip. Articles are rendered block by block, keeping the content fully data-driven. |
| FAQ Item | A frequently asked question with its answer, shown in expandable form on the Guides page. |

The guide **title** is the search target of the catalog: users find guides by typing keywords that match words in the title.

### 4.3 Application-level content

Content that belongs to the site itself rather than to a feature:

| Entity | Description |
| --- | --- |
| Home Highlight | Featured content promoted on the home page (highlights, categories, calls to action). |
| Institutional Info | Information about the site itself (identity, purpose). |
| Contact Message | A message composed by the user in the contact form. Submission is simulated; no data is sent to a server. |

All content is treated as if it came from an external service: pages consume data, they do not embed fixed content.

## 5. Users and use cases

The target user is a consumer researching headphones before a purchase.

Primary use cases:

- Land on the home page, understand what SoundGuide offers, and navigate to the relevant section.
- Browse the headphone catalog, filter and sort it by type, price, and rating, and open the details of a specific headphone to read its full review.
- Browse the guide catalog, search guides by title keywords, and open a guide to read the full article.
- Find answers to common questions in the FAQ.
- Send a (simulated) message through the contact form and receive clear feedback.

## 6. Scope

**In scope**

- Four main navigable pages — Home, Headphones, Guides, Contact — plus a dynamic guide article page.
- Dynamic rendering of all content from local data.
- Headphone catalog with filtering and sorting.
- Guide catalog with keyword search over titles, leading to individual article pages.
- Contact form with client-side validation and visual feedback.
- Interactive elements (menu, filters, search, modal/details, accordion, visual effects).
- Responsive layout for mobile, tablet, and desktop.
- Basic SEO.

**Out of scope**

- Backend, database, or authentication.
- Real form submission or message persistence.
- User accounts, comments, or any user-generated content.
- E-commerce features (prices, checkout, affiliate links).

## 7. Pages

### 7.1 Home

The entry page. It presents the site's identity and purpose, highlights relevant content, and directs the user to the other pages.

- Presents the SoundGuide identity and proposal in a hero section.
- Shows featured content rendered from data: highlighted headphones, headphone types, and calls to action toward the guides.
- Directs the user to the Headphones and Guides pages.
- Includes an interactive visual effect on highlighted elements.

### 7.2 Headphones

The catalog page, powered by the **Headphones** feature. It displays the headphones as interactive cards and lets the user explore the catalog.

- Shows the headphone catalog as a responsive grid of interactive cards rendered from data.
- Each card presents the headphone's image, type, price, and rating, allowing quick comparison at a glance.
- Offers **filtering by type** and **sorting by type, price, and rating**, updating the grid instantly without page reload.
- Opens a detail view (modal or panel) for a selected headphone, showing its full description and review.
- Uses images with alternative text.

### 7.3 Guides

The guide catalog page, powered by the **Guides** feature. It is the entry point to the educational content.

- Shows the guide catalog as a responsive grid of cards rendered from data, each presenting the guide's title, subtitle, and summary.
- Offers a simple **search bar** that filters the catalog by keywords matched against guide titles, case- and accent-insensitive, updating the results instantly without page reload.
- Shows a clear empty state when no guide matches the search.
- Each card leads to that guide's article page.
- Answers frequently asked questions in an expandable accordion at the end of the page.

### 7.4 Guide article

The reading page of a single guide, opened from the catalog (dynamic page, one per guide).

- Accessible through a friendly, guide-specific URL.
- Presents the guide's title, subtitle, and description, followed by the content blocks rendered in order (sections, paragraphs, lists, highlights).
- Covers headphone concepts (form factors, drivers, noise cancellation, connectivity, comfort, price ranges), connecting them to practical recommendations.
- Provides internal navigation between content blocks.
- Keeps a comfortable reading layout on all screen sizes.
- Offers a clear way back to the guide catalog.

### 7.5 Contact

A page with a form for sending a fictitious message.

- Lets the user compose a message with identification and content fields (no data is sent to a real server).
- Validates all fields before allowing submission: required fields, email format, and minimum lengths.
- Shows per-field error messages as the user interacts and a success message after valid submission.
- Remains fully usable on desktop and mobile.

## 8. Functional requirements

1. The site has four main navigable pages — Home, Headphones, Guides, Contact — plus a dynamic guide article page reached from the Guides catalog.
2. A main navigation menu gives access to the four main pages, with visual indication of the active page, without full page reloads.
3. All page content is rendered dynamically from local data simulating an API.
4. The Headphones page shows the catalog as interactive cards presenting each headphone's image, type, price, and rating.
5. The headphone catalog supports filtering by type and sorting by type, price, and rating, updating the results without page reload.
6. A selected headphone opens a detail view (modal or panel) with its full description and review.
7. The Guides page shows the guide catalog as cards presenting each guide's title, subtitle, and summary, each linking to that guide's article page.
8. The guide catalog has a search bar that filters guides by keywords matched against titles, updating the results without page reload and showing an empty state when nothing matches.
9. Each guide article page is reached through a friendly, guide-specific URL and renders the guide's description and content blocks dynamically.
10. The Guides page shows an FAQ accordion.
11. The contact form validates: required fields are filled, email has a valid format, and text fields respect a minimum length.
12. The contact form shows per-field error messages and a visual success confirmation; it never sends data to a real server.
13. The site includes at least two interactive effects (e.g., responsive menu, catalog filters, guide search, modal, accordion, form feedback, highlight effects).

## 9. Non-functional requirements

- **Responsiveness** — mobile-first layout that adapts to mobile, tablet, and desktop: adaptive menu, cards that reflow by screen size, comfortable text width, usable form on small screens, responsive images, adequate touch targets, and no horizontal overflow.
- **Basic SEO** — appropriate title and description per page, one main heading per page with correct heading hierarchy, semantic structure, images with alternative text, relevant textual content, friendly URLs, and clear internal links.
- **Accessibility** — accessible mobile navigation, accessible visual feedback, and reusable components built on accessible primitives.
- **Static hosting** — the product must work as a static site published on shared hosting, including direct access to internal routes.
- **Internationalization** — the full site (navigation, page copy, forms, and all guide/headphone/FAQ content) is available in English and Portuguese via a header-level language switcher; the choice persists across visits.

## 10. Exercise constraints

The academic exercise requires the project to be built with:

- **HTML** — page structure.
- **CSS** — styling and responsive layout.
- **JavaScript** — interactivity and form validation.
- **jQuery** — used at least punctually.

The chosen stack must produce a final result based on these four technologies. How each one is satisfied is defined in `ARCHITECTURE.md`.

## 11. Acceptance criteria

The product is considered complete when it:

- Has the four main pages plus the guide article page, with a functional menu and client-side navigation.
- Has a responsive layout on desktop, tablet, and mobile.
- Renders content dynamically from local data.
- Has a headphone catalog with interactive cards, filtering, sorting, and a detail view.
- Has a guide catalog with title keyword search leading to dynamically rendered article pages.
- Has a contact form with client-side validation, per-field errors, and success feedback.
- Has at least two interactive effects.
- Applies basic SEO as described above.
- Is built on HTML, CSS, and JavaScript, with punctual use of jQuery.
- Produces a working static build deployable to shared hosting.
- Is accompanied by a technical report with an explanation of the choices made and screenshots.

## 12. Deliverables

1. **The website** — the SoundGuide static application, ready for deploy.
2. **Technical report** — a document containing:
   - Introduction to the project and objective of the site.
   - Justification of the chosen theme.
   - Technologies used and architecture organization.
   - Explanation of the data approach (local data simulating an API).
   - Description of the pages, responsiveness, navigation menu, form validation, interactive effects, and basic SEO.
   - Challenges faced, screenshots of the final result, and conclusion.
