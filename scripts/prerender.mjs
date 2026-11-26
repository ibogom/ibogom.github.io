// Post-build step: renders the app to static HTML and generates SEO/LLM files from the same data.
// Usage: node scripts/prerender.mjs  (after `vite build` and `vite build --ssr`)
import { readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const serverEntry = resolve(root, 'dist-ssr/entry-server.js');

const server = await import(pathToFileURL(serverEntry).href);
const template = await readFile(resolve(dist, 'index.html'), 'utf8');

// Content Security Policy for the static build only (the dev server needs inline HMR scripts).
// GitHub Pages can't send headers, so it goes in a meta tag; frame-ancestors is not allowed there.
// style-src needs 'unsafe-inline' for Framer Motion's inline transforms and the GlassiFy filter.
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "worker-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ');
const securityMeta = [
  `<meta http-equiv="Content-Security-Policy" content="${csp}" />`,
  '<meta name="referrer" content="strict-origin-when-cross-origin" />',
].join('\n    ');

const html = template
  .replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${securityMeta}`)
  .replaceAll('__SITE_URL__', server.SITE_URL)
  .replace('<!--app-html-->', server.render())
  .replace('<!--json-ld-->', server.buildJsonLd());

await writeFile(resolve(dist, 'index.html'), html);
await writeFile(resolve(dist, 'llms.txt'), server.buildLlmsTxt());
await writeFile(resolve(dist, 'llms-full.txt'), server.buildLlmsFullTxt());
await writeFile(resolve(dist, 'sitemap.xml'), server.buildSitemap());
await writeFile(resolve(dist, 'robots.txt'), server.buildRobotsTxt());
// GitHub Pages serves 404.html for unknown paths; the SPA has one route, so reuse the page.
await writeFile(
  resolve(dist, '404.html'),
  html.replace(
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    '<meta name="robots" content="noindex" />',
  ),
);
await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true });

console.log(
  `Prerendered for ${server.SITE_URL}: index.html, 404.html, llms.txt, llms-full.txt, sitemap.xml, robots.txt`,
);
