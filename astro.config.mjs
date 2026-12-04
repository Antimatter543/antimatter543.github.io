// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import remarkTocInsert from './scripts/remark-toc-insert.mjs';
import remarkObsidianImages from './scripts/remark-obsidian-images.mjs';
import rehypeKatex from 'rehype-katex';
import sitemap from '@astrojs/sitemap';

// Redirect-only pages (old permalinks, moved projects, /blog) stay out of the sitemap.
const isRedirectPage = (page) => {
  const path = new URL(page).pathname;
  return (
    path === '/blog/' ||
    path === '/projects/' ||
    path.startsWith('/projects/') ||
    /^\/(blog\/)?\d{4}\/\d{2}\/\d{2}\//.test(path)
  );
};

// https://astro.build/config
export default defineConfig({
  base: '/',
  markdown: {
    remarkPlugins: [remarkMath, remarkObsidianImages, [remarkTocInsert, { heading: 'Contents' }]],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      // The old Jekyll site's code blocks were monokai on a dark slate.
      theme: 'monokai',
      wrap: true,
    },
  },
  site: 'https://antimatter543.github.io/',
  integrations: [sitemap({ filter: (page) => !isRedirectPage(page) })],
});
