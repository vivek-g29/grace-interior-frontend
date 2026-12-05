import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/services.js';

export default function Services({ onBook }) {
  return (
    <section className="block alt" id="services">
      <div className="wrap">
        <div className="sec-head">
          <h2>Our Services</h2>
          <p>AC, electrical, plumbing and handyman work across Dubai.</p>
        </div>
        <div className="svc-grid">
          {CATEGORIES.map((c) => (
            <article className="svc" key={c.title}>
              <div className="svc-ico"><c.icon /></div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.items && (
                <ul className="svc-items">
                  {c.items.map((i) => <li key={i.label}>{i.label}</li>)}
                </ul>
              )}
              <button className="btn btn-blue" onClick={() => onBook(c.service)}>
                {c.cta} <ArrowRight />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}