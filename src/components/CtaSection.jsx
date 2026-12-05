import {
  Rocket, Siren, MapPin, Star, ShieldCheck, Search, CalendarDays, Phone, CreditCard,
} from 'lucide-react';

const STATS = [
  { icon: Siren, color: 'var(--red)', b: '24/7', s: 'Emergency' },
  { icon: MapPin, color: 'var(--blue)', b: 'All Dubai', s: 'Coverage' },
  { icon: Star, color: 'var(--star)', b: '4.9 / 5', s: 'Rating' },
  { icon: ShieldCheck, color: 'var(--green)', b: '100%', s: 'Guarantee' },
];

export default function CtaSection({ site }) {
  return (
    <section className="cta">
      <div className="wrap">
        <h2><Rocket /> Ready to get started?</h2>
        <p>Available 24/7 for emergency calls. Book your service today.</p>

        <div className="btns">
          <a className="btn cta-free" href="/book?service=free-inspection">
            <Search /> FREE AC Inspection with Repair Service
          </a>
          <a className="btn btn-blue" href="/book"><CalendarDays /> Book a Service Now</a>
          <a className="btn cta-call" href={`tel:${site.phone}`}><Phone /> Call: {site.phoneLabel}</a>
          <a className="btn btn-green" href={site.payUrl} target="_blank" rel="noopener noreferrer">
            <CreditCard /> Pay Online
          </a>
        </div>

        <div className="cta-stats">
          {STATS.map((s) => (
            <div key={s.s}>
              <s.icon style={{ color: s.color }} />
              <b>{s.b}</b>
              <span>{s.s}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}