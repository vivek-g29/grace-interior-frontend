// import { useEffect, useMemo, useState } from 'react';
// import { fetchWorkItems } from '../api.js';
// import { FALLBACK_WORK } from '../data/fallback.js';
// import Media from './Media.jsx';
// import { Zap, RefreshCw, Wrench, Package, Building2, BadgeCheck, Phone } from 'lucide-react';

// const FILTERS = [
//   { id: 'all', label: 'All Work', icon: Zap },
//   { id: 'ba', label: 'Before & After', icon: RefreshCw },
//   { id: 'prog', label: 'In Progress', icon: Wrench },
//   { id: 'inst', label: 'Installations', icon: Package },
//   { id: 'villa', label: 'Villa Renovation', icon: Building2 },
// ];

// export default function ProofOfWork({ site }) {
//   const [items, setItems] = useState(FALLBACK_WORK);
//   const [filter, setFilter] = useState('all');

//   useEffect(() => {
//     fetchWorkItems()
//       .then((data) => { if (data?.length) setItems(data); })
//       .catch(() => { /* keep fallback */ });
//   }, []);

//   const visible = useMemo(
//     () => (filter === 'all' ? items : items.filter((i) => i.category === filter)),
//     [items, filter]
//   );

//   return (
//     <section className="block">
//       <div className="wrap">
//         <span className="eyebrow">Verified Proof of Work</span>
//         <div className="sec-head">
//           <h2>Real Jobs. Real Results.</h2>
//           <p>
//             Every service we complete is documented. No stock photos — these are actual jobs done by our
//             technicians across Dubai.
//           </p>
//         </div>

//         <div className="filters">
//           {FILTERS.map((f) => (
//             <button key={f.id} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
//               <f.icon /> {f.label}
//             </button>
//           ))}
//         </div>

//         <div className="gallery">
//           {visible.map((w) => (
//             <figure className="item" key={w.id}>
//               {/* <div className="media"> */}
//               <div className={`media${w.category === 'ba' ? ' wide' : ''}`}>
//                 {w.tag && <span className="tag">{w.tag}</span>}
//                 <Media item={w} />
//               </div>
//               <figcaption className="cap">
//                 <h4>{w.title}</h4>
//                 {w.subtitle && <p>{w.subtitle}</p>}
//               </figcaption>
//             </figure>
//           ))}
//         </div>

//         <div className="proof-note">
//          <b><BadgeCheck /> Every photo is real. Every video is ours.</b>
//           <span>No stock images. No fake before/afters.</span>
//         </div>
//         <div className="seen">
//           <p>Seen enough?</p>
//           <a className="btn btn-blue" href={`tel:${site.phone}`}><Phone /> Book a Technician</a>
//         </div>
//       </div>
//     </section>
//   );
// }



import { useEffect, useMemo, useState } from 'react';
import {
  Zap, RefreshCw, Wrench, Package, Building2, Check, Phone, Play, Maximize2, X,
} from 'lucide-react';
import { fetchWorkItems } from '../api.js';
import { FALLBACK_WORK } from '../data/fallback.js';
import { MEDIA_BASE } from '../config.js';
import Media from './Media.jsx';
import { cached, remember } from '../cache.js';

const FILTERS = [
  { id: 'all', label: 'All Work', icon: Zap },
  { id: 'ba', label: 'Before & After', icon: RefreshCw },
  { id: 'prog', label: 'In Progress', icon: Wrench },
  { id: 'inst', label: 'Installations', icon: Package },
  { id: 'villa', label: 'Villa Renovation', icon: Building2 },
];

export default function ProofOfWork({ site }) {
  const [items, setItems] = useState(() => cached('work', FALLBACK_WORK));
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState(null);

  useEffect(() => {
    fetchWorkItems()
      .then((data) => { if (data?.length) { setItems(data); remember('work', data); } })
      .catch(() => { /* keep fallback */ });
  }, []);

  // Esc closes the viewer; the page behind it does not scroll while it is open
  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setActive(null); };
    const prevOverflow = document.body.style.overflow;
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active]);

  const visible = useMemo(
    () => (filter === 'all' ? items : items.filter((i) => i.category === filter)),
    [items, filter]
  );

  return (
    <section className="block">
      <div className="wrap">
        <span className="eyebrow">Verified Proof of Work</span>
        <div className="sec-head">
          <h2>Real Jobs. Real Results.</h2>
          <p>
            Every service we complete is documented. No stock photos — these are actual jobs done by our
            technicians across Dubai.
          </p>
        </div>

        <div className="filters">
          {FILTERS.map((f) => (
            <button key={f.id} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              <f.icon /> {f.label}
            </button>
          ))}
        </div>

        <div className={`gallery${filter === 'all' ? ' all' : ''}`}>
          {visible.map((w) => (
            <figure
              className="item"
              key={w.id}
              data-cat={w.category}
              tabIndex={0}
              role="button"
              aria-label={`Open ${w.title}`}
              onClick={() => setActive(w)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(w); }
              }}
            >
              <div className="media"><Media item={w} /></div>
              {w.mediaKind === 'VIDEO' && (
                <span className="play" aria-hidden="true"><Play fill="currentColor" /></span>
              )}
              <span className="expand" aria-hidden="true"><Maximize2 /></span>
              <figcaption className="cap">
                {w.tag && <span className={`tag tag-${w.category}`}>{w.tag}</span>}
                <h4>{w.title}</h4>
                {w.subtitle && <p>{w.subtitle}</p>}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="proof-bar">
          <span className="pb-ic"><Check /></span>
          <div className="pb-txt">
            <b>Every photo is real. Every video is ours.</b>
            <span>No stock images. No fake before/afters.</span>
          </div>
          <div className="pb-cta">
            <span>Seen enough?</span>
            <a className="btn btn-blue" href={`tel:${site.phone}`}><Phone /> Book a Technician</a>
          </div>
        </div>
      </div>

      {active && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={active.title}
          onClick={() => setActive(null)}>
          <button type="button" className="lb-close" aria-label="Close" onClick={() => setActive(null)}>
            <X />
          </button>
          <div className="lb-body" onClick={(e) => e.stopPropagation()}>
            {active.mediaKind === 'VIDEO' ? (
              <video src={MEDIA_BASE + active.fileName} controls autoPlay playsInline />
            ) : (
              <img src={MEDIA_BASE + active.fileName} alt={active.title} />
            )}
            <p>{active.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}