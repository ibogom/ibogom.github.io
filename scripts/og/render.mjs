// Regenerates public/og-image.png and public/apple-touch-icon.png. Needs Playwright locally:
//   pnpm dlx playwright install chromium && node scripts/og/render.mjs
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const here = import.meta.dirname;
const out = resolve(here, '../../public');
const browser = await chromium.launch();
const jobs = [
  ['og.html', 'og-image.png', 1200, 630],
  ['icon.html', 'apple-touch-icon.png', 180, 180],
];
for (const [file, name, width, height] of jobs) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(resolve(here, file)).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(out, name) });
  await page.close();
}
await browser.close();
console.log('Rendered og-image.png and apple-touch-icon.png');
