import { Timer, Target, ShieldCheck } from 'lucide-react';

const POINTS = [
  { icon: Timer, title: '30-Min Response', text: 'Real-time dispatch ensures a technician reaches any Dubai location within 30 minutes.' },
  { icon: Target, title: 'Certified Experts', text: 'Licensed technicians with 10+ years experience and advanced diagnostic training.' },
  { icon: ShieldCheck, title: 'Full Guarantee', text: '100% satisfaction guarantee on every job.' },
];

export default function WhyUs() {
  return (
    <section className="block alt" id="why">
      <div className="wrap">
        <div className="sec-head">
          <h2>Why Grace Interior?</h2>
          <p>Quality service backed by experience</p>
        </div>
        <div className="why-grid">
          {POINTS.map((p) => (
            <div className="why" key={p.title}>
              <h3><p.icon /> {p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}