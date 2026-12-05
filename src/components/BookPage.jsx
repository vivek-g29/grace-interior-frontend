// import { useEffect, useState } from 'react';
// import {
//   ChevronLeft, Phone, Snowflake, Check, ArrowLeft, MessageCircle, Search,
// } from 'lucide-react';
// import { createBooking } from '../api.js';
// import { MEDIA_BASE } from '../config.js';
// // import { CATALOG, ALL_ITEMS, TIME_SLOTS } from '../data/catalog.js';
// import { CATALOG, ALL_ITEMS, TIME_SLOTS, LEGACY_IDS } from '../data/catalog.js';
// import { waLink, waUrl } from '../data/acServices.js';

// const STEPS = ['Services', 'Location', 'Schedule', 'Summary'];
// const TITLES = [
//   ['Select Services', 'Tap to add services. You can select multiple.'],
//   ['Your Location', 'Where should our technician come?'],
//   ['Pick a Schedule', 'Choose a date and a time slot.'],
//   ['Review & Confirm', 'Check your details, then confirm your booking.'],
// ];

// const today = () => {
//   const d = new Date();
//   d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
//   return d.toISOString().slice(0, 10);
// };

// /** Service photo from /media/services/<id>.jpg; shows an icon tile until the photo exists. */
// function Thumb({ item, Icon }) {
//   const [failed, setFailed] = useState(false);
//   return (
//     <span className="bk-thumb">
//       {failed ? <Icon /> : (
//         <img src={`${MEDIA_BASE}services/${item.id}.png`} alt="" loading="lazy" onError={() => setFailed(true)} />
//       )}
//     </span>
//   );
// }

// export default function BookPage({ site }) {
//   const [step, setStep] = useState(0);
//   const [selected, setSelected] = useState(() => {
//     //   const pre = new URLSearchParams(window.location.search).get('service');
//     //   return pre && ALL_ITEMS.some((i) => i.id === pre) ? [pre] : [];
//     // });
//     const raw = new URLSearchParams(window.location.search).get('service');
//     const pre = LEGACY_IDS[raw] || raw;
//     return pre && ALL_ITEMS.some((i) => i.id === pre && !i.quote) ? [pre] : [];
//   });
//   const [form, setForm] = useState({
//     area: new URLSearchParams(window.location.search).get('area') || '',
//     address: '', preferredDate: '', timeSlot: '', notes: '', name: '', phone: '',
//   });
//   const [status, setStatus] = useState('idle'); // idle | submitting | success | error
//   const [error, setError] = useState('');
//   const [fieldErrors, setFieldErrors] = useState({});
//   const [waHref, setWaHref] = useState('');

//   useEffect(() => { document.title = `Book a Service | ${site.brandName}`; }, [site.brandName]);
//   useEffect(() => { window.scrollTo({ top: 0 }); }, [step]);

//   const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
//   const toggle = (id) =>
//     setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

//   const chosen = ALL_ITEMS.filter((i) => selected.includes(i.id));
//   const priced = chosen.length > 0 && chosen.every((i) => i.price != null);
//   const total = chosen.reduce((n, i) => n + (i.price || 0), 0);

//   const valid = [
//     selected.length > 0,
//     form.area.trim() && form.address.trim(),
//     form.preferredDate && form.timeSlot,
//     form.name.trim() && form.phone.trim(),
//   ];
//   const canNext = Boolean(valid[step]);

//   const goBack = () => (step > 0 ? setStep(step - 1) : (window.location.href = '/'));

//   const PHONE_RX = /^[+0-9 ()-]{7,20}$/;

//   function buildMessage() {
//     const lines = chosen.map((i) => `- ${i.label}${i.price != null ? ` (AED ${i.price})` : ''}`);
//     return [
//       `Hello ${site.brandName}, I'd like to book a service.`,
//       '',
//       'Services:',
//       ...lines,
//       ...(priced ? [`Estimated total: AED ${total}`] : []),
//       '',
//       `Area: ${form.area}`,
//       `Address: ${form.address}`,
//       `Date: ${form.preferredDate}`,
//       `Time: ${form.timeSlot}`,
//       `Name: ${form.name}`,
//       `Phone: ${form.phone}`,
//       ...(form.notes.trim() ? [`Notes: ${form.notes.trim()}`] : []),
//     ].join('\n');
//   }

//   function submit() {
//     setError('');
//     setFieldErrors({});
//     if (!PHONE_RX.test(form.phone.trim())) {
//       setFieldErrors({ phone: 'Enter a valid phone number' });
//       return;
//     }
//     const href = waUrl(site, buildMessage());
//     // opened straight from the click, so browsers do not block it
//     window.open(href, '_blank', 'noopener');
//     setWaHref(href);
//     setStatus('success');
//     // keep a copy in the database too; WhatsApp is the main channel, so a failure here is not shown
//     createBooking({
//       service: selected.join(','),
//       name: form.name,
//       phone: form.phone,
//       area: form.area,
//       address: form.address,
//       preferredDate: form.preferredDate,
//       timeSlot: form.timeSlot,
//       notes: form.notes || null,
//     }).catch((err) => console.error('Booking was not saved', err));
//   }

//   const FieldError = ({ name }) =>
//     fieldErrors[name] ? <span className="field-error">{fieldErrors[name]}</span> : null;

//   const header = (
//     <header className="amc-top bk-top">
//       <div className="wrap">
//         <button type="button" className="amc-back" aria-label="Back" onClick={goBack}><ChevronLeft /></button>
//         <span className="ttl"><span className="logo"><Snowflake /></span> Book a Service</span>
//         <a className="bk-call" href={`tel:${site.phone}`} aria-label="Call us"><Phone /></a>
//       </div>
//     </header>
//   );

//   if (status === 'success') {
//     return (
//       <>
//         {header}
//         <div className="bk-done">
//           <MessageCircle />
//           <h2>Almost done: send it on WhatsApp</h2>
//           <p>Your booking details are ready in WhatsApp. Tap <b>Send</b> there and we will confirm your slot.</p>
//           <a className="btn btn-green" href={waHref} target="_blank" rel="noopener noreferrer">
//             <MessageCircle /> Open WhatsApp again
//           </a>
//           <p><a href="/">Back to home</a></p>
//         </div>
//       </>
//     );
//   }

//   return (
//     <>
//       {header}

//       <nav className="bk-stepbar" aria-label="Booking steps">
//         <ol className="bk-steps">
//           {STEPS.map((s, n) => (
//             <li key={s} className={n === step ? 'cur' : n < step ? 'done' : ''}>
//               <span className="num">{n < step ? <Check /> : n + 1}</span> {s}
//             </li>
//           ))}
//         </ol>
//       </nav>

//       <main className="bk">
//         <h2>{TITLES[step][0]}</h2>
//         <p className="lead">{TITLES[step][1]}</p>

//         {step === 0 && CATALOG.map((g) => (
//           <section key={g.group}>
//             <h3 className="bk-group">
//               <g.icon /> {g.group}<i className="ln" />
//               {g.note && <span className="bk-note">{g.note}</span>}
//             </h3>
//             {g.items.map((i) => {
//               if (i.quote) {
//                 return (
//                   <div className="bk-quote" key={i.id}>
//                     <Thumb item={i} Icon={g.icon} />
//                     <span className="bk-txt">
//                       <b>{i.label}</b>
//                       {i.desc && <small>{i.desc}</small>}
//                       <em><span>AED</span> {i.range}</em>
//                     </span>
//                     <a className="bk-qbtn" href={waLink(site, i.label)} target="_blank" rel="noopener noreferrer">
//                       Quote
//                     </a>
//                   </div>
//                 );
//               }
//               const on = selected.includes(i.id);
//               if (i.free) {
//                 return (
//                   <button type="button" key={i.id} aria-pressed={on} onClick={() => toggle(i.id)}
//                     className={`bk-free${on ? ' on' : ''}`}>
//                     <span className="top">
//                       <span className="tile"><Search /></span>
//                       <span className="txt">
//                         <span className="pills"><b>FREE</b><i>No obligation</i></span>
//                         <strong>{i.label}</strong>
//                         {i.desc && <small>{i.desc}</small>}
//                       </span>
//                       <span className="bk-radio">{on && <Check />}</span>
//                     </span>
//                     <span className="strip">
//                       <span>{(i.perks || []).map((p) => `✓ ${p}`).join(' · ')}</span>
//                       <b>FREE</b>
//                     </span>
//                   </button>
//                 );
//               }
//               return (
//                 <button type="button" key={i.id} aria-pressed={on} onClick={() => toggle(i.id)}
//                   className={`bk-item${on ? ' on' : ''}`}>
//                   <Thumb item={i} Icon={g.icon} />
//                   <span className="bk-txt">
//                     <b>{i.label}</b>
//                     {i.desc && <small>{i.desc}</small>}
//                     {i.price != null && <em><span>AED</span> {i.price}</em>}
//                   </span>
//                   <span className="bk-radio">{on && <Check />}</span>
//                 </button>
//               );
//             })}
//             {g.care && (
//               <p className="bk-care">
//                 Call our 24/7 customer care team for immediate assistance.<br />
//                 <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
//               </p>
//             )}
//           </section>
//         ))}

//         {step === 1 && (
//           <form className="bk-form" onSubmit={(e) => e.preventDefault()}>
//             <label>Area in Dubai
//               <input maxLength={120} placeholder="e.g. Dubai Marina" value={form.area} onChange={set('area')} />
//               <FieldError name="area" />
//             </label>
//             <label>Building / villa and street
//               <input maxLength={200} placeholder="e.g. Villa 12, Street 5" value={form.address} onChange={set('address')} />
//               <FieldError name="address" />
//             </label>
//           </form>
//         )}

//         {step === 2 && (
//           <form className="bk-form" onSubmit={(e) => e.preventDefault()}>
//             <label>Preferred date
//               <input type="date" min={today()} value={form.preferredDate} onChange={set('preferredDate')} />
//               <FieldError name="preferredDate" />
//             </label>
//             <div>
//               <div className="bk-lbl">Time slot</div>
//               <div className="bk-slots">
//                 {TIME_SLOTS.map((t) => (
//                   <button type="button" key={t} aria-pressed={form.timeSlot === t}
//                     className={form.timeSlot === t ? 'on' : ''}
//                     onClick={() => setForm((f) => ({ ...f, timeSlot: t }))}>{t}</button>
//                 ))}
//               </div>
//             </div>
//             <label>Notes (optional)
//               <textarea rows={3} maxLength={1000} placeholder="Describe the issue"
//                 value={form.notes} onChange={set('notes')} />
//             </label>
//           </form>
//         )}

//         {step === 3 && (
//           <>
//             <div className="bk-sum">
//               {chosen.map((i) => (
//                 <div key={i.id}><span>{i.label}</span><b>{i.price != null ? `AED ${i.price}` : ''}</b></div>
//               ))}
//               {priced && <div className="tot"><span>Estimated total</span><b>AED {total}</b></div>}
//               <div><span>Area</span><b>{form.area}</b></div>
//               <div><span>Address</span><b>{form.address}</b></div>
//               <div><span>Date</span><b>{form.preferredDate}</b></div>
//               <div><span>Time</span><b>{form.timeSlot}</b></div>
//             </div>
//             <form className="bk-form" onSubmit={(e) => e.preventDefault()}>
//               <label>Full name
//                 <input maxLength={100} autoComplete="name" value={form.name} onChange={set('name')} />
//                 <FieldError name="name" />
//               </label>
//               <label>Phone
//                 <input type="tel" autoComplete="tel" placeholder="+971…" value={form.phone} onChange={set('phone')} />
//                 <FieldError name="phone" />
//               </label>
//             </form>
//             {error && (
//               <div className="form-error" role="alert">
//                 {error}{Object.values(fieldErrors).length ? `: ${Object.values(fieldErrors).join(' · ')}` : ''}
//               </div>
//             )}
//           </>
//         )}
//       </main>

//       <div className="bk-bar">
//         <div className="in">
//           {step > 0 && (
//             <span className="cnt">{priced ? `Total AED ${total}` : `${chosen.length} service(s)`}</span>
//           )}
//           <div className="acts">
//             {step > 0 && (
//               <button type="button" className="btn btn-outline" onClick={goBack}><ArrowLeft /> Back</button>
//             )}
//             {step < 3 ? (
//               <button type="button" className="btn btn-blue" disabled={!canNext} onClick={() => setStep(step + 1)}>
//                 Continue
//               </button>
//             ) : (
//               <button type="button" className="btn btn-green" disabled={!canNext} onClick={submit}>
//                 <MessageCircle /> Continue on WhatsApp
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }




// import Logo from './Logo.jsx';
// import BackButton from './BackButton.jsx';
// import { useEffect, useState } from 'react';
// import { ChevronLeft, Phone, Snowflake, Check, MessageCircle, Search } from 'lucide-react';
// import { MEDIA_BASE } from '../config.js';
// import { CATALOG, ALL_ITEMS, LEGACY_IDS } from '../data/catalog.js';
// import { waLink } from '../data/acServices.js';

// /** Service photo from /media/services/<id>.jpg; shows an icon tile until the photo exists. */
// function Thumb({ item, Icon }) {
//   const [failed, setFailed] = useState(false);
//   return (
//     <span className="bk-thumb">
//       {failed ? <Icon /> : (
//         <img src={`${MEDIA_BASE}services/${item.id}.png`} alt="" loading="lazy" onError={() => setFailed(true)} />
//       )}
//     </span>
//   );
// }

// export default function BookPage({ site }) {
//   const query = new URLSearchParams(window.location.search);
//   const area = query.get('area');

//   const [selected, setSelected] = useState(() => {
//     const raw = query.get('service');
//     const pre = LEGACY_IDS[raw] || raw;
//     return pre && ALL_ITEMS.some((i) => i.id === pre && !i.quote) ? [pre] : [];
//   });

//   useEffect(() => { document.title = `Book a Service | ${site.brandName}`; }, [site.brandName]);

//   const toggle = (id) =>
//     setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

//   const chosen = ALL_ITEMS.filter((i) => selected.includes(i.id));
//   const priced = chosen.length > 0 && chosen.every((i) => i.price != null);
//   const total = chosen.reduce((n, i) => n + (i.price || 0), 0);

//   // message that opens in the WhatsApp chat; the rest of the booking is finished there
//   const message = [
//     `Hello ${site.brandName}, I'd like to book:`,
//     ...chosen.map((i) => `- ${i.label}${i.price != null ? ` (AED ${i.price})` : ''}`),
//     ...(priced ? [`Estimated total: AED ${total}`] : []),
//     ...(area ? ['', `Area: ${area}`] : []),
//     '',
//     "I'll share my location, preferred date and time here.",
//   ].join('\n');
//   const waHref = `${site.whatsapp}${site.whatsapp.includes('?') ? '&' : '?'}text=${encodeURIComponent(message)}`;
//   const ready = chosen.length > 0;

//   return (
//     <>
//       <header className="amc-top bk-top">
//         <div className="wrap">
//             <BackButton />
//           <span className="ttl"><Logo /> Book a Service</span>
//           <a className="bk-call" href={`tel:${site.phone}`} aria-label="Call us"><Phone /></a>
//         </div>
//       </header>

//       <main className="bk">
//         <h2>Select Services</h2>
//         <p className="lead">Tap to add services. You can select multiple.</p>

//         {CATALOG.map((g) => (
//           <section key={g.group}>
//             <h3 className="bk-group">
//               <g.icon /> {g.group}<i className="ln" />
//               {g.note && <span className="bk-note">{g.note}</span>}
//             </h3>

//             {g.items.map((i) => {
//               if (i.quote) {
//                 return (
//                   <div className="bk-quote" key={i.id}>
//                     <Thumb item={i} Icon={g.icon} />
//                     <span className="bk-txt">
//                       <b>{i.label}</b>
//                       {i.desc && <small>{i.desc}</small>}
//                       <em><span>AED</span> {i.range}</em>
//                     </span>
//                     <a className="bk-qbtn" href={waLink(site, i.label)} target="_blank" rel="noopener noreferrer">
//                       Quote
//                     </a>
//                   </div>
//                 );
//               }

//               const on = selected.includes(i.id);
//               if (i.free) {
//                 return (
//                   <button type="button" key={i.id} aria-pressed={on} onClick={() => toggle(i.id)}
//                           className={`bk-free${on ? ' on' : ''}`}>
//                     <span className="top">
//                       <span className="tile"><Search /></span>
//                       <span className="txt">
//                         <span className="pills"><b>FREE</b><i>No obligation</i></span>
//                         <strong>{i.label}</strong>
//                         {i.desc && <small>{i.desc}</small>}
//                       </span>
//                       <span className="bk-radio">{on && <Check />}</span>
//                     </span>
//                     <span className="strip">
//                       <span>{(i.perks || []).map((p) => `✓ ${p}`).join(' · ')}</span>
//                       <b>FREE</b>
//                     </span>
//                   </button>
//                 );
//               }

//               return (
//                 <button type="button" key={i.id} aria-pressed={on} onClick={() => toggle(i.id)}
//                         className={`bk-item${on ? ' on' : ''}`}>
//                   <Thumb item={i} Icon={g.icon} />
//                   <span className="bk-txt">
//                     <b>{i.label}</b>
//                     {i.desc && <small>{i.desc}</small>}
//                     {i.price != null && <em><span>AED</span> {i.price}</em>}
//                   </span>
//                   <span className="bk-radio">{on && <Check />}</span>
//                 </button>
//               );
//             })}

//             {g.care && (
//               <p className="bk-care">
//                 Call our 24/7 customer care team for immediate assistance.<br />
//                 <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
//               </p>
//             )}
//           </section>
//         ))}
//       </main>

//       <div className="bk-bar">
//         <div className="in">
//           <span className="cnt">
//             {chosen.length} selected{priced ? ` · AED ${total}` : ''}
//           </span>
//           <a
//             className={`btn bk-go${ready ? '' : ' is-off'}`}
//             href={ready ? waHref : undefined}
//             target="_blank"
//             rel="noopener noreferrer"
//             aria-disabled={!ready}
//             onClick={(e) => { if (!ready) e.preventDefault(); }}
//           >
//             Continue <MessageCircle />
//           </a>
//         </div>
//       </div>
//     </>
//   );
// }





import { useEffect, useState } from 'react';
import { Phone, Check, MessageCircle, Search } from 'lucide-react';
import BackButton from './BackButton.jsx';
import Logo from './Logo.jsx';
import { MEDIA_BASE } from '../config.js';
import { CATALOG, ALL_ITEMS, LEGACY_IDS } from '../data/catalog.js';
import { waLink } from '../data/acServices.js';

/** Service photo from /media/services/<id>.jpg; shows an icon tile until the photo exists. */
function Thumb({ item, Icon }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="bk-thumb">
      {failed ? <Icon /> : (
        <img src={`${MEDIA_BASE}services/${item.id}.png`} alt="" loading="lazy" onError={() => setFailed(true)} />
      )}
    </span>
  );
}

export default function BookPage({ site }) {
  const query = new URLSearchParams(window.location.search);
  const area = query.get('area');

  const [selected, setSelected] = useState(() => {
    const raw = query.get('service');
    const pre = LEGACY_IDS[raw] || raw;
    return pre && ALL_ITEMS.some((i) => i.id === pre && !i.quote) ? [pre] : [];
  });

  useEffect(() => { document.title = `Book a Service | ${site.brandName}`; }, [site.brandName]);

  const toggle = (id) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const chosen = ALL_ITEMS.filter((i) => selected.includes(i.id));

  // message that opens in the WhatsApp chat; the rest of the booking is finished there
  const message = [
    `Hello ${site.brandName}, I'd like to book:`,
    ...chosen.map((i) => `- ${i.label}`),
    ...(area ? ['', `Area: ${area}`] : []),
    '',
    "I'll share my location, preferred date and time here.",
  ].join('\n');
  const waHref = `${site.whatsapp}${site.whatsapp.includes('?') ? '&' : '?'}text=${encodeURIComponent(message)}`;
  const ready = chosen.length > 0;

  return (
    <>
      <header className="amc-top bk-top">
        <div className="wrap">
          <BackButton />
          <span className="ttl"><Logo /> Book a Service</span>
          <a className="bk-call" href={`tel:${site.phone}`} aria-label="Call us"><Phone /></a>
        </div>
      </header>

      <main className="bk">
        <h2>Select Services</h2>
        <p className="lead">Tap to add services. You can select multiple.</p>

        {CATALOG.map((g) => (
          <section key={g.group}>
            <h3 className="bk-group">
              <g.icon /> {g.group}<i className="ln" />
              {g.note && <span className="bk-note">{g.note}</span>}
            </h3>

            {g.items.map((i) => {
              if (i.quote) {
                return (
                  <div className="bk-quote" key={i.id}>
                    <Thumb item={i} Icon={g.icon} />
                    <span className="bk-txt">
                      <b>{i.label}</b>
                      {i.desc && <small>{i.desc}</small>}
                    </span>
                    <a className="bk-qbtn" href={waLink(site, i.label)} target="_blank" rel="noopener noreferrer">
                      Quote
                    </a>
                  </div>
                );
              }

              const on = selected.includes(i.id);
              if (i.free) {
                return (
                  <button type="button" key={i.id} aria-pressed={on} onClick={() => toggle(i.id)}
                          className={`bk-free${on ? ' on' : ''}`}>
                    <span className="top">
                      <span className="tile"><Search /></span>
                      <span className="txt">
                        <span className="pills"><b>FREE</b><i>No obligation</i></span>
                        <strong>{i.label}</strong>
                        {i.desc && <small>{i.desc}</small>}
                      </span>
                      <span className="bk-radio">{on && <Check />}</span>
                    </span>
                    <span className="strip">
                      <span>{(i.perks || []).map((p) => `✓ ${p}`).join(' · ')}</span>
                      <b>FREE</b>
                    </span>
                  </button>
                );
              }

              return (
                <button type="button" key={i.id} aria-pressed={on} onClick={() => toggle(i.id)}
                        className={`bk-item${on ? ' on' : ''}`}>
                  <Thumb item={i} Icon={g.icon} />
                  <span className="bk-txt">
                    <b>{i.label}</b>
                    {i.desc && <small>{i.desc}</small>}
                  </span>
                  <span className="bk-radio">{on && <Check />}</span>
                </button>
              );
            })}

            {g.care && (
              <p className="bk-care">
                Call our 24/7 customer care team for immediate assistance.<br />
                <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
              </p>
            )}
          </section>
        ))}
      </main>

      <div className="bk-bar">
        <div className="in">
          <span className="cnt">{chosen.length} selected</span>
          <a
            className={`btn bk-go${ready ? '' : ' is-off'}`}
            href={ready ? waHref : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!ready}
            onClick={(e) => { if (!ready) e.preventDefault(); }}
          >
            Continue <MessageCircle />
          </a>
        </div>
      </div>
    </>
  );
}