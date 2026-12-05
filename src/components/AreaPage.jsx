import Logo from './Logo.jsx';
import BackButton from './BackButton.jsx';
import { useEffect } from 'react';
import { ChevronLeft, Phone, Snowflake, MapPin, MessageCircle, CalendarDays } from 'lucide-react';
import { findArea } from '../data/areas.js';
import { QUOTE_TABS } from '../data/quotes.js';

export default function AreaPage({ site, slug }) {
  const area = findArea(slug);

  useEffect(() => {
    document.title = area
      ? `AC Repair & Maintenance in ${area.name} | ${site.brandName}`
      : `Area not found | ${site.brandName}`;
  }, [area, site.brandName]);

  if (!area) {
    return (
      <div className="bk-done">
        <h2>Area not found</h2>
        <p>We couldn't find that area.</p>
        <a className="btn btn-blue" href="/#areas">See all areas</a>
      </div>
    );
  }

  const bookUrl = `/book?area=${encodeURIComponent(area.name)}`;
  const waText = encodeURIComponent(`Hi ${site.brandName}, I need a service in ${area.name}.`);
  const waUrl = `${site.whatsapp}${site.whatsapp.includes('?') ? '&' : '?'}text=${waText}`;

  return (
    <>
      <header className="amc-top">
        <div className="wrap">
            <BackButton fallback="/#areas" />
          <span className="ttl">
            <Logo /> {site.brandName}
            <span className="muted">/ {area.name}</span>
          </span>
          <div className="amc-right">
            <a className="btn btn-blue btn-sm" href={bookUrl}>Book Now</a>
            <a className="btn btn-red btn-sm" href={`tel:${site.phone}`}><Phone /> Call</a>
          </div>
        </div>
      </header>

      <main>
        <section className="wrap ar-hero">
          <span className="ar-pin"><MapPin /> {area.name}, Dubai</span>
          <h1>AC Repair &amp; Maintenance in <span>{area.name}</span></h1>
          <p className="sub">Affordable, fast AC repair and maintenance in {area.name}.</p>
          {area.near && <p className="near">Near: {area.near}</p>}
          <div className="ar-cta">
            <a className="btn btn-green" href={waUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> Book via WhatsApp
            </a>
            <a className="btn btn-blue" href={bookUrl}><CalendarDays /> Book Online</a>
            <a className="btn btn-outline" href={`tel:${site.phone}`}><Phone /> Call Now</a>
          </div>
        </section>

        <section className="wrap ar-sec">
          <h2 className="ar-h2">Our services in {area.name}</h2>
          <div className="ar-svc">
            {QUOTE_TABS.map((t) => (
              <a className="svc ar-card" key={t.id} href={`/services?cat=${t.id}`}>
                <div className="svc-ico"><t.icon /></div>
                <h3>{t.title}</h3>
                <p>{t.blurb}</p>
              </a>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}