import type { ImageMetadata } from 'astro';

const assetModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/*.{png,jpg,jpeg,webp,avif}',
  { eager: true }
);

/**
 * Resuelve una ruta de portada del frontmatter (por ejemplo `src/assets/blog-xxx.png`)
 * al ImageMetadata de `astro:assets`, o devuelve `undefined` si es una imagen pública (`/img/...`).
 */
export function resolveBlogAsset(imagePath?: string): ImageMetadata | undefined {
  if (!imagePath) return undefined;
  const normalized = imagePath.replace(/^\/?src\//, '../');
  return assetModules[normalized]?.default;
}
