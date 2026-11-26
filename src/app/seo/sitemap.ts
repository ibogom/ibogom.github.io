import { SITE_URL } from '@/shared/config/site';

export function buildSitemap(lastmod = new Date().toISOString().slice(0, 10)): string {
  const urls = [
    { loc: SITE_URL, priority: '1.0' },
    { loc: `${SITE_URL}llms.txt`, priority: '0.5' },
    { loc: `${SITE_URL}llms-full.txt`, priority: '0.5' },
  ];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url><loc>${u.loc}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>${u.priority}</priority></url>`,
    ),
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRobotsTxt(): string {
  return [
    '# Everyone is welcome, including AI crawlers: this is a public CV.',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}sitemap.xml`,
    '',
  ].join('\n');
}
