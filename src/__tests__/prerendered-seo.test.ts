import { describe, expect, it } from 'vitest';
import { renderRoute } from '../entry-server';
import { buildCanonicalUrl, DEFAULT_SITE_URL, normalizeCanonicalPath } from '../config/site';
import { sitemapRoutes } from '../data/seoRoutes';
import { detectLanguageFromPath } from '../i18n/route';

/**
 * Crawlers read the prerendered HTML, not the client app. A route that exists in
 * App.tsx but is missing from entry-server.tsx is prerendered as "not found",
 * so check what is really rendered for every URL we submit in the sitemap.
 */
describe('prerendered sitemap pages', () => {
  const problems = sitemapRoutes.flatMap((route) => {
    const path = normalizeCanonicalPath(route);
    const { html } = renderRoute(path, detectLanguageFromPath(route));
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const found: string[] = [];
    if (canonical !== buildCanonicalUrl(DEFAULT_SITE_URL, path)) found.push(`${path}: canonical is ${canonical}`);
    if (/name="robots" content="noindex/.test(html)) found.push(`${path}: noindex`);
    if (/href="\/admin/.test(html)) found.push(`${path}: links to /admin`);
    return found;
  });

  it('are indexable, self-canonical and do not link to the admin panel', () => {
    expect(problems).toEqual([]);
  });
});
