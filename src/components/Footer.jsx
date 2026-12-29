import { Phone, Mail, MapPin } from 'lucide-react';
import { SERVICE_CATS } from '../data/categories.js';
import { Brand } from './Header.jsx';


const P = {
  Facebook: 'M14 8V6.5c0-.8.2-1.2 1.3-1.2H17V2h-2.6C11.5 2 10 3.6 10 6.2V8H8v3.3h2V22h4v-10.7h2.6L17 8z',
  Instagram: 'M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 6a1 1 0 110 2 1 1 0 010-2z',
  Linkedin: 'M4.5 3a2 2 0 110 4 2 2 0 010-4zM3 9h3v12H3V9zm6 0h2.9v1.7c.6-1 1.8-2 3.6-2 3.1 0 3.5 2 3.5 4.6V21h-3v-6.3c0-1.5 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9V9z',
  Youtube: 'M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z',
};
const Soc = ({ n }) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={P[n]} /></svg>;

export default function Footer({ site }) {
  const links = [['Home', '/'], ['Services', '/services'], ['About', '/about'], ['Projects', '/projects'], ['Contact', '/contact']];
  return (
    <footer className="g-footer">
      <div className="g-wrap g-fgrid">
        <div><Brand light /><p className="g-tag">Design &nbsp;|&nbsp; Maintain &nbsp;|&nbsp; Enhance</p></div>
        <div><h4>Quick Links</h4>{links.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div>
        <div><h4>Our Services</h4>{SERVICE_CATS.filter((c) => c.id !== 'amc').flatMap((c) => [c, ...(c.children || []).map((s) => ({ ...s, sub: true }))])
          .map((c) => <a key={c.id} href={c.href} className={c.sub ? 'sub' : ''}>{c.title}</a>)}</div>
        <div>
          <h4>Get In Touch</h4>
          <a href={`tel:${site.phone}`}><Phone /> {site.phoneLabel}</a>
          <a href={`mailto:${site.email}`}><Mail /> {site.email}</a>
          <span><MapPin /> Dubai, UAE</span>
          <div className="g-social">
            <a href={site.facebook} aria-label="Facebook"><Soc n="Facebook" /></a>
            <a href={site.instagram} aria-label="Instagram"><Soc n="Instagram" /></a>
            <a href={site.linkedin} aria-label="LinkedIn"><Soc n="Linkedin" /></a>
            <a href={site.youtube} aria-label="YouTube"><Soc n="Youtube" /></a>
          </div>
        </div>
      </div>
      <div className="g-wrap g-fbar">
        <span>© {new Date().getFullYear()} Grace Interior Decoration L.L.C. — Interior Design &amp; Property Maintenance Services in Dubai, UAE.</span>
        <span><a href="/terms">Terms</a> · <a href="/privacy">Privacy</a> · <a href="/careers">Careers</a></span>
      </div>
    </footer>
  );
}
