// @ts-check
import { readFile, rename, rmdir } from 'node:fs/promises';
import { defineConfig, fontProviders } from 'astro/config';

import sitemap from "@astrojs/sitemap";

// Cloudflare Pages serves the closest 404.html up the directory tree, but Astro
// only writes that filename for the root page: /hu/404 becomes hu/404/index.html.
/** @type {import('astro').AstroIntegration} */
const localized404 = {
  name: 'localized-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      for (const lang of ['en', 'hu']) {
        await rename(new URL(`${lang}/404/index.html`, dir), new URL(`${lang}/404.html`, dir));
        await rmdir(new URL(`${lang}/404/`, dir));
      }
    },
  },
};

/**
 * Last modified date of a blog post, read from its frontmatter: `updated` if
 * set, otherwise `date`. Content collections aren't available in this file.
 * @param {string} lang
 * @param {string} slug
 */
const getPostLastmod = async (lang, slug) => {
  const post = await readFile(new URL(`./src/content/blog/${lang}/${slug}.md`, import.meta.url), 'utf-8');
  const frontmatter = post.split('---')[1];
  const getDate = (/** @type {string} */ key) =>
    frontmatter.match(new RegExp(`^${key}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
  return getDate('updated') ?? getDate('date');
};

// https://astro.build/config
export default defineConfig({
  fonts: [
      {
          provider: fontProviders.fontsource(),
          name: "Montserrat",
          cssVariable: "--font-normal",
          weights: [400, 700],
          styles: ["normal"],
          // latin-ext has the Hungarian ő and ű.
          subsets: ["latin", "latin-ext"],
          fallbacks: ["sans-serif"],
      },
      {
          provider: fontProviders.fontsource(),
          name: "OpenDyslexic",
          cssVariable: "--font-dyslexic",
          weights: [400, 700],
          styles: ["normal"],
          fallbacks: ["sans-serif"],
      }
],
site: 'https://simonjulia.hu/',
integrations: [
  sitemap({
    // The root URL only redirects to /en/.
    filter: (page) => page !== 'https://simonjulia.hu/' && !page.includes('/404'),
    serialize: async (item) => {
      const [, lang, slug] = item.url.match(/\/(en|hu)\/blog\/([^/]+)\/$/) ?? [];
      return slug ? { ...item, lastmod: await getPostLastmod(lang, slug) } : item;
    },
  }),
  localized404,
],
markdown: {
  // Shiki highlights tokens with inline `style="color:..."` attributes, which
  // CSP hash/nonce sources can't cover (they only apply to <style> elements,
  // not style attributes). Prism highlights via CSS classes instead, so a
  // self-hosted stylesheet (src/styles/prism-theme.css, imported by
  // MarkdownLayout.astro) handles it without 'unsafe-hashes'.
  syntaxHighlight: 'prism',
},
image: {
  // Lets <Image format="webp"> rasterize SVG sources (used for the LCP
  // digital garden illustration, whose blur filters are costly to paint).
  // Safe here: only our own local SVGs are processed, at build time.
  dangerouslyProcessSVG: true,
},
build: {
  // The site's CSS is small (~5 KB per page): inline it so it doesn't block
  // first render. Astro's CSP feature hashes these <style> blocks automatically.
  inlineStylesheets: 'always',
},
security: {
    csp: {
      // Astro auto-adds hashes for its own inline scripts/styles.
      // Add directives it doesn't manage:
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // Cloudflare injects its Web Analytics script at the edge. It reports to
      // /cdn-cgi/rum on this domain, which connect-src 'self' already covers.
      // Setting resources replaces Astro's default, so 'self' must be listed.
      scriptDirective: {
        resources: ["'self'", "https://static.cloudflareinsights.com"],
      },
    },
  },
});