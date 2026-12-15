# CH LAB

CH LAB is a static-first online utility platform for Korean users. It provides browser-based tools and useful guides with minimal server costs.

## Current scope

- CH LAB home page with tool search, category filters, favorites, and recent tools
- Card-based main page for browsing all content
- Browser-based prompt, text, percentage, date, and password tools
- Lottery number generator at `/lotto`
- Lottery probability, number selection, responsible-use, and FAQ pages
- Animal face test
- About, privacy, terms, and contact pages
- Cloudflare Workers static-assets routing
- Permanent redirects for legacy URLs
- AdSense account metadata and `ads.txt`

## Technology

- Static HTML
- Reusable template package
- Content page package
- Node build script
- Shared CSS
- Vanilla JavaScript
- Cloudflare Workers static assets
- Wrangler CLI

No framework, package manifest, database, or server-side application is required for the current scope.

## Local development

The repository does not require third-party packages.

Build generated HTML:

```powershell
npm run build
```

The source HTML files live in content-specific packages under `packages/content/<content>/pages`.
Page mappings and route mappings are exported by each content package and aggregated by
`packages/content/pages.mjs` and `packages/content/routes.mjs`.
Shared Header/Footer templates live in `packages/templates`.

Run a local Worker preview:

```powershell
npm run dev
```

Open `http://127.0.0.1:8787`.

Validate the Worker bundle without deploying:

```powershell
npm run check
```

## Route behavior

- `/` serves the CH LAB home page.
- `/main` serves the card-based content hub.
- `/tools` serves the browser-based utility kit.
- `/age-zodiac` serves the age, zodiac, and star-sign calculator.
- `/lotto` serves the lottery tool.
- `/lotto/guide`, `/lotto/probability`, `/lotto/number-guide`, `/lotto/responsible-use`, and `/lotto/faq` serve lottery content.
- `/about`, `/privacy`, `/terms`, and `/contact` serve public pages.
- Legacy `.html` URLs and old lottery detail URLs return HTTP 301.
- Missing paths return HTTP 404 with `404.html`.

## Deployment

The repository is configured for Cloudflare Workers static assets in `wrangler.toml`.

Production deployment requires explicit approval because it changes the live domain. A preview deployment should be verified before production.

Build and deploy:

```powershell
npm run deploy
```

Do not deploy the Worker with a guessed Worker name or custom-domain route.

## Tests

Current validation:

- JavaScript syntax checks
- `git diff --check`
- Wrangler dry-run bundle validation
- Local route and redirect probes
- Local link checks

Unit tests and E2E tests will be added as calculation tools are introduced.

## Privacy

Tool input is processed in the browser where possible. Analytics and server-side storage must not receive financial values, personal data, JWT content, or uploaded file contents.
