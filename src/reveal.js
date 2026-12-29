import { useEffect } from 'react';

const TARGETS = '#top section, #top article, #top h1:not(.g-title), #top h2, #top h3, #top .g-card, .g-fgrid > *';

// Slides elements up as they scroll into view.
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        // the home hero already has its own animation
        if (e.target.matches('.g-hero')) return;
        e.target.animate(
          [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 800, easing: 'ease' }
        );
      });
    });
    const watch = () => document.querySelectorAll(TARGETS).forEach((el) => {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
    watch();
    const mo = new MutationObserver(watch); // new pages and filtered items
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}
