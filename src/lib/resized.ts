/*
  Build-time resize for card and hero images. PosterCard and the homepage
  hero used to take `images[0].src.src`, the original full-size asset (some
  are 2500px and ~300KB). This runs the same sharp pipeline the galleries
  use and returns a URL to a smaller WebP rendition, plus its dimensions.
  Width only, so the aspect ratio is preserved (no crop at build time);
  never upscales past the source width.
*/
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export async function resized(src: ImageMetadata | undefined, width: number) {
  if (!src) return undefined;
  const w = Math.min(width, src.width);
  const img = await getImage({ src, width: w });
  return { src: img.src, width: w, height: Math.round((w * src.height) / src.width) };
}
