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

// Fecha real de última modificación de cada post (`lastModified` o, si no hay,
// `date`), para que el `lastmod` del sitemap sea una señal fiable en vez de la
// fecha del build.
const readFrontmatterField = (frontmatter, field) =>
  frontmatter.match(new RegExp(`^${field}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})["']?\\s*$`, 'm'))?.[1];

const blogLastmod = new Map(
  readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const frontmatter = readFileSync(new URL(file, BLOG_DIR), 'utf-8').match(/^---\r?\n([\s\S]*?)\r?\n---/m)?.[1] ?? '';
      const lastmod = readFrontmatterField(frontmatter, 'lastModified') ?? readFrontmatterField(frontmatter, 'date');
      return [`/blog/${file.replace(/\.md$/, '')}`.normalize('NFC'), lastmod];
    })
    .filter(([path, lastmod]) => lastmod && !draftBlogPaths.has(path))
);

// El índice del blog cambia cuando se publica o actualiza un post.
const latestPostDate = [...blogLastmod.values()].sort().at(-1);

const lastmodFor = (url) => {
  const path = decodeURIComponent(new URL(url).pathname).replace(/\/$/, '').normalize('NFC');
  if (blogLastmod.has(path)) return blogLastmod.get(path);
  if (path === '/blog') return latestPostDate;
  return undefined; // sin fecha fiable: mejor omitir lastmod que inventarlo
};

export default defineConfig({
  site: 'https://www.stibios.com', // ← obligatorio para que el sitemap sepa la URL base
  // Todas las URLs terminan en "/": coincide con el canonical, el sitemap y
  // `"trailingSlash": true` de vercel.json (que redirige las URLs sin barra).
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    react(),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      customPages: [],
      filter: (page) => !isDraftPage(page),
      serialize: (item) => {
        const lastmod = lastmodFor(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }), // genera /sitemap-index.xml y /sitemap-0.xml
  ]
});