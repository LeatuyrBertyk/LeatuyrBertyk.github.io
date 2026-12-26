# Gia-Loc Phan - Academic and engineering portfolio

<p align="left">
  <a href="https://leatuyrbertyk.github.io">
    <img src="https://img.shields.io/badge/Live_Site-leatuyrbertyk.github.io-0B2545?style=flat-square&logo=githubpages&logoColor=white" alt="Live Site">
  </a>
  <a href="https://github.com/LeatuyrBertyk/LeatuyrBertyk.github.io/actions/workflows/deploy.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/LeatuyrBertyk/LeatuyrBertyk.github.io/deploy.yml?branch=main&style=flat-square&label=Deploy" alt="Deploy Status">
  </a>
  <img src="https://img.shields.io/badge/Astro-5-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4">
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript Strict">
  <img src="https://img.shields.io/badge/Math-KaTeX-008080?style=flat-square&logo=latex&logoColor=white" alt="KaTeX">
</p>

Personal academic and engineering portfolio of **Gia-Loc Phan (`LeatuyrBertyk`)** - Honors student in Information Technology (`25CNTN`) at **VNUHCM - University of Science (HCMUS)**.

Designed as a fast, minimalist static publication for software engineering projects, AI/ML derivations, Olympiad mathematics notes, and an embedded cloud-connected **FinEco Agent** research workbench.

- **Live portfolio:** [https://leatuyrbertyk.github.io](https://leatuyrbertyk.github.io)
- **Embedded workbench:** [https://leatuyrbertyk.github.io/fineco-agent](https://leatuyrbertyk.github.io/fineco-agent)
- **Printable CV:** [https://leatuyrbertyk.github.io/cv](https://leatuyrbertyk.github.io/cv)

---

## Table of contents

- [Key features](#key-features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Content management](#content-management)
- [Embedded FinEco Agent workbench](#embedded-fineco-agent-workbench)
- [Deployment](#deployment)
- [Contact](#contact)

---

## Key features

- **Editorial academic architecture** - Clean two-column layout with a sticky profile sidebar, structured `/projects` and `/writing` archives, long-form article reader with automatic table of contents, and a print-ready HTML/PDF `/cv` view.
- **Native build-time LaTeX and code typesetting** - Compiles inline (`$...$`) and display (`$$...$$`) equations at build time via `remark-math` + `rehype-katex` (`KaTeX`), paired with dual-theme Shiki syntax highlighting (`github-light` / `github-dark-dimmed`).
- **Type-safe content collections** - All `projects` and `writing` entries are validated against strict Zod schemas in [`src/content.config.ts`](src/content.config.ts) before deployment.
- **Integrated FinEco Agent workbench (`/fineco-agent`)** - Hosts the static dark-slate FinEco Agent UI directly on GitHub Pages while delegating FastAPI, Hybrid RAG, Python Quant Sandbox, and Typst PDF execution to a Render Docker backend backed by Supabase Storage over HTTPS + CORS + SSE.
- **FOUC-free theme and self-hosted typography** - Instant light/dark theme initialization with zero layout flash, powered by self-hosted `@fontsource` bundles (`IBM Plex Sans`, `Inter`, `JetBrains Mono`).
- **Static performance and SEO** - Pure static build (`output: 'static'`), canonical URLs, Open Graph metadata, `robots.txt`, automatic XML sitemap via `@astrojs/sitemap`, and automated CI/CD through GitHub Actions.

---

## Tech stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Astro 5](https://astro.build) (`output: 'static'`, `@astrojs/mdx`, Content Collections) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) (`@tailwindcss/vite`) |
| **Typography** | Self-hosted `@fontsource/ibm-plex-sans`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono` |
| **Math and code** | `remark-math`, `rehype-katex`, `katex`, built-in Shiki dual themes |
| **Type safety** | TypeScript (`astro/tsconfigs/strict`) & `@astrojs/check` |
| **SEO and sitemap** | `@astrojs/sitemap`, Open Graph meta tags, `public/robots.txt` |
| **CI/CD and hosting** | GitHub Actions (`deploy.yml`) -> GitHub Pages (Vercel-compatible) |

---

## Project structure

```text
.
├── .github/workflows/
│   └── deploy.yml                  # Type-check, build, and deploy to GitHub Pages
├── public/
│   ├── fineco-agent/
│   │   ├── config.js               # Default Render cloud backend URL
│   │   ├── bridge.js               # Static-host fetch/EventSource + Bearer auth bridge
│   │   └── workbench/              # Generated FinEco Agent static UI bundle
│   ├── images/                     # Institution emblems & certification assets
│   ├── CV.pdf                      # Downloadable PDF curriculum vitae
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/                 # Layout shells, navigation, project & article cards
│   ├── content/
│   │   ├── projects/               # Project entries (.md / .mdx)
│   │   └── writing/                # Technical notes, ML derivations & VMO writeups (.md / .mdx)
│   ├── data/
│   │   ├── certificates.ts         # Certifications registry
│   │   └── site.ts                 # Profile metadata, education, honors, self-study & CV data
│   ├── layouts/
│   │   └── BaseLayout.astro        # Shared HTML head, theme bootstrap & page chrome
│   ├── pages/
│   │   ├── index.astro             # Home page
│   │   ├── fineco-agent.astro      # Full-viewport host shell for FinEco Agent (/fineco-agent)
│   │   ├── cv.astro                # Printable HTML CV & PDF download route
│   │   ├── 404.astro               # Custom 404 page
│   │   ├── projects/               # Projects archive & detail views
│   │   └── writing/                # Writing archive & dynamic article pages
│   ├── styles/
│   │   └── global.css              # Design tokens, academic prose & print stylesheets
│   ├── utils/
│   │   └── paths.ts                # Base-path helpers, date formatting & reading time
│   └── content.config.ts           # Zod schemas for Content Collections
├── astro.config.mjs                # Astro, KaTeX, Shiki, Tailwind & redirect config
├── package.json
└── tsconfig.json
```

---

## Getting started

### Prerequisites

- **Node.js** `>= 22` (matches the GitHub Actions build environment)
- **npm**

### Local development

```bash
git clone https://github.com/LeatuyrBertyk/LeatuyrBertyk.github.io.git
cd LeatuyrBertyk.github.io
npm install
npm run dev
```

The development server runs at `http://localhost:4321`.

### Available scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Astro dev server with hot module replacement |
| `npm run check` | Run TypeScript and Astro diagnostics (`astro check`) |
| `npm run build` | Type-check and compile the production static bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` output locally before pushing |

---

## Content management

### Profile, education, honors, and CV

Update [`src/data/site.ts`](src/data/site.ts) to edit personal bio metadata, navigation links, education history, awards, independent study notes, and structured CV sections.

- **Portrait photo:** Place an image at `public/avatar.jpg` and set `avatar: '/avatar.jpg'` in `SITE` (set to `null` to render the built-in abstract SVG artwork).
- **PDF resume:** Replace `public/CV.pdf` with your updated compiled CV.
- **Certificates:** Store images under `public/images/certificates/` and register metadata in [`src/data/certificates.ts`](src/data/certificates.ts).

### Projects

Create a `.md` or `.mdx` entry inside `src/content/projects/`. Supported categories are `AI`, `Agent`, `Systems`, and `Tooling`. The `demoUrl` field accepts either an external `https://...` URL or an internal route such as `/fineco-agent`.

```markdown
---
title: "Project Title"
summary: "Concise one-line overview of the project."
category: "AI" # AI | Agent | Systems | Tooling
year: "2026"
status: "Active"
active: true
featured: true
order: 1
tech: ["Python", "PyTorch"]
highlights:
  - "Key architectural or empirical result."
repoUrl: "https://github.com/LeatuyrBertyk/repo-name"
demoUrl: "/fineco-agent" # optional internal route or external URL
demoLabel: "Launch App" # optional custom CTA button label
courseOrContext: "Research Project" # optional context badge
---

Detailed project notes here.
```

### Writing and technical notes

Create a `.md` or `.mdx` entry inside `src/content/writing/`. Equations wrapped in `$...$` (inline) or `$$...$$` (display) are rendered statically at build time via KaTeX.

```markdown
---
title: "Article Title"
description: "Short summary shown in the writing archive and Open Graph tags."
pubDate: 2026-12-24
updatedDate: 2026-12-26 # optional
tags: ["ML", "Optimization"]
draft: false
---

Write prose and LaTeX math directly, e.g. $\nabla_\theta \mathcal{L}(\theta) = 0$.
```

> **Note:** `/notes` automatically redirects to `/writing` (configured in [`astro.config.mjs`](astro.config.mjs)).

---

## Embedded FinEco Agent workbench

The **FinEco Agent** project card launches [`/fineco-agent`](https://leatuyrbertyk.github.io/fineco-agent) - a full-viewport host shell ([`src/pages/fineco-agent.astro`](src/pages/fineco-agent.astro)) that embeds the static FinEco Agent interface on GitHub Pages while routing all Python API, SSE streaming, Typst PDF compilation, and persistent storage requests to a cloud Docker backend:

```mermaid
flowchart LR
    Browser["Browser<br/>leatuyrbertyk.github.io/fineco-agent"] -->|"Static HTML/JS + bridge.js"| GHPages["GitHub Pages<br/>Astro Static Bundle"]
    Browser -->|"HTTPS + CORS + SSE<br/>Bearer APP_ACCESS_KEY"| Render["Render Docker Backend<br/>FastAPI • SQLite • Typst • Pandoc"]
    Render <-->|"Startup Restore &<br/>Incremental WAL Sync"| Supabase["Supabase Storage<br/>Private Bucket (1 GB Free)"]
```

### How it works

1. **Default backend configuration:** [`public/fineco-agent/config.js`](public/fineco-agent/config.js) sets `window.__FINECO_DEFAULT_BACKEND_URL__` (pointing to `https://fineco-agent-backend.onrender.com`). You can override the server at runtime via the **Advanced: Change Server URL** panel or `?backend=http://127.0.0.1:8000` (persisted in `localStorage`).
2. **Transparent request bridge:** [`public/fineco-agent/bridge.js`](public/fineco-agent/bridge.js) intercepts relative `/api/*`, `/health`, and `EventSource` requests from the static workbench iframe, rewrites them to the active backend origin, and attaches the owner credential via `Authorization: Bearer <APP_ACCESS_KEY>` (for `fetch`) and `?access_key=<APP_ACCESS_KEY>` (for SSE streams, SVG previews, assets, and file downloads).
3. **Public Demo View vs. Owner mode:**
   - **Visitors** browse the full UI cleanly in read-only **Demo View** without triggering a blocking login wall or consuming private Gemini API quotas.
   - **Owner** clicks **`Demo View · Owner Login`** in the top host bar and enters `APP_ACCESS_KEY` once to unlock private workspaces, live pipeline execution, and Supabase Storage sync.
4. **Syncing frontend updates:** Whenever the Web UI changes in the sibling [`FinEco-Agent`](https://github.com/LeatuyrBertyk/FinEco-Agent) repository, regenerate the static bundle and push:

```bash
cd ../FinEco-Agent
make sync-portfolio   # Rebuilds ../portfolio/public/fineco-agent/workbench/
```

> For the complete step-by-step guide to deploying the Docker backend on **Render** and configuring free persistent storage on **Supabase Storage**, see the [FinEco-Agent README](https://github.com/LeatuyrBertyk/FinEco-Agent#triển-khai-cloud-và-tích-hợp-github-pages-portfolio).

---

## Deployment

### GitHub Pages (recommended)

Deployment is fully automated via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Push commits to `main` (or trigger manually under **Actions -> Deploy Portfolio to GitHub Pages -> Run workflow**).
2. In GitHub repository **Settings -> Pages**:
   - Set **Source** to **GitHub Actions**.
   - Enable **Enforce HTTPS**.
3. The workflow runs `npm ci` and `npm run build` (`astro check && astro build`), injecting `SITE_URL` and `BASE_PATH` from `actions/configure-pages` automatically so both root user sites (`https://<user>.github.io/`) and project subpaths (`https://<user>.github.io/<repo>/`) work without manual edits.

### Vercel (alternative)

Import the repository into Vercel using the default **Astro** framework preset:

- **Build command:** `npm run build`
- **Output directory:** `dist`

No extra configuration is required.

---

## Contact

- **Website:** [leatuyrbertyk.github.io](https://leatuyrbertyk.github.io)
- **GitHub:** [@LeatuyrBertyk](https://github.com/LeatuyrBertyk)
- **LinkedIn:** [Gia-Loc Phan](https://www.linkedin.com/in/gia-loc-phan-256510304/)
- **Kaggle:** [@phangialoc](https://www.kaggle.com/phangialoc)
- **Email:** [phangialoc07@gmail.com](mailto:phangialoc07@gmail.com)
