import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';

import { App } from './app';

export { buildLlmsFullTxt, buildLlmsTxt } from './seo/llms';
export { buildJsonLd } from './seo/json-ld';
export { buildRobotsTxt, buildSitemap } from './seo/sitemap';
export { SITE_URL } from '@/shared/config/site';

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
