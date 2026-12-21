# Academic & Engineering Portfolio — Phan Gia Lộc (`LeatuyrBertyk`)

Minimalist, static academic portfolio built with **Astro 5**, **Tailwind CSS v4**, **Astro Content Collections**, and native **KaTeX** math rendering (`remark-math` + `rehype-katex`).

## Local Development

```bash
npm install
npm run dev
```

Build and type-check for production:

```bash
npm run build
npm run preview
```

## Updating Content

- **Profile, Links & CV Metadata:** Edit `src/data/site.ts`.
  - To add a portrait photo, place your image in `public/avatar.jpg` and set `avatar: '/avatar.jpg'` in `SITE`.
  - To update the downloadable PDF CV, replace `public/CV.pdf` with your compiled PDF.
- **Projects:** Add or edit Markdown/MDX files in `src/content/projects/`. Supported categories: `AI/ML`, `Systems/C++`, `Math/Tools`.
- **Writing & Notes:** Add or edit Markdown/MDX files in `src/content/writing/`. Inline (`$...$`) and display (`$$...$$`) LaTeX equations render automatically at build time with KaTeX.

## Deployment

### GitHub Pages (Included Workflow)

1. Push this repository to GitHub (`main` branch).
2. In repository **Settings -> Pages**, set **Source** to **GitHub Actions**.
3. `.github/workflows/deploy.yml` automatically configures `SITE_URL` and `BASE_PATH` for both user sites (`leatuyrbertyk.github.io`) and project subpaths (`leatuyrbertyk.github.io/portfolio`).

### Vercel

Import the repository into Vercel with default Astro settings (`npm run build`, output directory `dist`). No extra configuration is required.
