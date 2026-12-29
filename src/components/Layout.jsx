import { MessageCircle } from 'lucide-react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { useReveal } from '../reveal.js';

export default function Layout({ site, path, children }) {
  useReveal();

  return (
    <>
      <Header site={site} path={path} />
      <div id="top">{children}</div>
      <Footer site={site} />
      <a className="g-fab" href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle /> <span>WhatsApp</span></a>
    </>
  );
}
