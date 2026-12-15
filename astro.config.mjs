// @ts-check
import { rename, rmdir } from 'node:fs/promises';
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

// https://astro.build/config
export default defineConfig({
  fonts: [
      {
          provider: fontProviders.fontsource(),
          name: "Montserrat",
          cssVariable: "--font-normal",
          weights: [400, 700],
      },
      {
          provider: fontProviders.fontsource(),
          name: "OpenDyslexic",
          cssVariable: "--font-dyslexic",
          weights:[400, 700]
      }
],
site: 'https://simonjulia.hu/',
integrations: [sitemap({ filter: (page) => !page.includes('/404') }), localized404],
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
    },
  },
});