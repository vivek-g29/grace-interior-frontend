import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import Img from './Img.jsx';
import PageHero, { CtaBand } from './PageHero.jsx';
import ServiceDetailPage from './ServiceDetailPage.jsx';
import { SERVICE_CATS } from '../data/categories.js';

export default function ServicesPage({ site }) {
  const cat = new URLSearchParams(window.location.search).get('cat');
  useEffect(() => { document.title = 'Our Services | Grace Interior Decoration L.L.C.'; }, []);
  if (cat) return <ServiceDetailPage key={cat} site={site} />;
  return (
    <main>
      <PageHero eyebrow="Our Services" title={<>Complete Solutions<br />for Your Property</>} text="From beautiful interiors to essential maintenance, we provide everything you need — under one roof." img={['design/services-hero.jpg', 'design/hero-interior.jpg', 'hero-dubai.jpg']} />
      <section className="g-wrap g-sec"><div className="g-cards3">
        {SERVICE_CATS.map((c) => (
          <a className="g-card big" href={c.href} key={c.id}>
            <div className="g-card-img"><Img srcs={c.img} alt={c.title}><span className="g-ph" /></Img></div>
            <span className="g-badge"><c.icon /></span>
            <div className="g-card-b col"><b>{c.title}</b><p>{c.blurb}</p><span className="g-more">Learn More <ArrowRight /></span></div>
          </a>
        ))}
      </div></section>
      <CtaBand />
    </main>
  );
}
