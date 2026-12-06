// Runs after `vite build`:
//  1) writes dist/<route>/index.html for every page, each with its own <title>, description, canonical, OG tags
//     (so Google and social previews see the right data even before JavaScript runs)
//  2) writes dist/sitemap.xml
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROUTES, SITE_URL, OG_IMAGE } from '../src/seo-data.js';

const DIST = process.env.DIST_DIR || 'dist';
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function swap(html, re, replacement, label) {
  if (!re.test(html)) throw new Error(`postbuild: could not find ${label} in dist/index.html`);
  return html.replace(re, () => replacement);
}

function render(route) {
  const url = SITE_URL + (route.path === '/' ? '/' : route.path);
  let h = template;
  h = swap(h, /<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`, '<title>');
  h = swap(h, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(route.description)}" />`, 'description');
  h = swap(h, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`, 'canonical');
  h = swap(h, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(route.title)}" />`, 'og:title');
  h = swap(h, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(route.description)}" />`, 'og:description');
  h = swap(h, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`, 'og:url');
  h = swap(h, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${esc(route.title)}" />`, 'twitter:title');
  h = swap(h, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${esc(route.description)}" />`, 'twitter:description');
  return h;
}

let pages = 0;
for (const route of ROUTES) {
  const html = render(route);
  if (route.path === '/') { writeFileSync(join(DIST, 'index.html'), html); }
  else { const dir = join(DIST, route.path); mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, 'index.html'), html); }
  pages++;
}

const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.filter((r) => r.sitemap).map((r) =>
  `  <url><loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`);
writeFileSync(join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);

console.log(`postbuild: ${pages} pages prerendered, ${urls.length} URLs in sitemap.xml (og image: ${OG_IMAGE})`);
