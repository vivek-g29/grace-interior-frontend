import { useState } from 'react';
import { Phone, ChevronDown, Menu, X } from 'lucide-react';
import { SERVICE_CATS } from '../data/categories.js';

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services', menu: true },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

export function Brand({ light }) {
  return (
    <a className={`g-brand${light ? ' light' : ''}`} href="/" aria-label="Grace Interior Decoration L.L.C. home">
      <span className="g-brand-ico"><img src="/logo.png" alt="" /></span>
      <span><b>Grace</b><small>Interior decoration L.L.C</small></span>
    </a>
  );
}

export default function Header({ site, path }) {
  const [open, setOpen] = useState(false);
  const on = (h) => (h === '/' ? path === '/' : path.startsWith(h));
  return (
    <header className="g-header">
      <div className="g-wrap g-hbar">
        <Brand />
        <nav className="g-nav" aria-label="Main">
          {NAV.map((n) => n.menu ? (
            <div className="g-dd" key={n.href}>
              <a href={n.href} className={on(n.href) ? 'on' : ''}>{n.label} <ChevronDown className="chev" /></a>
              <div className="g-dd-menu">
                {SERVICE_CATS.flatMap((c) => [c, ...(c.children || []).map((s) => ({ ...s, sub: true }))])
                  .map((c) => <a key={c.id} href={c.href} className={c.sub ? 'sub' : ''}><c.icon /> {c.title}</a>)}
              </div>
            </div>
          ) : <a key={n.href} href={n.href} className={on(n.href) ? 'on' : ''}>{n.label}</a>)}
        </nav>
        <div className="g-actions">
          <a className="g-btn g-btn-line g-call" href={`tel:${site.phone}`}><Phone /> Call Now</a>
          <a className="g-btn g-btn-dark" href="/book">Book Now</a>
          <button type="button" className="g-burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav className="g-mnav" onClick={() => setOpen(false)}>
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a href={`tel:${site.phone}`}>Call Now</a>
        </nav>
      )}
    </header>
  );
}
