# Charaf Azizi — Developer Portfolio

Premium bilingual portfolio for **Charaf Azizi**, Software Engineer, Full Stack Developer, and AI enthusiast. Built with Angular 21, standalone components, signals, strict TypeScript, Tailwind CSS, SCSS, SSR/prerendering, and Playwright.

The public location is limited to **Oujda, Morocco**. No street address or private credentials are included.

## Features

- Original **Midnight Blue — Tech Premium** design system.
- Complete dark and light themes with system-preference detection, anti-FOUC initialization, and localStorage persistence.
- English and French content with persisted language selection and localized metadata.
- Responsive navigation, mobile menu, professional timeline, project cards, project case-study routes, skills, education, and contact sections.
- Lazy-loaded feature routes and SSR project pages; prerendered home page.
- Digital business card with downloadable vCard and real QR generation when a public portfolio URL is configured.
- Reactive contact form with accessible validation and an extensible `ContactProvider` interface.
- SEO titles/descriptions, Open Graph tags, canonical URL support, favicon, robots file, and environment-based sitemap generation.
- Accessible focus states, semantic landmarks, keyboard-friendly controls, reduced-motion support, and responsive layouts.
- Unit tests and reproducible Playwright E2E tests against the production SSR build.

> **Content verification:** the CV PDF, real portrait, GitHub, LinkedIn, and public email are integrated. Authentic project screenshots, some project details, and the final deployment URL are still pending. Pending items are explicitly identified in the UI and in `MISSING_INFORMATION.md`; no fabricated replacements are presented as real.

## Technologies

- Angular 21 standalone APIs and Angular Signals
- TypeScript strict mode
- Angular Router with lazy loading and component input binding
- Angular SSR / prerendering
- Tailwind CSS 4 with centralized SCSS tokens
- `@lucide/angular` for interface icons
- `qrcode` for browser-only QR generation
- Vitest for unit tests
- Playwright Test for E2E validation

## Screenshots

Actual QA screenshots are stored locally in `artifacts/` and are intentionally not tracked by Git. Current visual coverage includes desktop dark/light, mobile 390 px dark/light, and tablet 768 px dark.

These are application screenshots, not fabricated screenshots of the featured professional projects.

## Requirements

- Node.js 24.x recommended (the project was validated with 24.11.1)
- npm 11.x
- Microsoft Edge for the configured Playwright test channel, or adjust `playwright.config.ts` for your installed browser

## Installation

```bash
npm ci
```

## Development

```bash
npm start
```

Open `http://localhost:4200`.

```bash
npm run watch       # Development build in watch mode
npm test -- --watch=false
```

## Production build and SSR server

```bash
npm run build
npm run serve:ssr:portfolio
```

The SSR server defaults to port 4000. To choose another port:

```bash
PORT=4201 npm run serve:ssr:portfolio
```

## End-to-end tests

Build first, then run the tests:

```bash
npm run build
npm run e2e
```

Playwright starts the production SSR server on port 4201 automatically. The suite covers:

- Initial rendering and browser errors
- Theme switching and persistence
- French translation and language persistence
- Project details and metadata
- Contact-form validation and honest local-only feedback
- Mobile navigation
- Overflow at 375, 390, 768, 1440, and 1920 px
- `robots.txt` and `sitemap.xml`

## Configuration

### Public build-time configuration

Angular does **not** automatically expose a generic `.env` file to browser code. Edit `src/app/core/config/portfolio.config.ts` for public values:

- `portfolioUrl`: real deployed origin, used for canonical metadata and QR generation
- `contactEmail`: optional public email address
- `contactProvider`: currently `local`; an HTTP provider can implement `ContactProvider`
- `contactApiUrl`: reserved for a real provider integration

Every frontend-exposed value must be treated as public. Never place API secrets, private tokens, passwords, or email-provider credentials in this file.

`.env`, `.env.example`, and `.env.production.example` document the configuration contract; `.env` itself is git-ignored.

### SSR host allowlist

`angular.json` allows `localhost` and `127.0.0.1` for local SSR. In production, set the real hostname through the server environment:

```bash
NG_ALLOWED_HOSTS=your-real-domain.example npm run serve:ssr:portfolio
```

Do not include the protocol or port in `NG_ALLOWED_HOSTS`.

### Sitemap

Generate the sitemap only with a verified deployment URL:

```bash
PORTFOLIO_URL=https://your-real-domain.example npm run sitemap
```

The script writes home and project routes to `public/sitemap.xml`. Without `PORTFOLIO_URL`, it intentionally leaves the sitemap empty instead of inventing URLs. Add the resulting absolute sitemap URL to `public/robots.txt` at deployment.

### CV, portrait, and project assets

- Place the verified CV at `reference/CV_Azizi_Charaf.pdf` as the content source.
- Public downloadable documents belong in `public/documents/`.
- Authentic project screenshots belong in `public/projects/` or the chosen assets directory and must be referenced only after verification.
- Do not generate a substitute portrait or fabricated project imagery.

## Project architecture

```text
src/app/
  core/
    config/       # Public build-time configuration
    data/         # Centralized verified/pending portfolio content
    i18n/         # Typed EN/FR translations
    models/       # Strict TypeScript models
    services/     # Theme, translation, SEO, contact provider
  features/
    home/         # Home composition and hero
    about/
    experience/
    projects/     # Cards and /projects/:slug case studies
    skills/
    education/
    contact/
    business-card/
  layouts/        # Navbar and footer
  shared/         # Reusable presentational components
src/styles/
  _tokens.scss    # Central design tokens and Tailwind theme mapping
  _typography.scss
  _animations.scss
  _utilities.scss
public/           # Favicon, robots, sitemap, public assets
scripts/          # Sitemap generation
e2e/              # Playwright production E2E suite
```

## Deployment

1. Supply the verified content and authentic assets listed in `MISSING_INFORMATION.md`.
2. Set public build-time values in `src/app/core/config/portfolio.config.ts`.
3. Set `NG_ALLOWED_HOSTS` to the real hostname.
4. Generate the sitemap using the real `PORTFOLIO_URL` and update the robots sitemap line.
5. Run `npm ci`, `npm run build`, `npm test -- --watch=false`, and `npm run e2e`.
6. Deploy `dist/portfolio/` to a Node.js host that supports the included Express SSR server, using `node dist/portfolio/server/server.mjs` as the start command.

A static-only host is not sufficient for the SSR project-detail routes unless deployment is intentionally changed to prerender every project route.

## Git hygiene

- `.env` is ignored; `.env.example` and `.env.production.example` remain trackable.
- `node_modules`, `dist`, `.angular`, coverage, browser reports, logs, and OS/editor artifacts are ignored.
- No remote, commit, or push is created by the implementation workflow without explicit approval.

The intended repository destination is `https://github.com/CharafAZIZI/charaf-portfolio`, but its existence is not assumed.
