import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Pages the sitemap should never list: the CMS admin, plus any collection
// entry still marked `draft: true`. Drafts are already noindexed per page,
// but listing them in the sitemap sends search engines mixed signals once
// NOINDEX_SITE is off. Read straight from the frontmatter so this needs no
// upkeep: clear a draft flag and the page joins the sitemap on next build.
const draftPaths = ['projects', 'commercial', 'writing'].flatMap((collection) => {
  const dir = new URL(`./src/content/${collection}/`, import.meta.url);
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .filter((f) => /^draft:\s*true\s*$/m.test(readFileSync(new URL(f, dir), 'utf8').split(/^---\s*$/m)[1] ?? ''))
    .map((f) => `/${collection}/${f.replace(/\.md$/, '')}/`);
});
const excluded = ['/admin/', ...draftPaths];

export default defineConfig({
  site: 'https://www.james-kendall.co.uk',
  integrations: [sitemap({ filter: (page) => !excluded.includes(new URL(page).pathname) })],
  image: {
    // Local image optimisation via sharp. Responsive AVIF/WebP generated at build.
  },
  build: {
    inlineStylesheets: 'auto',
  },
  // Same sandbox constraint as VITE_CACHE_DIR below: unset locally, no effect.
  ...(process.env.ASTRO_OUT_DIR ? { outDir: process.env.ASTRO_OUT_DIR } : {}),
  vite: {
    // Claude's sandbox cannot delete cache files created by earlier sessions.
    // VITE_CACHE_DIR relocates the cache there; unset locally, so no effect
    // on builds run on James's machine.
    ...(process.env.VITE_CACHE_DIR ? { cacheDir: process.env.VITE_CACHE_DIR } : {}),
  },
});
