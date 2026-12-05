import { useEffect, useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchReviews } from '../api.js';
import { FALLBACK_REVIEWS } from '../data/fallback.js';
import { cached, remember } from '../cache.js';

const REVIEW_COUNT = '3,221+';
const AVATARS = ['#6a3fd1', '#d9482f', '#2457d6', '#0e9f8e', '#c26a0a'];
const GOOGLE_LETTERS = [['G', '#4285F4'], ['o', '#EA4335'], ['o', '#FBBC05'], ['g', '#4285F4'], ['l', '#34A853'], ['e', '#EA4335']];

function GoogleG() {
  return (
    <svg className="rv-g" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function Stars({ value }) {
  return (
    <span className="rv-stars" aria-label={`${value} stars`}>
      {[0, 1, 2, 3, 4].map((n) => (
        <Star key={n} fill={n < value ? 'currentColor' : 'none'} />
      ))}
    </span>
  );
}

const perViewNow = () => (window.innerWidth >= 900 ? 3 : window.innerWidth >= 600 ? 2 : 1);

export default function Reviews({ site }) {
  const [reviews, setReviews] = useState(() => cached('reviews', FALLBACK_REVIEWS));
  const [page, setPage] = useState(0);
  const [perView, setPerView] = useState(perViewNow);

  useEffect(() => {
    fetchReviews()
            .then((data) => { if (data?.length) { setReviews(data); remember('reviews', data); } })
      .catch(() => { /* keep fallback */ });
  }, []);

  useEffect(() => {
    const onResize = () => setPerView(perViewNow());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const pages = Math.max(1, Math.ceil(reviews.length / perView));
  const current = Math.min(page, pages - 1);
  // the last page always shows a full row of cards
  const start = Math.min(current * perView, Math.max(0, reviews.length - perView));
  const visible = reviews.slice(start, start + perView);
  const go = (n) => setPage((n + pages) % pages);

  // auto-advance (unless the visitor prefers reduced motion)
  useEffect(() => {
    if (pages < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setPage((p) => (Math.min(p, pages - 1) + 1) % pages), 6000);
    return () => clearInterval(id);
  }, [pages, current]);

  return (
    <section className="block alt">
      <div className="wrap">
        <div className="rv-pill">
          <span className="goog" aria-label="Google">
            {GOOGLE_LETTERS.map(([ch, color], i) => <span key={i} style={{ color }}>{ch}</span>)}
          </span>
          <i className="sep" />
          <span>Reviews</span>
        </div>

        <div className="sec-head" style={{ marginBottom: 10 }}>
          <h2>What our customers say</h2>
        </div>
        <div className="rv-rating">
          <b>4.9</b>
          <div>
            <Stars value={5} />
            <small>Based on {REVIEW_COUNT} reviews</small>
          </div>
        </div>

        <div className="rv-grid" key={current} style={{ gridTemplateColumns: `repeat(${perView}, 1fr)` }} aria-live="polite">
          {visible.map((r, i) => (
            <article className="rv-card" key={r.id}>
              <div className="rv-top">
                <span className="rv-av" style={{ background: AVATARS[(start + i) % AVATARS.length] }}>{r.initials}</span>
                <div className="rv-who">
                  <div className="nm">{r.name}</div>
                  <div className="loc">{r.location} · {r.timeAgo}</div>
                </div>
                <GoogleG />
              </div>
              <Stars value={r.rating} />
              <p>{r.comment}</p>
            </article>
          ))}
        </div>

        <div className="rv-actions">
          <a className="rv-write" href={site.reviewUrl} target="_blank" rel="noopener noreferrer">
            <GoogleG /> Write a Review on Google
          </a>

          {pages > 1 && (
            <div className="rv-nav">
              <button type="button" className="rv-arrow" aria-label="Previous reviews" onClick={() => go(current - 1)}>
                <ChevronLeft />
              </button>
              <div className="rv-dots" role="group" aria-label="Choose reviews">
                {Array.from({ length: pages }, (_, i) => (
                  <button key={i} type="button" aria-label={`Reviews page ${i + 1}`}
                          aria-current={i === current} onClick={() => setPage(i)} />
                ))}
              </div>
              <button type="button" className="rv-arrow" aria-label="Next reviews" onClick={() => go(current + 1)}>
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}