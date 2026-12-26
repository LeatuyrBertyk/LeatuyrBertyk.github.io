# Gia-Loc Phan — Academic & Engineering Portfolio

<p align="left">
  <a href="https://leatuyrbertyk.github.io">
    <img src="https://img.shields.io/badge/Live_Site-leatuyrbertyk.github.io-0B2545?style=flat-square&logo=githubpages&logoColor=white" alt="Live Site">
  </a>
  <a href="https://github.com/LeatuyrBertyk/LeatuyrBertyk.github.io/actions/workflows/deploy.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/LeatuyrBertyk/LeatuyrBertyk.github.io/deploy.yml?branch=main&style=flat-square&label=Deploy" alt="Deploy Status">
  </a>
  <img src="https://img.shields.io/badge/Astro-5-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4">
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Math-KaTeX-008080?style=flat-square&logo=latex&logoColor=white" alt="KaTeX">
</p>

Personal academic and engineering portfolio of **Gia-Loc Phan (`LeatuyrBertyk`)** - Honors Student in Information Technology (25CNTN) at **VNUHCM – University of Science (HCMUS)**.

Built as a fast, minimalist static site focused on research writing, Olympiad mathematics notes, AI/ML derivations, and software engineering projects.

**Live URL:** [https://leatuyrbertyk.github.io](https://leatuyrbertyk.github.io)

---

## Key Features

- **Editorial Academic Architecture** - Responsive layout with a sticky profile sidebar, dedicated `/projects` and `/writing` archives, article reader with table of contents, and a print-ready `/cv` view.
- **Integrated FinEco Agent Workbench (`/fineco-agent`)** - Full-viewport dark-slate FinEco Agent UI embedded directly on GitHub Pages (launched from the Projects section) with a built-in HTTPS + CORS Cloud Backend Connector for Hugging Face Spaces or Render Docker deployments.
- **Native Build-Time Math & Code Typesetting** - Automatic inline (`$...$`) and display (`$$...$$`) LaTeX rendering via `remark-math` + `rehype-katex` (`KaTeX`), paired with dual-theme Shiki syntax highlighting (`github-light` / `github-dark-dimmed`).
- **Type-Safe Content Collections** - Structured `projects` and `writing` collections validated at build time with Astro Content Collections and Zod schemas.
- **Light & Dark Theme** - Instant theme initialization without flash of unstyled content (FOUC), using self-hosted fonts (`IBM Plex Sans`, `Inter`, `JetBrains Mono`).
- **Static & SEO Ready** - Zero-runtime-bloat static output (`output: 'static'`), Open Graph metadata, canonical URLs, `robots.txt`, and automatic XML sitemap generation via `@astrojs/sitemap`.
- **Automated CI/CD** - Built, type-checked (`astro check`), and deployed to GitHub Pages on every push to `main`.

---

## Tech Stack

| Layer              | Technology                                                                                                   |
| :----------------- | :----------------------------------------------------------------------------------------------------------- |
| **Framework**      | [Astro 5](https://astro.build) (`output: 'static'`, MDX, Content Collections)                                |
| **Styling**        | [Tailwind CSS v4](https://tailwindcss.com) (`@tailwindcss/vite`)                                             |
| **Typography**     | Self-hosted `@fontsource/ibm-plex-sans`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono` |
| **Math Rendering** | `remark-math`, `rehype-katex`, `katex`                                                                       |
| **Type Checking**  | TypeScript (`astro/tsconfigs/strict`) & `@astrojs/check`                                                     |
| **Deployment**     | GitHub Actions → GitHub Pages (also Vercel-compatible)                                                       |

---

## Project Structure

```text
.
├── .github/workflows/
│   └── deploy.yml             # CI/CD pipeline for GitHub Pages
├── public/
│   ├── fineco-agent/          # FinEco Agent static UI bundle, backend bridge & default backend config
│   ├── images/                # Static logos & certificate images
│   ├── CV.pdf                 # Downloadable PDF resume
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/            # Reusable UI, navigation, hero & archive components
│   ├── content/
│   │   ├── projects/          # Project entries (.md / .mdx)
│   │   └── writing/           # Technical notes, ML derivations & VMO articles (.md / .mdx)
│   ├── data/
│   │   ├── certificates.ts    # Certifications metadata
│   │   └── site.ts            # Profile, education, honors, self-study & CV data
│   ├── layouts/
│   │   └── BaseLayout.astro   # Shared document shell, theme script & layouts
│   ├── pages/
│   │   ├── index.astro        # Home page
│   │   ├── fineco-agent.astro # Embedded FinEco Agent workbench host (/fineco-agent)
│   │   ├── cv.astro           # Printable HTML CV & PDF download
│   │   ├── 404.astro          # Custom 404 page
│   │   ├── projects/          # Projects archive
│   │   └── writing/           # Writing archive & dynamic article pages
│   ├── styles/
│   │   └── global.css         # Theme tokens, academic prose & print styles
│   ├── utils/
│   │   └── paths.ts           # Base-path helper, date formatting & reading time
│   └── content.config.ts      # Zod schemas for Content Collections
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 22` (matches the GitHub Actions runtime)
- **npm**

### Local Development

```bash
git clone https://github.com/LeatuyrBertyk/LeatuyrBertyk.github.io.git
cd LeatuyrBertyk.github.io
npm install
npm run dev
```

The development server starts at `http://localhost:4321` by default.

### Available Scripts

| Command           | Description                                                        |
| :---------------- | :----------------------------------------------------------------- |
| `npm run dev`     | Start local Astro development server with hot reload               |
| `npm run check`   | Run TypeScript and Astro diagnostics (`astro check`)               |
| `npm run build`   | Type-check and build the production static site into `dist/`       |
| `npm run preview` | Serve the built `dist/` bundle locally to verify production output |

---

## Managing Content

### Profile, Education, Honors & CV

Edit [`src/data/site.ts`](src/data/site.ts) to update personal metadata, navigation links, education entries, awards, self-study items, and structured CV sections.

- **Portrait photo:** Place an image at `public/avatar.jpg` and set `avatar: '/avatar.jpg'` in `SITE` (leave `null` to use the built-in SVG artwork).
- **PDF CV:** Replace `public/CV.pdf` with your compiled resume PDF.
- **Certificates:** Add images under `public/images/certificates/` and register entries in [`src/data/certificates.ts`](src/data/certificates.ts).

### Projects

Add a `.md` or `.mdx` file inside `src/content/projects/`. Supported categories are `AI`, `Agent`, `Systems`, and `Tooling`. `demoUrl` accepts either an external `https://...` URL or an internal route such as `/fineco-agent` (with an optional `demoLabel`).

```markdown
---
title: "Project Title"
summary: "Concise one-line overview of the project."
category: "AI" # AI | Agent | Systems | Tooling
year: "2026"
status: "Active"
featured: true
order: 1
tech: ["Python", "PyTorch"]
highlights:
  - "Key architectural or empirical result."
repoUrl: "https://github.com/LeatuyrBertyk/repo-name"
demoUrl: "/fineco-agent" # optional internal route or external URL
demoLabel: "Launch App"  # optional custom button label
---

Detailed project notes here.
```

### Embedded FinEco Agent Workbench (`/fineco-agent`)

The **FinEco Agent** card in **Projects** launches the integrated workbench at [`/fineco-agent`](https://leatuyrbertyk.github.io/fineco-agent), hosted statically on GitHub Pages while delegating Python FastAPI execution (Hybrid RAG, Quant Sandbox, Typst PDF, DOCX/LaTeX export) to a Dockerized cloud backend over HTTPS + CORS:

- **Default cloud backend URL:** Configured in [`public/fineco-agent/config.js`](public/fineco-agent/config.js) (`window.__FINECO_DEFAULT_BACKEND_URL__`, pointing to `https://fineco-agent-backend.onrender.com`).
- **Owner protection (`APP_ACCESS_KEY`):** Visitors can browse the full workbench UI in read-only **Demo View** without accessing private projects or API quotas; the owner unlocks full AI + Supabase Storage persistent workspaces (`fineco_agent.db` + `workspace/`) by entering `APP_ACCESS_KEY` once via the **Owner Login** pill in the top bar (stored in `localStorage`).
- **Syncing UI updates:** After modifying the frontend in the sibling `FinEco-Agent` repository, run `make sync-portfolio` from `FinEco-Agent` to regenerate `public/fineco-agent/workbench/`.

### Writing & Technical Notes

Add a `.md` or `.mdx` file inside `src/content/writing/`. Equations wrapped in `$...$` (inline) or `$$...$$` (display) are rendered statically at build time with KaTeX.

```markdown
---
title: "Article Title"
description: "Short summary shown in the writing index and meta tags."
pubDate: 2026-12-24
tags: ["ML", "Optimization"]
draft: false
---

Write prose and LaTeX math directly, e.g. $\nabla_\theta \mathcal{L}(\theta) = 0$.
```

> Note: `/notes` automatically redirects to `/writing` (configured in `astro.config.mjs`).

---

## Deployment

### GitHub Pages (Recommended)

Deployment is automated via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Push commits to the `main` branch (or trigger the workflow manually via **Actions → Deploy Portfolio to GitHub Pages → Run workflow**).
2. In repository **Settings → Pages**:
   - Set **Source** to **GitHub Actions**.
   - Enable **Enforce HTTPS** so `http://` requests redirect cleanly to `https://`.
3. The workflow injects `SITE_URL` and `BASE_PATH` from `actions/configure-pages` automatically, supporting both root user sites (`https://leatuyrbertyk.github.io/`) and project subpaths (`https://<user>.github.io/<repo>/`).

### Vercel

Import the repository into Vercel using the default Astro preset:

- **Build command:** `npm run build`
- **Output directory:** `dist`

No additional configuration is required.

---

## Contact

- **Website:** [leatuyrbertyk.github.io](https://leatuyrbertyk.github.io)
- **GitHub:** [@LeatuyrBertyk](https://github.com/LeatuyrBertyk)
- **LinkedIn:** [Gia-Loc Phan](https://www.linkedin.com/in/gia-loc-phan-256510304/)
- **Email:** [phangialoc07@gmail.com](mailto:phangialoc07@gmail.com)
