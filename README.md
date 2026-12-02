# Cracking the Tech Interview

A free, open-source wiki for software engineering interviews: foundations, languages, web and
APIs, system design, DevOps, testing and behavioural questions.

**Read it at <https://ftuyama.github.io/cracking-the-tech-interview/>**

## What is inside

- **Foundations** — Big O, data structures, algorithms, problem solving, concurrency,
  paradigms and design patterns.
- **Languages** — Ruby, Rails, JavaScript, TypeScript, SQL and Elixir, with interview
  questions and corrected answers.
- **Web & APIs** — HTTP, REST vs GraphQL, authentication, cookies and CORS, caching, API
  design and web security.
- **Architecture** — system design, scalability, databases, CAP, queues, event sourcing,
  idempotency, rate limiting, observability and three case studies.
- **DevOps** — AWS, Lambda, Docker, Kubernetes, CI/CD, feature flags and monitoring.
- **Testing** — test pyramid, TDD, RSpec, mocking and performance testing.
- **Interviewing** — coding and system-design frameworks, behavioural stories, questions to
  ask and salary negotiation.
- **Career & English** — remote job search and English for interviews, including phonetics.

## Stack

- [Astro](https://astro.build) with [Starlight](https://starlight.astro.build)
- Pagefind search, generated at build time
- Light/dark mode plus five accent palettes
- No tracking, no accounts, no client-side framework

## Run it locally

You need Node.js 22.23.4 or newer (see `.nvmrc`).

```bash
npm install
npm run dev
```

The site is served at <http://localhost:4321/cracking-the-tech-interview/>.

Other commands:

```bash
npm run build          # production build into dist/
npm run preview        # preview the production build
npm run check          # Astro + TypeScript checks
node scripts/check-links.mjs   # run after a build
```

## Content

Pages live in `src/content/docs/`. Each page is Markdown or MDX with Starlight front matter:

```markdown
---
title: Big O Notation
description: One or two sentences used for SEO and link previews.
sidebar:
  order: 2
---

Content...
```

The sidebar is generated from the directory structure, configured in `astro.config.mjs`.

## Deployment

Every push to `main` runs `.github/workflows/pages.yml`, which builds the site and deploys
`dist/` to GitHub Pages. Pull requests run type checks, the build and an internal link check.

## Contributing

Corrections are welcome. If a page is wrong, open an issue or a pull request with a source.

## License

MIT — see [LICENSE](LICENSE).
