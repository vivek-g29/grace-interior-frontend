import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import PageHero from './PageHero.jsx';
import { SERVICE_CATS } from '../data/categories.js';

export default function ContactPage({ site }) {
  const [v, setV] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  useEffect(() => { document.title = 'Contact Us | Grace Interior Decoration L.L.C.'; }, []);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  // Opens WhatsApp with the message filled in. Swap for your own API call if you add a contact endpoint.
  const send = (e) => {
    e.preventDefault();
    const t = `Hello Grace Interior, I'm ${v.name}.\nPhone: ${v.phone}\nEmail: ${v.email}\nService: ${v.service || 'General enquiry'}\n\n${v.message}`;
    window.open(`${site.whatsapp}${site.whatsapp.includes('?') ? '&' : '?'}text=${encodeURIComponent(t)}`, '_blank', 'noopener');
  };
  return (
    <main>
      <PageHero eyebrow="Get in Touch" title="We're Here to Help" text="Have a question, need a quote, or want to book a service? Reach out to us — we'd love to hear from you." img={['design/contact-hero.jpg', 'design/hero-interior.jpg', 'hero-dubai.jpg']} />
      <section className="g-info"><div className="g-wrap">
        <a href={`tel:${site.phone}`}><i><Phone /></i><span><b>{site.phoneLabel}</b>Call us</span></a>
        <a href={`mailto:${site.email}`}><i><Mail /></i><span><b>{site.email}</b>Email us</span></a>
        <span><i><MapPin /></i><span><b>Dubai, UAE</b>Our Location</span></span>
      </div></section>
      <section className="g-wrap g-sec g-contact">
        <form onSubmit={send}>
          <h3>Send Us a Message</h3>
          <input required placeholder="Full Name *" value={v.name} onChange={set('name')} />
          <input required type="tel" placeholder="Phone Number *" value={v.phone} onChange={set('phone')} />
          <input required type="email" placeholder="Email Address *" value={v.email} onChange={set('email')} />
          <select value={v.service} onChange={set('service')}><option value="">Select Service</option>{SERVICE_CATS.flatMap((c) => [c, ...(c.children || [])]).map((c) => <option key={c.id}>{c.title}</option>)}</select>
          <textarea required rows={4} placeholder="Your Message *" value={v.message} onChange={set('message')} />
          <button className="g-btn g-btn-dark wide" type="submit">Send Message</button>
        </form>
        <div><h3>Our Location</h3>
          <iframe title="Dubai map" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=55.10%2C25.05%2C55.40%2C25.30&layer=mapnik&marker=25.2048%2C55.2708" />
        </div>
      </section>
    </main>
  );
}
