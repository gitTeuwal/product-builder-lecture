# CH LAB Architecture

## 1. Architecture summary

CH LAB uses a static-first architecture with Cloudflare Workers static assets.

The browser serves the UI and performs calculations. Cloudflare Workers handles:

- Clean URL routing
- Permanent redirects
- Static asset fetching
- Custom 404 responses
- Security headers

The current system does not require a database or server-side application.

## 2. Source layout

- `packages/content/<content>/pages/*.html`: content-specific source pages
- `packages/content/<content>/pages.mjs`: content-specific page-to-output mapping
- `packages/content/<content>/routes.mjs`: content-specific clean URL and redirect mapping
- `packages/content/pages.mjs`: aggregated page-to-output mapping
- `packages/content/routes.mjs`: aggregated clean URL and redirect mappings
- `packages/templates/header.mjs`: shared header variants
- `packages/templates/footer.mjs`: shared footer variants
- `packages/templates/layout.mjs`: common document layout
- `scripts/build.mjs`: static HTML build
- `dist/`: generated deployable assets
- `index.html`: generated CH LAB home page
- `chlab.css`: home-page visual system
- `app.js`: search, category filters, favorites, recent tools, theme, and mobile menu
- `age.js`: age, zodiac, and star-sign calculation UI
- `lotto.html`: lottery tool
- `lotto.js`: lottery calculation and history UI
- `lotto/*.html`: lottery content pages
- `script.js`: shared theme behavior for content pages
- `style.css`: shared lottery/content visual system
- `src/index.js`: Cloudflare Worker route and redirect controller
- `wrangler.toml`: Workers static-assets configuration
- `.assetsignore`: excludes source and documentation from public assets
- `robots.txt`, `sitemap.xml`, `ads.txt`: crawler and AdSense files

## 3. Request flow

1. `npm run build` reads content-specific HTML files through the aggregate page package.
2. Shared Header/Footer templates are injected by the layout package.
3. Static HTML and assets are written to `dist/`.
4. A request reaches the Cloudflare Worker.
5. The Worker normalizes a trailing slash.
6. The Worker checks the permanent redirect map.
7. For a clean URL, the Worker maps it through the aggregated route package to the corresponding static HTML file.
8. The Worker fetches the asset through `env.ASSETS`.
9. Security headers are added to the response.
10. Missing paths return the custom 404 page with HTTP 404.

## 4. Routing policy

The Worker is the source of truth for:

- Legacy URL redirects
- Clean URL mapping
- 404 status behavior
- Security headers

Static HTML remains the source of public content. This keeps initial HTML available to crawlers and avoids a framework runtime.

## 5. State and privacy

Current browser state:

- Lottery history: in-memory only
- Dark mode: `localStorage`
- Favorites: `localStorage`
- Recent tools: `localStorage`

The platform must not add sensitive tool input to analytics, logs, or server storage.

## 6. SEO strategy

Public pages use:

- Unique titles
- Meta descriptions
- Canonical URLs
- Semantic headings
- Static initial content
- Internal links
- Sitemap and robots files

The CH LAB root uses WebSite JSON-LD. Tool pages will receive tool-specific structured data during the SEO phase.

## 7. AdSense boundary

AdSense is not activated by this architecture alone.

The future ad component must support:

- Environment-based enablement
- Duplicate script loading prevention
- Page-level ad control
- Reserved ad layout space
- Consent-aware activation
- No ad on error or content-poor pages

The current publisher ID and `ads.txt` remain unchanged.

## 8. Future tool modules

New tools should use:

- A pure calculation module
- A UI/controller module
- Unit tests
- Input validation
- A public tool page
- A sitemap entry
- Related guide links

Financial and career calculations require official formula sources and a separate calculation-rules document.

## 9. Architecture alternatives

### Static-first Workers - selected

Advantages:

- Minimal server cost
- Browser-side processing
- Good initial HTML availability
- Explicit route and redirect control
- No database required

Tradeoffs:

- Shared layouts require a build or template strategy
- Multiple files can duplicate markup

### Cloudflare Pages static deployment

Advantages:

- Simple static deployment
- Built-in clean URL behavior

Tradeoffs:

- Less source-controlled routing control
- 301 redirect behavior requires `_redirects` or a separate router

### Framework SSR/SSG

Advantages:

- Strong component reuse
- Typed routing and build-time metadata

Tradeoffs:

- Added dependencies
- Build and deployment complexity
- Unnecessary for the current static scope

## 10. Decision rule

Do not add a framework, database, or server-side service until a real requirement cannot be met by static files and browser-side code.
