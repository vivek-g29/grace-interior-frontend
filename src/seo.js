import { metaFor, OG_IMAGE } from './seo-data.js';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', content);
}

/** Updates <title>, description, canonical, Open Graph / Twitter and robots for the current route. */
export function applySeo(path) {
  const m = metaFor(path);
  document.title = m.title;
  setMeta('name', 'description', m.description);
  setMeta('name', 'robots', m.noindex ? 'noindex, follow' : 'index, follow');
  setMeta('property', 'og:title', m.title);
  setMeta('property', 'og:description', m.description);
  setMeta('property', 'og:url', m.canonical);
  setMeta('property', 'og:image', OG_IMAGE);
  setMeta('name', 'twitter:title', m.title);
  setMeta('name', 'twitter:description', m.description);
  setMeta('name', 'twitter:image', OG_IMAGE);
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
  link.href = m.canonical;
}
