# ADR 001: Static-first Cloudflare Workers

## Status

Accepted for the current phase.

## Context

The repository is a static HTML/CSS/Vanilla JavaScript site. It has no framework, package manifest, database, or source-controlled Workers configuration.

The project goal is a low-cost online utility platform with strong SEO and browser-side tool processing.

## Decision

Use Cloudflare Workers static assets as the current deployment architecture.

The Worker will:

- Serve static assets through `env.ASSETS`
- Apply explicit 301 redirects
- Map clean URLs to static HTML files
- Return a custom 404
- Add security headers

The source will remain static HTML and vanilla JavaScript for the current scope.

## Alternatives considered

### Cloudflare Pages

Simple for static files, but the repository's current live mechanism is not confirmed and source-controlled routing is less explicit.

### Framework-based SSR/SSG

Would improve component reuse and typed routing, but introduces unnecessary dependencies and build complexity before a real requirement appears.

### Server-side application and database

Not selected because current tools can run in the browser and no persistent server-side state has been identified.

## Consequences

Positive:

- Low operating cost
- Browser-side privacy
- Initial HTML available to crawlers
- Explicit route and redirect control
- Easy preview and dry-run validation

Negative:

- Shared markup can be duplicated
- A build or template system may be needed as the number of pages grows
- Worker configuration must be verified against the actual production custom domain

## Revisit conditions

Reconsider the architecture if:

- Shared page generation becomes difficult to maintain
- Server-side state becomes necessary
- Authentication or protected API requirements appear
- The tool catalog grows beyond the practical size of static pages
