// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Rutas de los posts con `draft: true`. Astro 5 no aplica `draft` a las páginas
// de src/pages, así que se generan igualmente; aquí las sacamos del sitemap
// (BlogPost.astro además les pone noindex).
const BLOG_DIR = new URL('./src/pages/blog/', import.meta.url);
const draftBlogPaths = new Set(
  readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md'))
    .filter((file) => {
      const frontmatter = readFileSync(new URL(file, BLOG_DIR), 'utf-8').match(/^---\r?\n([\s\S]*?)\r?\n---/m);
      return frontmatter !== null && /^draft:\s*true\s*$/m.test(frontmatter[1]);
    })
    .map((file) => `/blog/${file.replace(/\.md$/, '')}`)
);

const isDraftPage = (page) => {
  const path = decodeURIComponent(new URL(page).pathname).replace(/\/$/, '');
  return draftBlogPaths.has(path.normalize('NFC'));
};

export default defineConfig({
  site: 'https://www.stibios.com', // ← obligatorio para que el sitemap sepa la URL base
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    react(),
    sitemap({
      lastmod: new Date(),
      changefreq: 'weekly',
      priority: 0.7,
      customPages: [],
      filter: (page) => !isDraftPage(page),
    }), // genera /sitemap-index.xml y /sitemap-0.xml con lastmod
  ]
});