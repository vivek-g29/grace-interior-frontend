import { useEffect, useState } from 'react';
import { MEDIA_BASE } from '../config.js';
import PageHero, { CtaBand } from './PageHero.jsx';
import { PROJECTS, PROJECT_FILTERS } from '../data/projects.js';

function Card({ p }) {
  const [bad, setBad] = useState(false);
  if (bad && p.optional) return null;
  const src = MEDIA_BASE + p.file;
  return (
    <figure className="g-proj">
      {bad ? <div className="g-ph" /> : p.video
        ? <video src={`${src}#t=0.1`} controls muted playsInline preload="metadata" onError={() => setBad(true)} />
        : <img src={src} alt={p.title} loading="lazy" onError={() => setBad(true)} />}
      <figcaption><b>{p.title}</b><span>{p.subtitle}</span></figcaption>
    </figure>
  );
}

export default function ProjectsPage() {
  const [f, setF] = useState('all');
  useEffect(() => { document.title = 'Our Projects | Grace Interior Decoration L.L.C.'; }, []);
  const list = PROJECTS.filter((p) => f === 'all' || p.category === f);
  return (
    <main>
      <PageHero eyebrow="Our Projects" title="Spaces We've Transformed" text="Explore our interior design and property maintenance projects — from modern homes to offices, apartments and villas in Dubai." img={['design/projects-hero.jpg', 'design/hero-interior.jpg', 'hero-dubai.jpg']} />
      <section className="g-wrap g-sec">
        <div className="g-filters">{PROJECT_FILTERS.map((x) => <button key={x.id} type="button" className={f === x.id ? 'on' : ''} onClick={() => setF(x.id)}>{x.label}</button>)}</div>
        <div className="g-grid">{list.map((p) => <Card key={p.id} p={p} />)}</div>
      </section>
      <CtaBand title="Have a project in mind?" text="Tell us about your space and we will send you a quotation." />
    </main>
  );
}
