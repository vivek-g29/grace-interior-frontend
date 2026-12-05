import { useEffect, useState } from 'react';
import {
  Star, ShieldCheck, TrendingUp, Users, Bell, Wrench, Zap, Headphones, Briefcase, MapPin, Clock,
  ChevronDown, Send, MessageCircle, 
} from 'lucide-react';
import BackButton from './BackButton.jsx';
import Logo from './Logo.jsx';
import { waUrl } from '../data/acServices.js';

const FULL_NAME = 'Grace Interior Decoration L.L.C';
const SHORT_NAME = 'Grace Interior';

// Hiring email for the "Email your CV" button. The button stays hidden until you fill this in.
const CAREERS_EMAIL = '';

const PERKS = [
  { icon: Star, title: 'Competitive Pay',
    text: 'Salary + performance bonuses tied to job completion and customer ratings.' },
  { icon: ShieldCheck, title: 'Visa & Insurance',
    text: 'Employment visa, medical insurance, and all UAE labour law benefits provided.' },
  { icon: TrendingUp, title: 'Growth Path',
    text: 'Clear progression from technician to senior tech to team lead. We promote from within.' },
  { icon: Users, title: 'Great Team',
    text: 'Work alongside experienced professionals in a supportive, no-nonsense environment.' },
];

const ROLES = [
  { icon: Wrench, title: 'AC Technician – Split & Central Units', dept: 'Technical', place: 'Dubai, UAE', type: 'Full-time' },
  { icon: Zap, title: 'Electrical & AC Installation Technician', dept: 'Technical', place: 'Dubai, UAE', type: 'Full-time' },
  { icon: Headphones, title: 'Customer Service & Booking Coordinator', dept: 'Operations', place: 'Dubai, UAE (Remote-friendly)', type: 'Full-time' },
];

export default function CareersPage({ site }) {
  const [open, setOpen] = useState(null);

  useEffect(() => { document.title = `Careers | ${SHORT_NAME}`; }, []);

  return (
    <div className="cr">
      <header className="cr-top">
        <div className="wrap">
          <BackButton className="cr-back" label={`Back to ${SHORT_NAME}`} />
          <span className="cr-brand"><Logo /> {SHORT_NAME} Careers</span>
        </div>
      </header>

      <main className="wrap">
        <section className="cr-hero">
          <span className="cr-pill">We're hiring soon</span>
          <h1>Join Dubai's Most <span>Trusted AC Team</span></h1>
          <p>
            {SHORT_NAME} keeps Dubai cool — 24/7, 365 days a year. We're building a team of skilled technicians
            and sharp operators who take pride in great work. If that's you, we'd love to hear from you.
          </p>
        </section>

        <h2 className="cr-label">Why {SHORT_NAME}</h2>
        <div className="cr-perks">
          {PERKS.map((p) => (
            <article className="cr-perk" key={p.title}>
              <span className="cr-ic"><p.icon /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>

        <h2 className="cr-label">Open roles</h2>
        <div className="cr-note">
          <Bell />
          <p>
            These roles are <b>opening soon</b>. Express your interest now and we'll contact you first when we
            start hiring.
          </p>
        </div>

        <div className="cr-roles">
          {ROLES.map((r, i) => {
            const isOpen = open === i;
            return (
              <article className="cr-role" key={r.title}>
                <button type="button" className="cr-role-h" aria-expanded={isOpen}
                        onClick={() => setOpen(isOpen ? null : i)}>
                  <span className="cr-role-ic"><r.icon /></span>
                  <span className="cr-role-main">
                    <b>{r.title}</b>
                    <span className="cr-meta">
                      <span><Briefcase /> {r.dept}</span>
                      <span><MapPin /> {r.place}</span>
                      <span><Clock /> {r.type}</span>
                    </span>
                  </span>
                  <span className="cr-badge">Stay tuned</span>
                  <ChevronDown className={`cr-chev${isOpen ? ' open' : ''}`} />
                </button>
                {isOpen && (
                  <div className="cr-role-b">
                    <p>This role opens soon. Message us on WhatsApp to register your interest and we'll contact you first.</p>
                    <a className="btn cr-wa" target="_blank" rel="noopener noreferrer"
                       href={waUrl(site, `Hi ${SHORT_NAME}, I'm interested in the role: ${r.title}`)}>
                      <MessageCircle /> Express interest
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <section className="cr-cta">
          <span className="cr-cta-ic"><Send /></span>
          <h2>Don't see your role?</h2>
          <p>Send your CV anyway. If you're great at what you do, we'll find a place for you.</p>
                   <div className="cr-cta-btns">
            <a className="btn cr-wa" target="_blank" rel="noopener noreferrer"
               href={waUrl(site, `Hi ${SHORT_NAME}, I'd like to send my CV.`)}>
              Message us on WhatsApp
            </a>
            <a className="btn cr-mail"
               href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent('CV for Grace Interior')}`}>
              Email your CV
            </a>
          </div>
        </section>
      </main>

      <footer className="cr-foot">
        © {new Date().getFullYear()} {FULL_NAME} —Interior Design & Property Maintenance Services in Dubai, UAE.
      </footer>
    </div>
  );
}