# Charaf Azizi — Developer Portfolio

Personal portfolio of **Charaf Azizi**, Software Engineer and Full Stack Developer based in **Oujda, Morocco**, currently seeking a **six-month final-year (PFE) internship starting February 2027**.

The site is fully bilingual (**English / French**), ships with **dark and light themes**, and is built for recruiters: the story, the experience timeline, the case studies, the technical toolkit, and a working contact form — all on a fast, prerendered Angular application.

## What you will find

- **Hero** — profile, availability, and a direct route to the CV (download or read online).
- **About** — engineering focus areas.
- **Experience** — professional internships (DSIT Berkane, DEKRA Maroc, DGNTI, Pachalik d'Ahfir) with the real stack of each mission, each optionally illustrated by a photo (screenshot, logo, team picture).
- **Projects** — every public GitHub repository as a case study with its own page. Projects are badged **Active** (case study published) or **In progress** (no README yet — access to the case study is disabled and nothing is invented).
- **Technical toolkit** — frontend, backend, AI & data, architecture, databases, and DevOps skills.
- **Education** and a **digital business card** (vCard download; QR code appears once a public URL is configured).
- **Contact** — a validated form that delivers by email, or opens your mail client as a fallback, plus a copy-to-clipboard address.

## Tech stack

- **Angular 21** — standalone components, signals, OnPush, SSR with prerendered project pages
- **TypeScript** strict mode
- **Tailwind CSS 4** + SCSS design tokens (single source of truth in `src/styles/_tokens.scss`)
- **EmailJS** (browser SDK, no backend) for contact-form delivery, with a mail-client fallback
- **Lucide** icons + inline brand icons (official simple-icons paths, no extra dependency)
- **Playwright** end-to-end tests and **Vitest** unit tests
- Motion is CSS-first (transform/opacity only), respects `prefers-reduced-motion`, and keeps content visible without JavaScript

## Run it locally

Requirements: Node.js 24.x and npm 11.x.

```bash
npm ci
npm start            # http://localhost:4200
```

## Tests

```bash
npm test -- --watch=false   # unit tests (Vitest)
npm run build
npm run e2e                 # end-to-end (Playwright, production SSR build)
```

## Configure the contact form (EmailJS)

Delivery runs through **EmailJS** (browser SDK, no backend). The three values live in a **git-ignored `.env` file**, so they never appear in the repository or in tracked code:

1. Copy the template: `cp .env.example .env`
2. Fill in the values from your [EmailJS dashboard](https://dashboard.emailjs.com/):
   - `EMAILJS_SERVICE_ID` — Email Services → Service ID
   - `EMAILJS_TEMPLATE_ID` — Email Templates → Template ID (use the `{{name}}`, `{{email}}`, `{{subject}}`, `{{message}}` variables)
   - `EMAILJS_PUBLIC_KEY` — Account → General → Public Key (safe to publish by design)
3. Build: `npm run build` — the `prebuild` hook copies `.env` into the generated `src/app/core/config/local.config.ts` (also git-ignored).

Optional: set `PORTFOLIO_URL` in the same file to activate canonical URLs, Open Graph/Twitter images, the QR code, and complete JSON-LD.

Notes:
- Until the three values are filled in, the form silently falls back to opening the visitor's mail client.
- The public key is public by design — for extra safety, restrict it to your domain in **Account → General → Allowlist** once deployed.
- EmailJS enforces a rate limit of one request per second per browser (the form also applies a 30 s cooldown).
- On a CI/CD platform, set the same variables as build-time environment variables — they take precedence over `.env`.

## Projects section — automatic GitHub import

The **Projects** section is generated from your public GitHub repositories:

- `scripts/sync-github-projects.mjs` lists every public, non-fork repository of `GITHUB_USER` (default `CharafAZIZI`), excluding the names in `GITHUB_EXCLUDE` (default `portfolio`).
- For each repo it uses the GitHub metadata (description, topics → technologies, homepage → demo link) and an **optional** README block to override anything:

  ```html
  <!-- portfolio
  title: CVT Knowledge AI
  kind: professional
  summary:
    en: A professional full-stack and AI project using Angular, .NET 9 and FastAPI.
    fr: Un projet full-stack et IA professionnel sous Angular, .NET 9 et FastAPI.
  introduction:
    en: Longer case-study text.
    fr: Texte plus long de l'étude de cas.
  technologies: [Angular, TypeScript, .NET 9, FastAPI, RAG, ChromaDB]
  screenshots: [images/projects/cvt-knowledge-ai/dashboard.png]
  demo: https://…
  order: 1
  -->
  ```

- Repositories without that block keep their GitHub description and are badged **In progress** — nothing is invented, and the case-study link stays disabled until the README exists.
- Add a new repo → next sync picks it up automatically (no code change).
- Each project also carries a **kind badge** — **Stage** (internship projects: CVT Knowledge AI, Conventions Management), **PFA** (final-year project: 9raiti) — every other repository defaults to **Académique**. The mapping lives in `projectKinds` in `src/app/core/data/project-editorial.ts`.
- Project galleries (screenshots, architecture diagrams) and official documents (report covers, internship certificates) live under `public/images/projects/<slug>/` and are referenced in the same editorial file (`screenshots` / `documents`). To import a batch of photos, drop the folders in `public/images/experience/` and run `node scripts/import-experience-images.mjs`.

When it runs:

- **Locally**: `npm run projects` (also chained in `prebuild` before every `npm run build`). It is fail-safe: if the GitHub API is unreachable, the existing generated file is kept.
- **In CI**: `.github/workflows/sync-projects.yml` runs every 6 hours (plus on demand), regenerates `src/app/core/data/projects.generated.ts` and commits it when it changed — which redeploys the site.

To leave a repo out of the section, add its name to `GITHUB_EXCLUDE` in `.env` (e.g. `GITHUB_EXCLUDE=portfolio,9raiti-aws-deployment`).

## Experience section — optional visuals

Each internship can display an image (screenshot, logo, team photo…):

1. Put the file in `public/images/experience/`, named after the experience id (`dsit`, `dekra`, `dgnti`, `pachalik`) — e.g. `public/images/experience/dekra.webp`. A 16:9 crop around 1200×675 px is ideal (WebP or JPG).
2. Reference it in `src/app/core/data/portfolio.data.ts`:

   ```ts
   {
     id: 'dekra',
     ...
     image: 'images/experience/dekra.webp',
   }
   ```

The image is only rendered when the `image` field is set — experiences without one keep the text-only timeline. (Note: LinkedIn blocks automated downloads — images from a LinkedIn profile must be saved manually and converted to WebP before being dropped in the folder.)

## Deployment

Project pages are **prerendered**, so `dist/portfolio/browser/` works on any static host. A Node host can also run the included SSR server:

```bash
PORT=4000 node dist/portfolio/server/server.mjs
```

### Netlify

The repository ships with `netlify.toml`: Node 24, `npm run build`, publish directory `dist/portfolio/browser`, SPA fallback, immutable caching for hashed bundles, and security headers. The Express SSR server is intentionally not deployed.

1. In Netlify: **Add new site → Import an existing project → GitHub → `CharafAZIZI/portfolio`**.
2. Netlify reads the build settings from `netlify.toml`. Add these **build-time environment variables** (Site configuration → Environment variables):
   - `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` — contact form delivery.
   - `PORTFOLIO_URL` — optional. Netlify's own `URL` variable is detected automatically, so canonical/Open Graph URLs, JSON-LD, the QR code, and the sitemap use the real domain without configuration. Set it only to force another value (e.g. a custom domain before it is attached).
   - Optional `GITHUB_TOKEN` — raises the GitHub API rate limit for the project import (public repositories work without it).
3. Deploy. Every push to `main` triggers a production deploy automatically.
4. Add the Netlify URL to the EmailJS allowlist (EmailJS → Account → General → Allowlist).
5. Add the absolute sitemap URL to `public/robots.txt` once the final domain is known (the sitemap itself is generated on every build):

   ```text
   Sitemap: https://your-domain.example/sitemap.xml
   ```

CLI alternative:

```bash
npx netlify-cli login
npx netlify-cli init
npx netlify-cli deploy --prod
```

Before deploying, run `npm ci`, `npm run build`, `npm test -- --watch=false`, and `npm run e2e`.

## Project structure

```text
src/app/
  core/       # config, data (single source of content), i18n, models, services
  features/   # hero, about, experience, projects, skills, education, contact, business card
  layouts/    # navbar, footer
  shared/     # reusable components, directives, icons
src/styles/   # design tokens, typography, motion, utilities
public/       # CV, portrait variants, favicon, robots.txt, sitemap.xml
e2e/          # Playwright suite
scripts/      # sitemap generation, image optimization, QA screenshots
```

## CI

Every push and pull request on `main` runs `.github/workflows/ci.yml`: install, production build, unit tests, and end-to-end tests on Ubuntu.

© 2026 Charaf Azizi. All rights reserved.