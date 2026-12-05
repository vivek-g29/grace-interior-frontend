import { useEffect, useLayoutEffect, useState } from 'react';

let lastNav = 'push';
let restoring = false;
let handled = '';
const listeners = new Set();

const currentPath = () => window.location.pathname.replace(/\/+$/, '') || '/';
const snapshot = () => ({
  path: currentPath(),
  search: window.location.search,
  key: window.history.state?.key || 'first',
});

/** Scrolls to `y` (or to the element named by `hash`) and keeps correcting while the page finishes loading. */
function scrollWhenReady(y, hash) {
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  restoring = true;
  const events = ['wheel', 'touchstart', 'keydown', 'mousedown'];
  let observer = null;
  let timer = 0;

  const target = () => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) return el.getBoundingClientRect().top + window.scrollY;
    }
    return y;
  };
  const apply = () => window.scrollTo(0, target());
  const finish = () => {
    restoring = false;
    observer?.disconnect();
    window.clearTimeout(timer);
    events.forEach((ev) => window.removeEventListener(ev, finish));
    html.style.scrollBehavior = previous;
  };

  apply();
  if (y > 0 || hash) {
    observer = new ResizeObserver(apply);
    observer.observe(document.body);
    events.forEach((ev) => window.addEventListener(ev, finish, { passive: true }));
    timer = window.setTimeout(finish, 1500);
  } else {
    finish();
  }
}

/** Opens another page of the website without reloading it. */
export function navigate(to) {
  const url = new URL(to, window.location.href);
  window.history.replaceState({ ...(window.history.state || {}), scrollY: Math.round(window.scrollY) }, '');
  const idx = (window.history.state?.idx || 0) + 1;
  window.history.pushState({ idx, key: String(Date.now()) }, '', url.pathname + url.search + url.hash);
  lastNav = 'push';
  listeners.forEach((fn) => fn());
}

/** Call once at start-up: remembers every page's scroll position and turns site links into in-app navigation. */
export function installRouter() {
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

  let saveTimer = 0;
  window.addEventListener('scroll', () => {
    if (restoring) return;
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => {
      try {
        window.history.replaceState({ ...(window.history.state || {}), scrollY: Math.round(window.scrollY) }, '');
      } catch { /* browsers limit how often this may run */ }
    }, 120);
  }, { passive: true });

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a');
    if (!a || !a.getAttribute('href')) return;
    if (a.getAttribute('href').startsWith('#')) return;            // same-page anchors
    if (a.target && a.target !== '_self') return;                  // links that open a new tab
    if (a.hasAttribute('download')) return;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) return;             // tel:, mailto:, other websites
    if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
    e.preventDefault();
    navigate(url.pathname + url.search + url.hash);
  });
}

/** The current page address; changes when the visitor navigates, goes Back or goes Forward. */
export function useRoute() {
  const [route, setRoute] = useState(snapshot);

  useEffect(() => {
    const update = () => setRoute(snapshot());
    const onPop = () => { lastNav = 'pop'; update(); };
    window.addEventListener('popstate', onPop);
    listeners.add(update);
    return () => {
      window.removeEventListener('popstate', onPop);
      listeners.delete(update);
    };
  }, []);

  // runs before the screen is painted, so there is no visible jump
  useLayoutEffect(() => {
    const id = `${route.path}|${route.search}|${route.key}`;
    if (id === handled) return;
    const firstLoad = handled === '';
    handled = id;
    if (firstLoad) {
      const saved = window.history.state?.scrollY || 0;
      if (saved > 0) scrollWhenReady(saved, '');      // page refresh: stay where you were
      return;
    }
    if (lastNav === 'pop') scrollWhenReady(window.history.state?.scrollY || 0, window.location.hash);
    else scrollWhenReady(0, window.location.hash);
  }, [route.path, route.search, route.key]);

  return route;
}