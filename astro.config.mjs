import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// The deploy workflow sets SITE_URL and BASE_PATH from the repository's
// GitHub Pages settings, so renaming the repo or adding a custom domain
// needs no change here. Locally the site runs at the root.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    // Formulas ($...$ and $$...$$) become HTML at build time. `strict: false` allows Vietnamese in \text{}.
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [[rehypeKatex, { strict: false }]] }),
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
    },
  },
});
