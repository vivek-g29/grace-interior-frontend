import Logo from './Logo.jsx';
import BackButton from './BackButton.jsx';
import { MEDIA_BASE } from '../config.js';
import { useEffect } from 'react';
import { ChevronLeft, Phone, ClipboardList, Check, MessageCircle, Snowflake, Zap, Droplets, Wrench } from 'lucide-react';

const PLANS = [
  { icon: Snowflake, title: 'AC Maintenance', a1: '#0e9f8e', a2: '#0a6b64',
    text: 'Regular servicing and performance checks for year-round comfort',
    items: ['Quarterly inspections', 'Filter replacement', 'Gas level monitoring', 'Priority emergency support'] },
  { icon: Zap, title: 'Electrical Services', a1: '#e08a14', a2: '#b25e08',
    text: 'Certified electricians for all residential and commercial needs',
    items: ['Wiring inspections', 'Circuit breaker checks', 'Lighting maintenance', 'Emergency repairs'] },
  { icon: Droplets, title: 'Plumbing Services', a1: '#2f7fc4', a2: '#1d4f8f',
    text: 'Expert plumbers for leak detection, repairs and maintenance',
    items: ['Leak detection & repair', 'Pipe maintenance', 'Water heater servicing', '24/7 emergency support'] },
  { icon: Wrench, title: 'General Maintenance', a1: '#d9482f', a2: '#a82c18',
    text: 'Multi-skilled property technicians for all your maintenance needs',
    items: ['Painting & touch-ups', 'Carpentry work', 'Door & window repairs', 'Preventive maintenance'] },
];

const quoteUrl = (site, name) => {
  const text = encodeURIComponent(`Hi ${site.brandName}, I'd like an AMC quote for ${name}.`);
  return `${site.whatsapp}${site.whatsapp.includes('?') ? '&' : '?'}text=${text}`;
};

const villaUrl = (site) =>
  `${site.whatsapp}${site.whatsapp.includes('?') ? '&' : '?'}text=${encodeURIComponent(`Hi ${site.brandName}, I'd like to book a villa renovation.`)}`;

export default function AmcPage({ site }) {
  useEffect(() => { document.title = `AMC Services | ${site.brandName}`; }, [site.brandName]);

  return (
    <>
      <header className="amc-top">
        <div className="wrap">
           <BackButton />
          <span className="ttl">	<Logo /> AMC Services</span>
          <a className="btn btn-red btn-sm amc-call" href={`tel:${site.phone}`}><Phone /> 24/7 Call</a>
        </div>
      </header>

      <main className="wrap amc-page">
        <div className="amc-hero">
          <h1><ClipboardList /> Annual Maintenance Contracts</h1>
          <p>Year-round comfort for villas and commercial properties. Choose a service below to get a quote via WhatsApp.</p>
        </div>

        <div className="amc-grid">
          {PLANS.map((p) => (
            <article className="amc-card" key={p.title} style={{ '--a1': p.a1, '--a2': p.a2 }}>
              <div className="cover">
                <span className="tag">AMC</span>
                <span className="big"><p.icon /></span>
                <h3>{p.title}</h3>
              </div>
              <div className="amc-body">
                <p>{p.text}</p>
                <ul>
                  {p.items.map((i) => <li key={i}><Check /> {i}</li>)}
                </ul>
                <a className="btn amc-quote" href={quoteUrl(site, p.title)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> Get Quote
                </a>
              </div>
            </article>
          ))}
        </div>
                <section className="amc-villa">
          <div className="amc-villa-l">
            <span className="amc-pill">Real project</span>
            <h2>A full villa, <span>renovated end to end.</span></h2>
            <p>
              Complete villa renovation — civil and construction work, electrical, plumbing and the full AC
              system — handled by our own crew, then kept running on an Annual Maintenance Contract. No stock
              footage. This is the actual job.
            </p>
            <ul className="amc-facts">
              <li><b>Full villa</b><span>renovation &amp; build</span></li>
              <li><b>On-site</b><span>documented</span></li>
              <li><b>AMC-backed</b><span>aftercare</span></li>
            </ul>
            <a className="btn amc-villa-btn" href={villaUrl(site)} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> Book a villa renovation
            </a>
            <small>WhatsApp {site.phoneLabel} · replies in minutes</small>
          </div>
          <div className="amc-phone">
            <span className="amc-live"><i /> Live work</span>
            <video src={`${MEDIA_BASE}villa-ac-renovation.mp4`} autoPlay muted loop playsInline preload="metadata" />
          </div>
        </section>

        <div className="ac-help">
          <p>Need help choosing? Talk to our experts.</p>
          <a className="btn btn-green" href={`tel:${site.phone}`}><Phone /> Call Now — Available 24/7</a>
        </div>
      </main>
    </>
  );
}