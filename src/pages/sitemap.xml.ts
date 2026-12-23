import { abs, PAGE_KEYS, pagePath } from '../lib/site';

const alt = (l: string, p: string) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(p)}"/>`;
const url = (loc: string, alts: string[] = []) => `<url><loc>${abs(loc)}</loc>${alts.join('')}</url>`;

export function GET() {
  const home = [alt('x-default', ''), alt('en', 'en/'), alt('ar', 'ar/')];
  const urls = [url('', home), url('en/', home), url('ar/', home)];
  for (const k of PAGE_KEYS) {
    const a = [alt('x-default', pagePath(k, 'en')), alt('en', pagePath(k, 'en')), alt('ar', pagePath(k, 'ar'))];
    urls.push(url(pagePath(k, 'en'), a), url(pagePath(k, 'ar'), a));
  }
  for (const p of ['privacy.html', 'terms.html', 'support.html']) urls.push(url(p));
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
