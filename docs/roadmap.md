# CH LAB Development Roadmap

## Phase 0 - Existing project audit

Status: Complete

- Audit repository and live routes
- Document problems, risks, migration scope, and recommended order
- Create `docs/audit.md`

## Phase 1 - CH LAB rebranding

Status: In progress

- CH LAB root page
- Shared visual system
- Tool search and category filters
- Popular and new tool sections
- Favorites and recent tools
- Mobile menu
- Lottery moved to `/lotto`
- Legacy URL 301 redirects
- `chlab.dev` canonical and sitemap updates
- Workers static-assets routing

Production deployment remains pending explicit approval.

## Phase 2 - Content and routing design

- Confirm category URL structure
- Add only categories with real tools
- Define tool metadata and route ownership
- Create related-guide linking rules
- Define 404 and redirect behavior for future routes

## Phase 3 - MVP tools

- Loan interest and repayment calculator
- Deposit interest calculator
- Savings interest calculator
- Compound interest calculator
- Savings goal calculator
- Salary net-pay calculator
- Severance calculator
- Freelancer 3.3% calculator
- Career-period calculator
- Salary-increase calculator
- JSON formatter and validator
- SQL formatter
- JWT decoder
- Base64 encoder/decoder
- UUID generator

No unsupported tax or legal calculation is added without official sources.

## Phase 4 - SEO

- Tool-specific metadata
- JSON-LD
- Breadcrumbs
- Related tool links
- Formula and usage content
- Examples and FAQ
- Source and update date
- Automated sitemap
- Robots validation
- hreflang when localization is added

## Phase 5 - AdSense

- Reusable ad component
- Environment configuration
- Duplicate script prevention
- Reserved ad layout
- Consent-aware activation
- Page-level control
- No real ad until approval and explicit approval

## Phase 6 - Analytics

- Privacy-safe pageview events
- Tool execution and completion events
- Category usage
- Search usage
- Repeat usage
- Ad RPM by page/category
- Exclude sensitive input

## Phase 7 - Quality

- Unit tests
- E2E tests
- Accessibility checks
- Core Web Vitals
- Mobile and desktop validation
- XSS and input validation tests
- Worker preview and production deployment checks
