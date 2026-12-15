# CH LAB Phase 0 - Existing Project Audit

Audit date: 2026-12-13

## Post-refactor update

The Phase 0 findings are retained as the historical baseline. The repository has since added:

- `package.json` scripts for build, local development, validation, and deployment
- `packages/content/<content>/pages` for content-specific HTML sources
- `packages/content/<content>/pages.mjs` for content-specific page-to-output mapping
- `packages/content/<content>/routes.mjs` for content-specific routing mappings
- `packages/content/pages.mjs` and `packages/content/routes.mjs` for aggregated mappings
- `packages/templates` for shared Header/Footer/Layout templates
- `scripts/build.mjs` for static HTML generation
- `scripts/check.mjs` for generated page and local-reference validation
- `dist/` as the generated Cloudflare Workers asset directory

The project remains static-first and dependency-free. The build step now removes duplicated Header/Footer markup without introducing a framework.

## 1. Audit scope and evidence

This audit uses the repository contents and the live `https://chlab.dev` deployment as the source of truth. It does not assume a framework or deployment mechanism that is not present in the repository.

The audit covers:

- Directory and file structure
- Package and dependency state
- Framework and build tooling
- Cloudflare configuration
- Routing and HTTP behavior
- Existing UI and JavaScript behavior
- SEO metadata
- Sitemap and robots.txt
- AdSense integration
- Analytics state
- Accessibility and responsive behavior
- Performance and security risks
- Migration scope and recommended sequence

## 2. Executive summary

The current project is a static multi-page website, not an application built with a package-managed framework.

The repository contains HTML, CSS, JavaScript, text files, and a GitHub Actions workflow. It has no `package.json`, lockfile, TypeScript configuration, build configuration, or Wrangler configuration. The repository therefore cannot prove that the live `chlab.dev` service is deployed from Cloudflare Workers.

The live domain currently serves the existing "오늘의 로또" site and returns HTTP 200 for the root and current clean URLs. Legacy `.html` URLs currently receive temporary 307 redirects. The `/lotto` route does not exist and returns HTTP 404.

The project already has useful existing features:

- Random 6-number lottery generator
- Temporary in-memory generation history
- Dark mode
- Lottery probability and responsible-use content
- Number selection guide
- FAQ
- About, privacy, terms, and contact pages
- Animal face test page
- AdSense account metadata and `ads.txt`

The main migration risks are:

1. The root URL currently represents the lottery service. Rebranding the root to CH LAB requires a deliberate `/lotto` migration and 301 redirects.
2. Existing canonical URLs point to the old `product-builder-lecture-dkm.pages.dev` host.
3. The repository has no Workers configuration despite the stated Workers deployment environment.
4. SEO metadata is incomplete: Open Graph, Twitter cards, JSON-LD, and breadcrumb markup are absent.
5. The AdSense script is loaded globally on the root page without a reusable advertisement component or page-level configuration.
6. The project has no automated tests or build pipeline.
7. The animal face test uses `@latest` CDN dependencies, making builds and behavior non-reproducible.
8. Shared header/footer markup and styles are duplicated across static pages.

## 3. Project directory structure

The repository currently contains the following relevant files:

- `index.html`: existing lottery root page
- `script.js`: lottery generator, history, and dark-mode behavior
- `style.css`: shared visual system for the main and content pages
- `guide.html`: lottery content hub
- `probability.html`: lottery probability content
- `number-guide.html`: number selection guide
- `responsible-use.html`: responsible-use guide
- `faq.html`: frequently asked questions
- `about.html`: site introduction
- `privacy.html`: privacy policy
- `terms.html`: terms of use
- `contact.html`: Formspree contact form
- `animal-test.html`: independent animal-face test
- `404.html`: custom 404 page
- `ads.txt`: AdSense seller declaration
- `robots.txt`: crawler rules
- `sitemap.xml`: public URL list
- `.github/workflows/deploy-pages.yml`: GitHub Pages deployment workflow
- `.gitignore`: excludes `.wrangler/`
- `progress.md`: previous development progress

There is no `src/`, `public/`, `app/`, `pages/`, `dist/`, `functions/`, or `workers/` directory.

## 4. Framework, packages, and build tools

### Confirmed

- Static HTML
- Shared CSS
- Vanilla JavaScript
- No package manifest
- No package lockfile
- No framework
- No bundler
- No TypeScript configuration
- No test runner
- No lint configuration
- No build step

### Not confirmed

- Cloudflare Workers runtime
- Worker entry point
- Worker bindings
- Cloudflare Pages configuration
- Wrangler project configuration
- Server-side rendering
- Static-site generation

The repository's GitHub Actions workflow deploys the repository root with `actions/upload-pages-artifact@v4` and `actions/deploy-pages@v4`. This confirms GitHub Pages deployment configuration, but it does not confirm Workers deployment.

The live `chlab.dev` response currently has a Cloudflare edge response and serves the repository content, but the source repository does not contain the configuration needed to prove a Workers deployment. The deployment mechanism must be confirmed from the Cloudflare dashboard or a repository/configuration change before migration.

## 5. Existing routing and HTTP behavior

### Live `chlab.dev` probes

The following live routes were checked:

- `/`: HTTP 200
- `/guide`: HTTP 200
- `/probability`: HTTP 200
- `/number-guide`: HTTP 200
- `/responsible-use`: HTTP 200
- `/faq`: HTTP 200
- `/about`: HTTP 200
- `/privacy`: HTTP 200
- `/terms`: HTTP 200
- `/contact`: HTTP 200
- `/lotto`: HTTP 404
- `/missing-page`: HTTP 404

Legacy `.html` URL behavior:

- `/index.html`: HTTP 307 to `/`
- `/animal-test.html`: HTTP 307 to `/animal-test`
- `/guide.html`: HTTP 307 to `/guide`
- `/privacy.html`: HTTP 307 to `/privacy`
- `/404.html`: HTTP 307 to `/404`

The 307 redirects are platform-generated temporary redirects. They are not suitable for permanent URL migration because search engines should receive 301 redirects for moved URLs.

The static 404 page is available, but the live `404.html` route itself is redirected rather than used as a direct 404 response. Missing paths return HTTP 404.

### Routing implications

- Direct URL access works for clean routes.
- Refreshing clean routes works.
- Existing root page content is still the lottery service.
- `/lotto` does not exist.
- Existing detail URLs are not mapped to a CH LAB route structure.
- The current platform is not a source-controlled Workers router.

## 6. Existing UI and feature analysis

### Lottery root page

`index.html` currently provides:

- Random generation of six distinct numbers from 1 to 45
- In-memory generation history
- History clearing
- Dark mode
- Content navigation
- Lottery probability and responsible-use links
- About, privacy, terms, and contact links

The lottery logic is in `script.js`. UI element lookup and rendering are mixed with calculation and state management in the same file.

### Content pages

The content pages use a consistent visual system and topic structure:

- Probability
- Number selection
- Responsible use
- FAQ

They contain useful original content, but the topic pages are independent static files with duplicated markup.

### Animal face test

`animal-test.html` is a separate feature with:

- Image upload
- Camera access
- Teachable Machine model loading
- TensorFlow.js prediction
- Browser-only image processing
- Status and error messaging

This feature currently uses `@latest` CDN URLs for TensorFlow.js and Teachable Machine libraries. This reduces reproducibility and makes dependency behavior harder to control.

### Contact form

`contact.html` submits to Formspree. The form is a third-party external service. The repository does not contain server-side validation or a self-hosted contact handler.

### Shared UI

Header, footer, theme toggle, content navigation, and page card styles are duplicated or shared through static HTML/CSS. A framework migration can improve consistency, but a static-generation approach may be more appropriate for a low-cost static platform.

## 7. SEO analysis

### Confirmed positives

- Korean `lang` attributes
- Unique page titles
- Meta descriptions on public content pages
- Canonical links
- Semantic `main`, `header`, `nav`, `section`, `article`, and `footer`
- Sitemap
- Robots rules
- Static initial HTML content
- 404 `noindex` behavior

### Confirmed gaps

- Canonical URLs point to `product-builder-lecture-dkm.pages.dev`, not `chlab.dev`.
- `robots.txt` uses the old Pages host.
- `sitemap.xml` uses the old Pages host.
- Open Graph metadata is absent.
- Twitter card metadata is absent.
- JSON-LD is absent.
- Breadcrumb markup is absent.
- Public pages have no `last reviewed` or update date.
- Public page content does not have source and methodology attribution for calculations.
- The sitemap has no `lastmod` values.
- The 404 page has no canonical URL, but it is `noindex`.
- `animal-test.html` has a description but no canonical or social metadata.

### SEO migration impact

Changing the root from lottery to CH LAB will change the root page's search intent. Existing root rankings and internal links need to be evaluated before the migration.

The existing lottery service should move to `/lotto` with a 301 redirect from the old root URL only after a CH LAB root page is ready. A direct root-to-`/lotto` redirect would remove the CH LAB root, so the migration must preserve the root as the new platform home.

## 8. AdSense and ads.txt

### Confirmed

- Root `index.html` contains `google-adsense-account` metadata.
- Root `index.html` loads `adsbygoogle.js` with publisher ID `ca-pub-7347574217602175`.
- `ads.txt` contains:
  `google.com, pub-7347574217602175, DIRECT, f08c47fec0942fa0`
- The live domain serves `ads.txt`.

### Gaps and risks

- The AdSense script is loaded directly in HTML rather than through a reusable component.
- There is no environment flag to disable advertising in development.
- There is no page-level ad configuration.
- There is no ad slot ID because no ad unit is currently implemented.
- The script is loaded on the root only; other public pages do not load it.
- There is no duplicate-loading guard.
- There is no CLS reservation for ad slots.
- No consent management platform is configured.
- No ad content boundary or page-quality check is implemented.
- The privacy policy mentions AdSense, but no consent flow is implemented.

The current implementation should not be treated as approval-ready AdSense infrastructure. Approval and real ad activation require a completed CH LAB site, policy-compliant content, consent handling where required, and explicit user approval.

## 9. Analytics

No Google Analytics, Google Tag Manager, or privacy-preserving analytics implementation was found.

No analytics event schema exists.

No distinction currently exists between:

- Page views
- Tool execution events
- Tool completion events
- Category usage
- Ad impressions or RPM

Sensitive tool input must not be added to analytics events.

## 10. Accessibility and responsive behavior

### Confirmed positives

- `lang="ko"` is used.
- Viewport metadata exists.
- The lottery result area uses `aria-live`.
- Form fields have labels.
- Buttons have accessible names.
- Theme toggle uses `aria-label`, `aria-pressed`, and title.
- Focus-visible outlines are implemented for key controls.
- Reduced-motion styles exist for the main CSS and animal test.
- Responsive media queries exist.
- Mobile navigation uses horizontal scrolling for content navigation.

### Gaps

- No skip-to-content link was found.
- No automated accessibility test is present.
- Color contrast has not been measured.
- Form error messaging is delegated to browser defaults.
- The main content navigation has no keyboard-specific behavior beyond native links.
- The animal test page has a separate style and navigation system.
- The shared site header/footer is not present on the animal test page.
- The theme toggle is not available on all public pages consistently.

## 11. Performance

### Confirmed positives

- Static HTML and CSS
- Small current file sizes
- No framework runtime
- Initial content is available in the HTML response
- Main JavaScript is small

### Risks

- No build or asset optimization
- No code splitting
- No lazy loading for optional features
- No cache-busting strategy
- No image optimization
- No preloading or font strategy
- External AdSense script can affect initial page load
- Animal test loads TensorFlow.js and Teachable Machine from `@latest`
- `script.js` is loaded by content pages even when lottery controls do not exist
- No Core Web Vitals measurement is configured
- No real-user monitoring exists

The static architecture is suitable for a low-cost platform, but the current project needs a source-controlled build or deployment route before adding multiple tools.

## 12. Security

### Confirmed positives

- No server-side secrets in the repository
- No database credentials
- No API keys in the repository
- Lottery and animal test processing is browser-side
- Form submission is handled by a third-party service

### Risks

- No Content Security Policy
- No `X-Content-Type-Options` control in repository source
- No referrer policy configuration in repository source
- No Subresource Integrity for external scripts
- External scripts use `@latest`
- No input sanitization architecture for future tools
- No automated dependency or secret scanning
- No test for XSS in future JSON, JWT, and Base64 tools
- No server-side abuse protection for the Formspree endpoint

Future JSON, JWT, Base64, and file tools must keep user input in the browser and must not send it to analytics or a server.

## 13. Existing feature problems

1. The root still uses the old "오늘의 로또" brand.
2. The root URL cannot be repurposed without a `/lotto` migration plan.
3. The existing root canonical host is stale.
4. The sitemap and robots file point to the old Pages host.
5. Existing `.html` URLs use 307 instead of 301.
6. The static HTML has duplicated header/footer markup.
7. Calculation logic and UI logic are coupled in `script.js`.
8. No unit tests exist for lottery generation or future calculation logic.
9. No automated route or HTTP test exists.
10. No CI build or validation command exists.
11. No analytics or consent infrastructure exists.
12. AdSense loading is not reusable or configurable.
13. `animal-test.html` uses unpinned external dependencies.
14. The animal test page does not share the main site's navigation and footer.
15. The repository does not prove a Cloudflare Workers deployment.

## 14. Improvement direction

### Architectural direction

Prefer a static-first architecture that can run on Cloudflare Workers or Pages without a database.

The current static HTML is a viable baseline for low-cost deployment. A build step is recommended only when it provides clear value:

- Shared layouts and components
- Typed content and route definitions
- Sitemap generation
- SEO metadata generation
- Reusable AdSense component
- Unit and E2E testing

The final framework choice must be made after confirming the actual Cloudflare deployment mechanism.

### Proposed migration principles

- Preserve existing lottery behavior.
- Move lottery content and logic to `/lotto`.
- Create a new CH LAB root page.
- Use explicit 301 redirects for moved URLs.
- Keep browser-only tools client-side.
- Add server or database only when a real requirement appears.
- Separate calculation logic from UI components.
- Reuse shared layout, SEO, navigation, and footer components.
- Add only tools with genuine user value.
- Validate all new calculations against official or independently reproduced examples.

## 15. Technical risks

### High

- Cloudflare Workers deployment is stated by the user but not proven by the repository.
- Root URL migration can cause search traffic loss if redirects and canonicals are wrong.
- Existing AdSense publisher metadata may be loaded on the wrong brand/domain context.
- A full rewrite can accidentally remove the existing lottery feature.

### Medium

- Static page duplication makes future consistency difficult.
- Missing tests allow calculation and routing regressions.
- Unpinned external dependencies can change behavior unexpectedly.
- Missing consent infrastructure can create policy or privacy problems.
- Sitemap/canonical host mismatch can confuse search engines.

### Low

- The current static files are small and fast.
- No database or server cost is currently required.
- The current site already has useful initial content.

## 16. Migration scope

### Must preserve

- Lottery random generation
- Six distinct numbers from 1 to 45
- In-memory history
- Dark mode
- Probability and responsible-use content
- Number selection guide
- FAQ
- About, privacy, terms, and contact pages
- Animal face test
- AdSense publisher ID and `ads.txt`

### Must add

- CH LAB brand and root page
- Shared header and footer
- Tool search
- Category navigation
- Popular and new tools
- Related guides
- Favorites or recent tools
- Mobile navigation
- `/lotto` route
- 301 redirect map
- Workers-compatible routing if Workers is confirmed
- SEO metadata and structured data
- AdSense configuration and consent-aware infrastructure
- Analytics event plan
- Tests and build validation

### Must not add without evidence

- Database
- Server-side user accounts
- Server-side tool processing
- AI-generated page volume
- Unsupported financial or tax calculations
- Ads before approval and policy completion

## 17. Recommended implementation order

1. Confirm the actual Cloudflare deployment mechanism and domain configuration.
2. Create a source-controlled routing and redirect map.
3. Introduce a minimal build/SSG strategy only if shared layouts and SEO generation require it.
4. Create a CH LAB root shell with shared header/footer.
5. Move lottery logic and UI to `/lotto`.
6. Add 301 redirects for old root/detail URLs.
7. Update canonical URLs, sitemap, robots, and domain references.
8. Add unit tests for lottery generation and future calculation modules.
9. Add the first MVP tools with official formula sources.
10. Add SEO metadata, structured data, breadcrumbs, and internal links.
11. Add consent-aware AdSense configuration.
12. Add analytics with privacy-safe event definitions.
13. Run accessibility, performance, route, and E2E tests.
14. Deploy to a preview environment before production.

## 18. Phase 0 conclusion

The project is currently a static, low-cost, browser-first website. It is suitable for an incremental CH LAB migration, but the existing source does not confirm Cloudflare Workers deployment.

The first implementation phase should not rewrite all pages. It should first confirm the deployment mechanism, then add a shared architecture and a `/lotto` migration with explicit 301 redirects.

The implementation plan and technical alternatives should be reviewed before Phase 1 starts.
