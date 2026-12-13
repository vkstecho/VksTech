// Run from the repo root: node scripts/refresh-search-discovery.mjs
// Read the same published-only catalog as the public blog, then update static files.
import { readFileSync, writeFileSync } from 'node:fs';

const site = 'https://www.vkstech.com';
const server = readFileSync('api/blog.js', 'utf8');
const endpoint = server.match(/^const SUPABASE_URL = '([^']+)'/m)?.[1];
const anon = server.match(/^const SUPABASE_ANON_KEY = '([^']+)'/m)?.[1];
if (!endpoint || !anon) throw Error('Could not locate the public blog catalog configuration.');

function escape(s) {
  const replacements = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
  return String(s).replace(/[&<>"']/g, c => replacements[c]);
}

const entries = new Map();
const signal = AbortSignal.timeout(12000);
const pageSize = 200;
let finished = false;
for (let offset = 0; offset < 49800; offset += pageSize) {
  const url = new URL('/rest/v1/blogs', endpoint);
  url.search = new URLSearchParams({
    select: 'slug,title', published: 'eq.true', order: 'created_at.desc,id.desc',
    limit: String(pageSize), offset: String(offset)
  });
  const response = await fetch(url, { signal, headers: { apikey: anon, Authorization: 'Bearer ' + anon } });
  if (!response.ok) throw Error('Published catalog returned HTTP ' + response.status);
  const rows = await response.json();
  if (!Array.isArray(rows)) throw Error('Unexpected published catalog response.');
  for (const row of rows) {
    if (!row || typeof row.slug !== 'string' || !/^[a-z0-9][a-z0-9_-]*$/i.test(row.slug) || entries.has(row.slug)) continue;
    const title = typeof row.title === 'string' ? row.title.split('|')[0].trim() : '';
    entries.set(row.slug, title || row.slug.replace(/[_-]/g, ' '));
  }
  if (rows.length < pageSize) { finished = true; break; }
}
if (!finished || entries.size < 110) throw Error('Catalog response looks incomplete. Static files were left unchanged.');

const archive = readFileSync('blog.html', 'utf8');
const existingSitemap = readFileSync('sitemap.xml', 'utf8');
const marker = /<!-- SEARCH DIRECTORY START -->[\s\S]*?<!-- SEARCH DIRECTORY END -->/;
if (!marker.test(archive)) throw Error('Missing article directory markers.');
const landing = [...existingSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([,u]) => u)
  .filter(u => u.startsWith(site+'/') && !u.startsWith(site+'/blog/'));
if (landing.length < 20) throw Error('Missing static landing pages.');
const articleUrls = [...entries.keys()].map(slug => site + '/blog/' + encodeURIComponent(slug));
const urls = [...new Set([...landing, ...articleUrls])];
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + urls.map(u => '  <url><loc>' + escape(u) + '</loc></url>\n').join('') + '</urlset>\n';
const directory = '<!-- SEARCH DIRECTORY START -->\n<details class="article-directory"><summary>Browse all ' + entries.size + ' articles by title</summary>\n<ul>\n'
  + [...entries].map(([slug,title]) => '  <li><a href="/blog/' + encodeURIComponent(slug) + '">' + escape(title) + '</a></li>\n').join('')
  + '</ul></details>\n<!-- SEARCH DIRECTORY END -->';
writeFileSync('blog.html', archive.replace(marker, () => directory));
writeFileSync('sitemap.xml', xml);
console.log('Refreshed ' + entries.size + ' article links and ' + urls.length + ' sitemap URLs.');
