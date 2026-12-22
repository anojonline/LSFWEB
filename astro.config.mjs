// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import rehypeBase from './src/lib/rehype-base.mjs';

const base = process.env.BASE_PATH || '/';

// The deploy workflow sets SITE_URL and BASE_PATH from the repository's GitHub Pages settings,
// so the same code works at username.github.io/REPO and at opensource.lk.
export default defineConfig({
  site: process.env.SITE_URL || 'https://opensource.lk',
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: { processor: unified({ rehypePlugins: [[rehypeBase, { base }]] }) },
});
