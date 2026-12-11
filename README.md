<div align="center">

<img src="public/favicon.svg" alt="" width="64" height="64" />

<h1>Cracking the Tech Interview</h1>

<p>
  <strong>Stop memorising answers. Start understanding them.</strong><br />
  A free, open-source study guide for software engineering interviews — foundations, languages, web, architecture, DevOps and the behavioural round.
</p>

<p>
  <a href="https://ftuyama.github.io/cracking-the-tech-interview/"><b>▸ Read it now</b></a> ·
  <a href="#-what-is-inside">What's inside</a> ·
  <a href="#-run-it-locally">Run locally</a> ·
  <a href="#-stack">Stack</a>
</p>

<p>
  <a href="https://github.com/ftuyama/cracking-the-tech-interview/actions/workflows/pages.yml"><img src="https://github.com/ftuyama/cracking-the-tech-interview/actions/workflows/pages.yml/badge.svg" alt="Deploy" /></a>
  <a href="https://ftuyama.github.io/cracking-the-tech-interview/"><img src="https://img.shields.io/badge/read-online-2563eb" alt="Read online" /></a>
  <img src="https://img.shields.io/badge/built%20with-Astro%20%2B%20Starlight-ff5d01?logo=astro&logoColor=white" alt="Astro and Starlight" />
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" />
  <img src="https://img.shields.io/badge/tracking-none-2ea44f" alt="No tracking" />
</p>

<p>
  <img src="docs/readme-hero.png" alt="The Cracking the Tech Interview homepage: eight study tracks and full-text search" width="880" />
  <br />
  <sub><i>One guide, eight tracks, full-text search. Free and offline-readable.</i></sub>
</p>

</div>

---

## 😵 The interview prep trap

It's 11pm, you have an interview on Thursday, and your preparation looks like this:

- 47 open tabs: three blogs, two paywalled courses, a YouTube playlist you'll never finish.
- The same Big O explanation, written five different ways, none of them quite right.
- LeetCode grinding with no idea whether the answer you found is the *reasoned* one.
- Behavioural questions and salary negotiation? Ignored until the last minute.

**This site is what happens when someone actually writes the missing reference down.** One consistent voice, real code, corrected answers, and the follow-up question the interviewer asks next.

## 📚 What is inside

- **Foundations** — Big O, data structures, algorithms, problem solving, concurrency, paradigms and design patterns.
- **Languages** — Ruby, Rails, JavaScript, TypeScript, SQL and Elixir, with interview questions and corrected answers.
- **Web & APIs** — HTTP, REST vs GraphQL, authentication, cookies and CORS, caching, API design and web security.
- **Architecture** — system design, scalability, databases, CAP, queues, event sourcing, idempotency, rate limiting, observability and three case studies.
- **DevOps** — AWS, Lambda, Docker, Kubernetes, CI/CD, feature flags and monitoring.
- **Testing** — test pyramid, TDD, RSpec, mocking and performance testing.
- **Interviewing** — coding and system-design frameworks, behavioural stories, questions to ask and salary negotiation.
- **Career & English** — remote job search and English for interviews, including phonetics.

## ✨ Why it's different

| | |
|---|---|
| **One author, one voice** | Not a list of links. Every page is written to be read in order. |
| **Answers, not puzzles** | Questions come with explanations and the corrected answer. |
| **Built for searching** | Pagefind index generated at build time — find the concept, not the tab. |
| **Reads the way you like** | Light and dark mode, five accent palettes, no tracking, no accounts. |
| **Loads instantly** | Static HTML, no client-side framework, no analytics script. |

## 🚀 Read it now

**<https://ftuyama.github.io/cracking-the-tech-interview/>** — the full guide, free, no sign-up.

## 💻 Run it locally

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

## ✍️ Content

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

## 🧱 Stack

- [Astro](https://astro.build) with [Starlight](https://starlight.astro.build)
- Pagefind search, generated at build time
- Light/dark mode plus five accent palettes
- No tracking, no accounts, no client-side framework

## 🚢 Deployment

Every push to `main` runs `.github/workflows/pages.yml`, which builds the site and deploys `dist/` to GitHub Pages. Pull requests run type checks, the build and an internal link check.

## 🤝 Contributing

Corrections are welcome. If a page is wrong, open an issue or a pull request with a source.

## 📄 License

MIT — see [LICENSE](LICENSE).
