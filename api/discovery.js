import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SUPABASE_URL, SUPABASE_ANON_KEY, SITE_URL } from '../lib/blog-source.mjs';

const sitemapPages = [
  "/",
  "/calculators",
  "/calculators/film-roll-weight",
  "/calculators/gsm-to-micron",
  "/calculators/met-capacity",
  "/calculators/min-manpower",
  "/calculators/roll-length",
  "/apps",
  "/blog",
  "/downloads",
  "/youtube",
  "/people",
  "/offer",
  "/consulting",
  "/calculators/roll-od",
  "/calculators/yield",
  "/calculators/machine-utilisation",
  "/calculators/cost-sqm",
  "/calculators/met-conversion-cost",
  "/calculators/converting-capacity",
  "/business-information"
];

const marker = '<!-- PUBLISHED_ARTICLE_DIRECTORY -->';
const pageSize = 500;
const directories = {
  archive: 'text/html; charset=utf-8',
  sitemap: 'application/xml; charset=utf-8'
};

const escape = (value) => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);
const pathFor = ({ slug }) => '/blog/' + encodeURIComponent(slug);


export async function publishedArticles() {
  const unique = new Map();
  const signal = AbortSignal.timeout(5500);
  // A stable sort is required so range requests don't overlap at tied timestamps.
  for (let start = 0; start < 50000; start += pageSize) {
    const url = new URL('/rest/v1/blogs', SUPABASE_URL);
    url.search = new URLSearchParams({
      select: 'slug,title', published: 'eq.true', order: 'created_at.desc,id.desc',
      offset: String(start), limit: String(pageSize)
    });
    const response = await fetch(url, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: 'Bearer ' + SUPABASE_ANON_KEY },
      signal
    });
    if (!response.ok) throw new Error('Blog catalog unavailable: ' + response.status);
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error('Invalid blog catalog response');
    for (const row of rows) {
      const { slug, title } = row || {};
      if (typeof slug !== 'string' || !/^[a-z0-9][a-z0-9_-]*$/i.test(slug) || unique.has(slug)) continue;
      const label = typeof title === 'string' && title.split('|')[0].trim();
      unique.set(slug, { slug, title: label || slug.replace(/[-_]/g, ' ') });
    }
    if (rows.length < pageSize) return [...unique.values()];
  }
  throw new Error('Blog catalog exceeds sitemap safety limit');
}

export function directoryFor(articles) {
  if (!articles.length) return '';
  return '<details class="article-directory"><summary>Browse all ' + articles.length +
    ' articles by title</summary><ul>' +
    articles.map(article => '<li><a href="' + pathFor(article) + '">' + escape(article.title) + '</a></li>').join('') +
    '</ul></details>';
}

export function sitemapFor(pages, articles) {
  const paths = [...new Set([...pages, ...articles.map(pathFor)])];
  if (paths.length > 50000) throw new Error('Sitemap exceeds 50,000 URLs');
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map(path => '  <url><loc>' + escape(SITE_URL + path) + '</loc></url>\n').join('') + '</urlset>\n';
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const view = req.query.view;
  if (view !== 'archive' && view !== 'sitemap') return res.status(404).end();

  const render = async (body, cache = true) => {
    res.setHeader('Content-Type', directories[view]);
    res.setHeader('Cache-Control', cache ? 'public, max-age=0, s-maxage=120, stale-while-revalidate=300' : 'no-store');
    return res.status(200).end(req.method === 'HEAD' ? undefined : body);
  };
  try {
    if (view === 'archive') {
      const template = await readFile(join(process.cwd(), 'lib', 'blog-template.txt'), 'utf8');
      if (!template.includes(marker)) throw new Error('Article directory marker missing');
      try {
        const articles = await publishedArticles();
        return render(template.replace(marker, () => directoryFor(articles)));
      } catch (error) {
        // Keep the existing interactive archive available if the server feed has a transient error.
        console.error(error.message);
        return render(template, false);
      }
    }
    return render(sitemapFor(sitemapPages, await publishedArticles()));
  } catch (error) {
    console.error(error.message);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Retry-After', '120');
    return res.status(503).end(req.method === 'HEAD' ? undefined : 'Temporarily unavailable');
  }
}
