// import { useState } from 'react';
// import { Snowflake, Star, Check, CalendarDays, MessageCircle, Phone, Siren } from 'lucide-react';
// import { MEDIA_BASE } from '../config.js';
// import { AC_GROUPS, AC_REVIEWS_TOTAL, EMERGENCY, waLink } from '../data/acServices.js';

// /** Photo from /media/services/<id>.jpg; shows an icon until the file exists. */
// function Photo({ id, Icon }) {
//   const [failed, setFailed] = useState(false);
//   return failed ? (
//     <span className="ac-ph"><Icon /></span>
//   ) : (
//     <img src={`${MEDIA_BASE}services/${id}.png`} alt="" loading="lazy" onError={() => setFailed(true)} />
//   );
// }

// function Stars({ value }) {
//   const full = Math.floor(value);
//   return (
//     <span className="ac-stars" aria-hidden="true">
//       {[0, 1, 2, 3, 4].map((n) => (
//         <Star key={n} className={n < full ? 'on' : ''} fill={n < full ? 'currentColor' : 'none'} />
//       ))}
//     </span>
//   );
// }

// function AcCard({ item, Icon, site }) {
//   return (
//     <article className="ac-card" style={{ '--ac': item.accent }}>
//       <div className="ac-photo">
//         <Photo id={item.id} Icon={Icon} />
//         {item.isNew && <span className="ac-new">NEW</span>}
//         <h3>{item.name}</h3>
//       </div>
//       <div className="ac-body">
//         {item.rating && (
//           <div className="ac-rating">
//             <Stars value={item.rating} /><b>{item.rating}</b><span>({item.reviews})</span>
//           </div>
//         )}
//         <p className="ac-desc">{item.desc}</p>
//         <ul className="ac-feat">
//           {item.features.map((f) => <li key={f}><Check /> {f}</li>)}
//         </ul>
//         {item.quote ? (
//           <div className="ac-from">
//             <small>Starting from</small>
//             <strong><span>AED</span> {item.range}</strong>
//           </div>
//         ) : (
//           <div className="ac-price"><span>AED</span> {item.price}</div>
//         )}
//         {item.quote ? (
//           <a className="btn ac-wa" href={waLink(site, item.name)} target="_blank" rel="noopener noreferrer">
//             <MessageCircle /> Get Quotation
//           </a>
//         ) : (
//           <a className="btn ac-book" href={`/book?service=${item.id}`}>
//             <CalendarDays /> Book Now
//           </a>
//         )}
//       </div>
//     </article>
//   );
// }

// export default function AcServices({ site }) {
//   return (
//     <div className="ac">
//       <div className="ac-head">
//         <h1><Snowflake /> AC Services &amp; Repairing</h1>
//         <p>
//           Choose a service below to book online. All services include professional technicians,
//           genuine parts, and satisfaction guarantee.
//         </p>
//         <p className="ac-rev"><Star fill="currentColor" /> {AC_REVIEWS_TOTAL} verified reviews across all services</p>
//       </div>

//       {AC_GROUPS.map((g) => (
//         <section className="ac-group" key={g.id}>
//           <div className="ac-gh">
//             <h2><g.icon /> {g.title}</h2>
//             <i className="ln" />
//             {g.note && <span className="ac-note">{g.note}</span>}
//             {!g.note && g.items.length > 1 && <span className="ac-count">{g.items.length} services</span>}
//           </div>
//           <div className="ac-grid">
//             {g.items.map((i) => <AcCard key={i.id} item={i} Icon={g.icon} site={site} />)}
//           </div>
//         </section>
//       ))}

//       <section className="ac-vip">
//         <span className="tag">VIP</span>
//         <div className="ac-vip-l">
//           <div className="ac-vip-t">
//             <span className="ac-vip-ic"><Siren /></span>
//             <div><h3>{EMERGENCY.name}</h3><p>{EMERGENCY.sub}</p></div>
//           </div>
//           <ul className="ac-vip-perks">
//             {EMERGENCY.perks.map((p) => <li key={p}><Check /> {p}</li>)}
//           </ul>
//         </div>
//         <div className="ac-vip-r">
//           <div className="ac-vip-price"><small>AED</small>{EMERGENCY.price}</div>
//           <a className="btn" href={`/book?service=${EMERGENCY.id}`}><Siren /> Book Now</a>
//         </div>
//       </section>

//       <div className="ac-help">
//         <p>Need help choosing? Talk to our experts.</p>
//         <a className="btn btn-green" href={`tel:${site.phone}`}><Phone /> Call Now — Available 24/7</a>
//       </div>
//     </div>
//   );
// }

// import { useState } from 'react';
// import { Star, Check, CalendarDays, MessageCircle, Phone, Siren } from 'lucide-react';
// import { MEDIA_BASE } from '../config.js';
// import { waLink } from '../data/acServices.js';

// /** Photo from /media/services/<id>.jpg; shows an icon until the file exists. */
// function Photo({ id, Icon }) {
//   const [failed, setFailed] = useState(false);
//   return failed ? (
//     <span className="ac-ph"><Icon /></span>
//   ) : (
//     <img src={`${MEDIA_BASE}services/${id}.png`} alt="" loading="lazy" onError={() => setFailed(true)} />
//   );
// }

// function Stars({ value }) {
//   const full = Math.floor(value);
//   return (
//     <span className="ac-stars" aria-hidden="true">
//       {[0, 1, 2, 3, 4].map((n) => (
//         <Star key={n} className={n < full ? 'on' : ''} fill={n < full ? 'currentColor' : 'none'} />
//       ))}
//     </span>
//   );
// }

// function Card({ item, Icon, site }) {
//   return (
//     <article className="ac-card" style={{ '--ac': item.accent }}>
//       <div className="ac-photo">
//         <Photo id={item.id} Icon={Icon} />
//         {item.isNew && <span className="ac-new">NEW</span>}
//         <h3>{item.name}</h3>
//       </div>
//       <div className="ac-body">
//         {item.rating && (
//           <div className="ac-rating">
//             <Stars value={item.rating} /><b>{item.rating}</b><span>({item.reviews})</span>
//           </div>
//         )}
//         <p className="ac-desc">{item.desc}</p>
//         <ul className="ac-feat">
//           {item.features.map((f) => <li key={f}><Check /> {f}</li>)}
//         </ul>
//         {item.quote ? (
//           <div className="ac-from">
//             <small>Starting from</small>
//             <strong><span>AED</span> {item.range}</strong>
//           </div>
//         ) : (
//           <div className="ac-price"><span>AED</span> {item.price}</div>
//         )}
//         {item.quote ? (
//           <a className="btn ac-wa" href={waLink(site, item.name)} target="_blank" rel="noopener noreferrer">
//             <MessageCircle /> Get Quotation
//           </a>
//         ) : (
//           <a className="btn ac-book" href={`/book?service=${item.id}`}>
//             <CalendarDays /> Book Now
//           </a>
//         )}
//       </div>
//     </article>
//   );
// }

// export default function AcServices({ site, data }) {
//   const em = data.emergency;
//   return (
//     <div className="ac">
//       <div className="ac-head">
//         <h1><data.icon /> {data.title}</h1>
//         <p>{data.intro}</p>
//         {data.reviews && (
//           <p className="ac-rev"><Star fill="currentColor" /> {data.reviews} verified reviews across all services</p>
//         )}
//       </div>

//       {data.groups.map((g) => (
//         <section className="ac-group" key={g.id}>
//           <div className="ac-gh">
//             <h2><g.icon /> {g.title}</h2>
//             <i className="ln" />
//             {g.note && <span className="ac-note">{g.note}</span>}
//             {!g.note && g.items.length > 1 && <span className="ac-count">{g.items.length} services</span>}
//           </div>
//           <div className="ac-grid">
//             {g.items.map((i) => <Card key={i.id} item={i} Icon={g.icon} site={site} />)}
//           </div>
//         </section>
//       ))}

//       {em && (
//         <section className="ac-vip">
//           <span className="tag">VIP</span>
//           <div className="ac-vip-l">
//             <div className="ac-vip-t">
//               <span className="ac-vip-ic"><Siren /></span>
//               <div><h3>{em.name}</h3><p>{em.sub}</p></div>
//             </div>
//             <ul className="ac-vip-perks">
//               {em.perks.map((p) => <li key={p}><Check /> {p}</li>)}
//             </ul>
//           </div>
//           <div className="ac-vip-r">
//             <div className="ac-vip-price"><small>AED</small>{em.price}</div>
//             <a className="btn" href={`/book?service=${em.id}`}><Siren /> Book Now</a>
//           </div>
//         </section>
//       )}

//       <div className="ac-help">
//         <p>Need help choosing? Talk to our experts.</p>
//         <a className="btn btn-green" href={`tel:${site.phone}`}><Phone /> Call Now — Available 24/7</a>
//       </div>
//     </div>
//   );
// }



import { useState } from 'react';
import { Star, Check, CalendarDays, MessageCircle, Phone, Siren } from 'lucide-react';
import { MEDIA_BASE } from '../config.js';
import { waLink } from '../data/acServices.js';

/** Photo from /media/services/<id>.jpg; shows an icon until the file exists. */
function Photo({ id, Icon }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className="ac-ph"><Icon /></span>
  ) : (
    <img src={`${MEDIA_BASE}services/${id}.png`} alt="" loading="lazy" onError={() => setFailed(true)} />
  );
}

function Stars({ value }) {
  const full = Math.floor(value);
  return (
    <span className="ac-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((n) => (
        <Star key={n} className={n < full ? 'on' : ''} fill={n < full ? 'currentColor' : 'none'} />
      ))}
    </span>
  );
}

function Card({ item, Icon, site }) {
  return (
    <article className="ac-card" style={{ '--ac': item.accent }}>
      <div className="ac-photo">
        <Photo id={item.id} Icon={Icon} />
        {item.isNew && <span className="ac-new">NEW</span>}
        <h3>{item.name}</h3>
      </div>
      <div className="ac-body">
        {item.rating && (
          <div className="ac-rating">
            <Stars value={item.rating} /><b>{item.rating}</b><span>({item.reviews})</span>
          </div>
        )}
        <p className="ac-desc">{item.desc}</p>
        <ul className="ac-feat">
          {item.features.map((f) => <li key={f}><Check /> {f}</li>)}
        </ul>
        {item.quote ? (
          <a className="btn ac-wa" href={waLink(site, item.name)} target="_blank" rel="noopener noreferrer">
            <MessageCircle /> Get Quotation
          </a>
        ) : (
          <a className="btn ac-book" href={`/book?service=${item.id}`}>
            <CalendarDays /> Book Now
          </a>
        )}
      </div>
    </article>
  );
}

export default function AcServices({ site, data }) {
  const em = data.emergency;
  return (
    <div className="ac">
      <div className="ac-head">
        <h1><data.icon /> {data.title}</h1>
        <p>{data.intro}</p>
        {data.reviews && (
          <p className="ac-rev"><Star fill="currentColor" /> {data.reviews} verified reviews across all services</p>
        )}
      </div>

      {data.groups.map((g) => (
        <section className="ac-group" key={g.id}>
          <div className="ac-gh">
            <h2><g.icon /> {g.title}</h2>
            <i className="ln" />
            {g.note && <span className="ac-note">{g.note}</span>}
            {!g.note && g.items.length > 1 && <span className="ac-count">{g.items.length} services</span>}
          </div>
          <div className="ac-grid">
            {g.items.map((i) => <Card key={i.id} item={i} Icon={g.icon} site={site} />)}
          </div>
        </section>
      ))}

      {em && (
        <section className="ac-vip">
          <span className="tag">VIP</span>
          <div className="ac-vip-l">
            <div className="ac-vip-t">
              <span className="ac-vip-ic"><Siren /></span>
              <div><h3>{em.name}</h3><p>{em.sub}</p></div>
            </div>
            <ul className="ac-vip-perks">
              {em.perks.map((p) => <li key={p}><Check /> {p}</li>)}
            </ul>
          </div>
          <div className="ac-vip-r">
            <a className="btn" href={`/book?service=${em.id}`}><Siren /> Book Now</a>
          </div>
        </section>
      )}

      <div className="ac-help">
        <p>Need help choosing? Talk to our experts.</p>
        <a className="btn btn-green" href={`tel:${site.phone}`}><Phone /> Call Now — Available 24/7</a>
      </div>
    </div>
  );
}