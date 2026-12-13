import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import discovery, { publishedArticles, directoryFor, sitemapFor } from '../api/discovery.js';

const reply = () => ({
  headers: {}, code: undefined, body: undefined,
  setHeader(k, v) { this.headers[k] = v; },
  status(c) { this.code = c; return this; },
  end(b) { this.body = b; return this; }
});
const hit = (view, method = 'GET') => discovery({ method, query: { view } }, reply());

test('Routes are distinct from files and do not replace article or cron routing', () => {
  const config = JSON.parse(readFileSync('vercel.json'));
  for (const [source, dest] of [['/blog','/api/discovery?view=archive'], ['/sitemap.xml','/api/discovery?view=sitemap'], ['/blog/:slug','/api/blog?slug=:slug']]) {
    assert.equal(config.rewrites.find(row => row.source === source)?.destination, dest);
  }
  assert.ok(config.crons.some(row => row.path === '/api/auto-publish'));
});

test('Published-only feed pages past 500 rows, safely labels links, and deduplicates slugs', async (t) => {
  const offsets = [];
  t.mock.method(globalThis, 'fetch', async url => {
    assert.equal(url.searchParams.get('published'), 'eq.true');
    const offset = Number(url.searchParams.get('offset'));
    offsets.push(offset);
    return Response.json(offset === 0 ? Array.from({ length: 500 }, (_, i) => ({ slug: 'blog-' + i })) : [
      { slug: 'blog-1', title: 'duplicate' }, { slug: 'separator', title: '<A & B> | हिंदी' },
      { slug: '../escape', title: 'invalid' }, null
    ]);
  });
  const articles = await publishedArticles();
  assert.deepEqual(offsets, [0, 500]);
  assert.equal(articles.length, 501);
  const html = directoryFor(articles);
  assert.match(html, /href="\/blog\/separator">&lt;A &amp; B&gt;<\/a>/);
  assert.doesNotMatch(html, /duplicate|invalid/);
});

test('Sitemap and initial archive HTML include the same new article, use one domain, and preserve the existing interface', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json([{ slug: 'test-article', title: 'Test Article' }]));
  const archive = await hit('archive');
  const sitemap = await hit('sitemap');
  assert.equal(archive.code, 200);
  assert.match(archive.body, /href="\/blog\/test-article">Test Article<\/a>/);
  assert.match(archive.body, /id="blogGrid"/);
  assert.match(archive.body, /rel="canonical" href="https:\/\/www\.vkstech\.com\/blog"/);
  assert.equal(sitemap.code, 200);
  assert.match(sitemap.headers['Content-Type'], /application\/xml/);
  assert.match(sitemap.body, /<loc>https:\/\/www\.vkstech\.com\/blog\/test-article<\/loc>/);
  assert.doesNotMatch(sitemap.body, /manpower\.vkstech\.com|\/admin|resume-builder/);
  assert.equal((await hit('archive', 'HEAD')).body, undefined);
  assert.equal((await hit('sitemap', 'POST')).code, 405);
  assert.equal((await hit('unrecognized')).code, 404);
  assert.equal((sitemapFor(['/one','/one'], []).match(/<loc>/g) || []).length, 1);
});

test('Feed outages leave archive shell working, while sitemap returns retryable 503', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 502 }));
  t.mock.method(console, 'error', () => {});
  const archive = await hit('archive');
  assert.equal(archive.code, 200);
  assert.equal(archive.headers['Cache-Control'], 'no-store');
  assert.match(archive.body, /id="blogGrid"/);
  const sitemap = await hit('sitemap');
  assert.equal(sitemap.code, 503);
  assert.equal(sitemap.headers['Retry-After'], '120');
});
