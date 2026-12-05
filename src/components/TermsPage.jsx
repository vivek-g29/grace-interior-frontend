import { useEffect } from 'react';
import {
  ClipboardList, Wrench, CalendarDays, Wallet, RefreshCw, ShieldCheck, UserCheck, Globe, Siren, Scale,
  Check, Phone, MessageCircle,
} from 'lucide-react';
import BackButton from './BackButton.jsx';
import Logo from './Logo.jsx';

const FULL_NAME = 'Grace Interior Decoration L.L.C';
const SHORT_NAME = 'GraceInterior';
const DOMAIN = 'graceinteriorme.com'; // change this if your website address is different
const LAST_UPDATED = 'October 2026';

const SECTIONS = [
  { icon: Wrench, title: 'Services', a1: '#0e9f8e', a2: '#0a6b64', items: [
    'AC repair, maintenance, cleaning, installation & duct cleaning',
    'All services subject to availability and confirmation',
    'Same-day service offered where technicians are available',
  ] },
  { icon: CalendarDays, title: 'Booking & Appointments', a1: '#6a3fd1', a2: '#4a2a9e', items: [
    'Book via phone, WhatsApp, or website form',
    'Same-day service available, timing varies by location',
    'Provide accurate contact and location details',
  ] },
  { icon: Wallet, title: 'Pricing & Payments', a1: '#2a9d66', a2: '#1f7a4d', items: [
    'Prices communicated before service confirmation',
    'Additional charges may apply for extra work or parts',
    'Payment due immediately after service completion',
    'Cash, bank transfer, or agreed payment methods',
  ] },
  { icon: RefreshCw, title: 'Cancellation & Rescheduling', a1: '#e08a14', a2: '#b25e08', items: [
    'Cancel or reschedule at least 2 hours in advance',
    'Late cancellations may incur a service charge',
  ] },
  { icon: ShieldCheck, title: 'Warranty & Liability', a1: '#2f7fc4', a2: '#1d4f8f', items: [
    'Limited service warranty depending on service type',
    'Warranty excludes pre-existing issues, misuse, or external damage',
    `${SHORT_NAME} is not liable for indirect or incidental damages`,
  ] },
  { icon: UserCheck, title: 'Customer Responsibilities', a1: '#5b5bd6', a2: '#3f3fa8', items: [
    'Provide safe and clear access to the service area',
    'Ensure availability during the scheduled time',
    'Inform technicians of any known issues beforehand',
  ] },
  { icon: Globe, title: 'Website Use', a1: '#14a89a', a2: '#0b7a70', items: [
    'All content is for informational purposes only',
    'Unauthorized copying or reproduction is prohibited',
    'We reserve the right to update content at any time',
  ] },
  { icon: Siren, title: 'Emergency Services', a1: '#d9482f', a2: '#a82c18', items: [
    'Emergency services subject to technician availability',
    'Additional charges may apply for urgent or after-hours service',
  ] },
  { icon: Scale, title: 'Governing Law', a1: '#5b6b7a', a2: '#3a4756', items: [
    'Governed by the laws of the United Arab Emirates',
    'Continued use constitutes acceptance of any updates',
  ] },
];

export default function TermsPage({ site }) {
  useEffect(() => { document.title = `Terms & Conditions | ${SHORT_NAME}`; }, []);

  return (
    <>
      <header className="amc-top">
        <div className="wrap">
          <BackButton />
          <span className="ttl"><Logo /> Terms &amp; Conditions</span>
          <div className="amc-right">
            <a className="tc-privacy" href="/privacy">Privacy Policy →</a>
            <a className="tc-call" href={`tel:${site.phone}`}><i /> 24/7 Call</a>
          </div>
        </div>
      </header>

      <main className="wrap tc-page">
        <div className="tc-head">
          <h1><ClipboardList /> Terms &amp; Conditions</h1>
          <p>By using {SHORT_NAME} services, you agree to these terms. Last updated: {LAST_UPDATED}.</p>
        </div>

        <section className="tc-intro">
          <span className="tc-num">1.</span>
          <div>
            <h2>Introduction</h2>
            <p>
             Welcome to {FULL_NAME} These Terms and Conditions govern your use of <b>{DOMAIN}</b> and our interior design, decoration, repair, installation, and property maintenance services in Dubai, UAE. By accessing our website or booking our services, you agree to these terms.
            </p>
          </div>
        </section>

        <div className="tc-grid">
          {SECTIONS.map((s) => (
            <article className="tc-card" key={s.title} style={{ '--a1': s.a1, '--a2': s.a2 }}>
              <div className="tc-cover">
                <s.icon />
                <h3>{s.title}</h3>
              </div>
              <ul>
                {s.items.map((t) => <li key={t}><Check /> {t}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <section className="tc-q">
          <div>
            <h3>Questions about our Terms?</h3>
            <p>We're happy to explain anything. Contact us anytime.</p>
          </div>
          <div className="tc-q-btns">
            <a className="tc-q-tel" href={`tel:${site.phone}`}><Phone /> {site.phoneLabel}</a>
            <a className="tc-q-wa" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> WhatsApp
            </a>
          </div>
        </section>

        <div className="ac-help">
          <p>Need AC service? Book now — available 24/7.</p>
          <a className="btn btn-green" href={`tel:${site.phone}`}><Phone /> Call Now — Available 24/7</a>
        </div>
      </main>
    </>
  );
}