// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Supports both root deployments (Vercel, username.github.io) and subpath deployments
// (username.github.io/repo-name) via environment variables in CI.
const site = process.env.SITE_URL || 'https://leatuyrbertyk.github.io';
const base = process.env.BASE_PATH || '/';
const writingRedirectTarget = base.endsWith('/') ? `${base}writing` : `${base}/writing`;

export default defineConfig({
  site,
  base,
  output: 'static',
  redirects: {
    '/notes': writingRedirectTarget,
  },
  integrations: [
    mdx(),
    sitemap(),
  ],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [
      [
        rehypeKatex,
        {
          strict: false,
          throwOnError: false,
        },
      ],
    ],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      wrap: true,
    },
  },
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
