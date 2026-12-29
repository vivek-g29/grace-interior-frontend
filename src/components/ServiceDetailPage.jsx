// import { useEffect, useState } from 'react';
// import { ChevronLeft, Phone, Snowflake, ArrowRight } from 'lucide-react';
// import { QUOTE_TABS } from '../data/quotes.js';

// const initialTab = () => {
//   const c = new URLSearchParams(window.location.search).get('cat');
//   return QUOTE_TABS.some((t) => t.id === c) ? c : QUOTE_TABS[0].id;
// };

// export default function ServicesPage({ site }) {
//   const [tabId, setTabId] = useState(initialTab);
//   const tab = QUOTE_TABS.find((t) => t.id === tabId);

//   useEffect(() => { document.title = `Our Services | ${site.brandName}`; }, [site.brandName]);

//   const pick = (id) => {
//     setTabId(id);
//     window.history.replaceState(null, '', `/services?cat=${id}`);
//   };

//   return (
//     <>
//       <header className="amc-top">
//         <div className="wrap">
//           <a className="amc-back" href="/" aria-label="Back to home"><ChevronLeft /></a>
//           <span className="ttl"><span className="logo"><Snowflake /></span> Our Services</span>
//           <a className="btn btn-red btn-sm amc-call" href={`tel:${site.phone}`}><Phone /> Call</a>
//         </div>
//       </header>

//       <nav className="sv-tabs" aria-label="Service categories">
//         <div className="wrap">
//           {QUOTE_TABS.map((t) => (
//             <button type="button" key={t.id} className={`sv-tab${t.id === tabId ? ' on' : ''}`}
//                     aria-pressed={t.id === tabId} onClick={() => pick(t.id)}>
//               <t.icon /> {t.label}
//             </button>
//           ))}
//         </div>
//       </nav>

//       <main className="wrap sv-page">
//         <div className="sv-head">
//           <h1>{tab.title}</h1>
//           <p>{tab.blurb}</p>
//         </div>

//         <div className="sv-grid">
//           {tab.items.map((i) => (
//             <article className="sv-card" key={i.name}>
//               <h3>{i.name}</h3>
//               {i.desc && <p>{i.desc}</p>}
//               <div className="sv-price">{i.price}</div>
//               <a className="btn btn-blue" href={`/book?service=${i.book}`}>Book <ArrowRight /></a>
//             </article>
//           ))}
//         </div>

//         <p className="sv-note">Sample quotations — final price may vary.</p>
//       </main>
//     </>
//   );
// }






// import { useEffect, useState } from 'react';
// import { ChevronLeft, Phone, Snowflake, ArrowRight } from 'lucide-react';
// import { QUOTE_TABS } from '../data/quotes.js';
// import AcServices from './AcServices.jsx';

// const initialTab = () => {
//   const c = new URLSearchParams(window.location.search).get('cat');
//   return QUOTE_TABS.some((t) => t.id === c) ? c : QUOTE_TABS[0].id;
// };

// export default function ServicesPage({ site }) {
//   const [tabId, setTabId] = useState(initialTab);
//   const tab = QUOTE_TABS.find((t) => t.id === tabId);

//   useEffect(() => { document.title = `Our Services | ${site.brandName}`; }, [site.brandName]);

//   const pick = (id) => {
//     setTabId(id);
//     window.history.replaceState(null, '', `/services?cat=${id}`);
//   };

//   return (
//     <>
//       <header className="amc-top">
//         <div className="wrap">
//           <a className="amc-back" href="/" aria-label="Back to home"><ChevronLeft /></a>
//           <span className="ttl"><span className="logo"><Snowflake /></span> Our Services</span>
//           <a className="btn btn-red btn-sm amc-call" href={`tel:${site.phone}`}><Phone /> Call</a>
//         </div>
//       </header>

//       <nav className="sv-tabs" aria-label="Service categories">
//         <div className="wrap">
//           {QUOTE_TABS.map((t) => (
//             <button type="button" key={t.id} className={`sv-tab${t.id === tabId ? ' on' : ''}`}
//                     aria-pressed={t.id === tabId} onClick={() => pick(t.id)}>
//               <t.icon /> {t.label}
//             </button>
//           ))}
//         </div>
//       </nav>

//       <main className="wrap sv-page">
//         {tab.id === 'ac' ? (
//           <AcServices site={site} />
//         ) : (
//           <>
//             <div className="sv-head">
//               <h1>{tab.title}</h1>
//               <p>{tab.blurb}</p>
//             </div>

//             <div className="sv-grid">
//               {tab.items.map((i) => (
//                 <article className="sv-card" key={i.name}>
//                   <h3>{i.name}</h3>
//                   {i.desc && <p>{i.desc}</p>}
//                   <div className="sv-price">{i.price}</div>
//                   <a className="btn btn-blue" href={`/book?service=${i.book}`}>Book <ArrowRight /></a>
//                 </article>
//               ))}
//             </div>

//             <p className="sv-note">Sample quotations — final price may vary.</p>
//           </>
//         )}
//       </main>
//     </>
//   );
// }





// import Logo from './Logo.jsx';
// import BackButton from './BackButton.jsx';
// import { useEffect, useState } from 'react';
// import { ChevronLeft, Phone, Snowflake, ArrowRight } from 'lucide-react';
// import { QUOTE_TABS } from '../data/quotes.js';
// import { AC_PAGE } from '../data/acServices.js';
// import { ELECTRICAL_PAGE, PLUMBING_PAGE, HANDYMAN_PAGE } from '../data/tradeServices.js';
// import AcServices from './AcServices.jsx';

// // tabs that use the full card layout; Handyman still uses the simple cards below
// // every tab now uses the full card layout
// const PAGES = { ac: AC_PAGE, electrical: ELECTRICAL_PAGE, plumbing: PLUMBING_PAGE, handyman: HANDYMAN_PAGE };

// const initialTab = () => {
//   const c = new URLSearchParams(window.location.search).get('cat');
//   return QUOTE_TABS.some((t) => t.id === c) ? c : QUOTE_TABS[0].id;
// };

// export default function ServicesPage({ site }) {
//   const [tabId, setTabId] = useState(initialTab);
//   const tab = QUOTE_TABS.find((t) => t.id === tabId);

//   useEffect(() => { document.title = `Our Services | ${site.brandName}`; }, [site.brandName]);

//   const pick = (id) => {
//     setTabId(id);
//     window.history.replaceState(null, '', `/services?cat=${id}`);
//   };

//   return (
//     <>
//       <header className="amc-top">
//         <div className="wrap">
//             <BackButton />
//           <span className="ttl"><Logo /> Our Services</span>
//           <a className="btn btn-red btn-sm amc-call" href={`tel:${site.phone}`}><Phone /> Call</a>
//         </div>
//       </header>

//       <nav className="sv-tabs" aria-label="Service categories">
//         <div className="wrap">
//           {QUOTE_TABS.map((t) => (
//             <button type="button" key={t.id} className={`sv-tab${t.id === tabId ? ' on' : ''}`}
//                     aria-pressed={t.id === tabId} onClick={() => pick(t.id)}>
//               <t.icon /> {t.label}
//             </button>
//           ))}
//         </div>
//       </nav>

//       <main className="wrap sv-page">
//         {PAGES[tab.id] ? (
//           <AcServices site={site} data={PAGES[tab.id]} />
//         ) : (
//           <>
//             <div className="sv-head">
//               <h1>{tab.title}</h1>
//               <p>{tab.blurb}</p>
//             </div>

//             <div className="sv-grid">
//               {tab.items.map((i) => (
//                 <article className="sv-card" key={i.name}>
//                   <h3>{i.name}</h3>
//                   {i.desc && <p>{i.desc}</p>}
//                   <div className="sv-price">{i.price}</div>
//                   <a className="btn btn-blue" href={`/book?service=${i.book}`}>Book <ArrowRight /></a>
//                 </article>
//               ))}
//             </div>

//             <p className="sv-note">Sample quotations — final price may vary.</p>
//           </>
//         )}
//       </main>
//     </>
//   );
// }




import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import BackButton from './BackButton.jsx';
import Logo from './Logo.jsx';
import AcServices from './AcServices.jsx';
import { QUOTE_TABS } from '../data/quotes.js';
import { AC_PAGE } from '../data/acServices.js';
import { DESIGN_PAGE, DECORATION_PAGE } from '../data/interiorServices.js';
import { SERVICE_CATS } from '../data/categories.js';
import { ELECTRICAL_PAGE, PLUMBING_PAGE, HANDYMAN_PAGE } from '../data/tradeServices.js';

const PAGES = { design: DESIGN_PAGE, decoration: DECORATION_PAGE, ac: AC_PAGE, electrical: ELECTRICAL_PAGE, plumbing: PLUMBING_PAGE, handyman: HANDYMAN_PAGE };
const MAIN = SERVICE_CATS.filter((c) => c.id !== 'amc');

const initialTab = () => {
  const c = new URLSearchParams(window.location.search).get('cat');
  if (c === 'fitout') return 'electrical';
  return PAGES[c] ? c : 'design';
};

export default function ServicesPage({ site }) {
  const [tabId, setTabId] = useState(initialTab);

  useEffect(() => { document.title = `Our Services | ${site.brandName}`; }, [site.brandName]);

  const pick = (id) => {
    setTabId(id);
        window.history.replaceState(window.history.state, '', `/services?cat=${id}`);
  };

  const isFitOut = QUOTE_TABS.some((t) => t.id === tabId);

  return (
    <>
      <header className="amc-top">
        <div className="wrap">
          <BackButton />
          <span className="ttl"><Logo /> Our Services</span>
          <a className="btn btn-red btn-sm amc-call" href={`tel:${site.phone}`}><Phone /> Call</a>
        </div>
      </header>

      <nav className="sv-tabs" aria-label="Service categories">
        <div className="wrap">
          {MAIN.map((c) => {
            const on = c.children ? isFitOut : c.id === tabId;
            return (
              <button type="button" key={c.id} className={`sv-tab${on ? ' on' : ''}`}
                      aria-pressed={on} onClick={() => pick(c.children ? 'electrical' : c.id)}>
                <c.icon /> {c.title}
              </button>
            );
          })}
        </div>
        {isFitOut && (
          <div className="wrap">
            {QUOTE_TABS.map((t) => (
              <button type="button" key={t.id} className={`sv-tab${t.id === tabId ? ' on' : ''}`}
                      aria-pressed={t.id === tabId} onClick={() => pick(t.id)}>
                <t.icon /> {t.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      <main className="wrap sv-page">
        <AcServices site={site} data={PAGES[tabId]} />
      </main>
    </>
  );
}