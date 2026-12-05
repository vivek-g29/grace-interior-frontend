import { useEffect } from 'react';
import {
  Lock, ShieldCheck, Database, Target, Share2, Cookie, BadgeCheck, Megaphone, Siren, Search, Wrench,
  Phone, Heart, Check, ChevronRight, MessageCircle,
} from 'lucide-react';
import BackButton from './BackButton.jsx';
import Logo from './Logo.jsx';

const SHORT_NAME = 'Grace Interior';
const DOMAIN = 'graceinterior.in'; // change this if your website address is different
const LAST_UPDATED = 'October 2026';

const PRACTICES = [
  { icon: Database, title: 'Information We Collect', a1: '#2f7fc4', a2: '#1d4f8f', items: [
    'Name, phone number, and email address',
    'Service address and location details',
    'Service details and booking information',
    'Communication records (calls, WhatsApp, messages)',
  ] },
  { icon: Target, title: 'How We Use Your Data', a1: '#6a3fd1', a2: '#4a2a9e', items: [
    'Schedule and deliver AC services',
    'Communicate regarding bookings and support',
    'Improve our services and customer experience',
    'Send service updates or promotional offers',
  ] },
  { icon: Lock, title: 'Data Protection', a1: '#2a9d66', a2: '#1f7a4d', items: [
    'Appropriate security measures in place',
    'Data stored securely, authorized personnel only',
    'We never sell or rent your personal information',
  ] },
  { icon: Share2, title: 'Sharing of Information', a1: '#e08a14', a2: '#b25e08', items: [
    'Shared with technicians for service delivery only',
    'Shared when required by law or legal authorities',
    'Never sold or rented to third parties',
  ] },
  { icon: Cookie, title: 'Cookies & Website', a1: '#14a89a', a2: '#0b7a70', items: [
    'Cookies used to improve user experience',
    'Tracks website performance and usage',
    'You can disable cookies in browser settings',
  ] },
  { icon: BadgeCheck, title: 'Your Rights', a1: '#5b5bd6', a2: '#3f3fa8', items: [
    'Request access to your personal data',
    'Request correction or deletion of your data',
    'Opt out of marketing communications',
  ] },
];

const ISSUES = [
  { icon: Search, title: 'Stolen or Missing Items', badge: 'Within 24 hours', a1: '#d9482f', a2: '#a82c18', items: [
    'Report within 24 hours of service completion',
    'Provide clear details and supporting evidence',
  ] },
  { icon: Wrench, title: 'Damaged or Broken Items', badge: 'Within 24 hours', a1: '#e08a14', a2: '#b25e08', items: [
    'Report within 24 hours of service completion',
    'Include photos or proof of damage if possible',
  ] },
  { icon: Phone, title: 'How to Report', badge: 'Anytime', a1: '#2a9d66', a2: '#1f7a4d', items: [
    'Phone call',
    'WhatsApp message',
    'Website contact form',
  ] },
];

export default function PrivacyPage({ site }) {
  useEffect(() => { document.title = `Privacy Policy | ${SHORT_NAME}`; }, []);

  return (
    <>
      <header className="amc-top">
        <div className="wrap">
          <BackButton />
          <span className="ttl"><Logo /> Privacy Policy</span>
          <div className="amc-right">
            <a className="tc-privacy" href="/terms">Terms &amp; Conditions →</a>
            <a className="tc-call" href={`tel:${site.phone}`}><i /> 24/7 Call</a>
          </div>
        </div>
      </header>

      <main className="wrap tc-page">
        <div className="tc-head">
          <h1><Lock /> Privacy Policy</h1>
          <p>
            How {SHORT_NAME} collects, uses, and protects your personal data. Last updated: {LAST_UPDATED}.
          </p>
        </div>

        <div className="pv-sec">
          <h2>Our Data Practices</h2>
          <i className="ln" />
          <span>{PRACTICES.length} sections</span>
        </div>

        <section className="pv-commit">
          <ShieldCheck />
          <div>
            <h3>Our Commitment to Your Privacy</h3>
            <p>
              {SHORT_NAME} respects your privacy and is committed to protecting your personal information. This
              Privacy Policy explains how we collect, use, and safeguard your data when you use our website or
              services. <b>We will never sell your data.</b>
            </p>
          </div>
        </section>

        <div className="tc-grid">
          {PRACTICES.map((s) => (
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

        <section className="pv-update">
          <Megaphone />
          <div>
            <h3>Updates to This Policy</h3>
            <p>
              {SHORT_NAME} may update this Privacy Policy at any time. Continued use of our services means you
              accept the updated policy. For inquiries, call <a href={`tel:${site.phone}`}>{site.phoneLabel}</a> or
              visit <a href={`https://${DOMAIN}`}>{DOMAIN}</a>.
            </p>
          </div>
        </section>

        <div className="pv-sec">
          <h2><Siren /> Reporting Issues</h2>
          <i className="ln" />
          <span>Report any concerns</span>
        </div>

        <div className="tc-grid">
          {ISSUES.map((s) => (
            <article className="tc-card" key={s.title} style={{ '--a1': s.a1, '--a2': s.a2 }}>
              <div className="tc-cover">
                <span className="pv-badge">{s.badge}</span>
                <s.icon />
                <h3>{s.title}</h3>
              </div>
              <ul>
                {s.items.map((t) => <li key={t} className="soft"><ChevronRight /> {t}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <section className="pv-dark">
          <span className="tag">VIP</span>
          <Heart className="big" />
          <h3>{SHORT_NAME} Commitment</h3>
          <p>
            We are committed to customer satisfaction and fair resolution of all concerns. Our team will review
            and respond promptly to any issue.
          </p>
          <div className="btns">
            <a className="btn pv-call" href={`tel:${site.phone}`}><Phone /> Call Us Now</a>
            <a className="btn pv-wa" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> WhatsApp Us
            </a>
          </div>
        </section>

        <div className="ac-help">
          <p>Need AC service? We're available 24/7.</p>
          <a className="btn btn-green" href={`tel:${site.phone}`}><Phone /> Call Now — Available 24/7</a>
        </div>
      </main>
    </>
  );
}