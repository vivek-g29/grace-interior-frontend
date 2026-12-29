import { ArrowRight, Home, PencilRuler, Wrench, Sparkles } from 'lucide-react';
import Img from './Img.jsx';
import { SERVICE_CATS, HOME_CATS } from '../data/categories.js';

const REEL = ['villa-ac-renovation.mp4', 'ac-technician-action.mp4', 'ac-service-live.mp4'];

export default function HomePage() {
  return (
    <main>
      <section className="g-hero dark">
        <div className="g-hero-img"><Img srcs={['design/hero-interior.jpg', 'hero-dubai.jpg', 'FreezeAC-technician.png']} alt="Elegant living room in Dubai" /></div>
        <div className="g-wrap g-hero-txt">
          <span className="g-eye g-in g-d1">Welcome To</span>
          <h1 className="g-title">
            <span className="g-name g-in g-d2">Grace Interior Decoration</span>
            <span className="g-lead g-in g-d3">We Are a Leading</span>
            <em className="g-shine g-in g-d4">Design, Decoration and <span className="g-nw">Fit-Out</span></em>
          </h1>
          <p className="g-in g-d5">Company in Dubai, UAE</p>
          <div className="g-row"><a className="g-btn g-btn-gold" href="/services">Explore Our Services <ArrowRight /></a><a className="g-btn g-btn-ghost" href="/book">Book a Service</a></div>
          <div className="g-chips">{HOME_CATS.map((c) => <a key={c.id} href={c.href}><c.icon /> {c.title}</a>)}</div>
        </div>
      </section>

      <section className="g-wrap g-sec">
        <div className="g-sechead"><div><span className="g-eye dark">Our Services</span><h2>One Partner for Your Complete Property Care</h2></div><a href="/services" className="g-more">View All Services →</a></div>
        <div className="g-cards3">
          {HOME_CATS.map((c) => (
            <a className="g-card" href={c.href} key={c.id}>
              <div className="g-card-img"><Img srcs={c.img} alt={c.title}><span className="g-ph" /></Img></div>
              <span className="g-badge"><c.icon /></span>
              <div className="g-card-b"><b>{c.title}{c.children && <small>{c.blurb}</small>}</b><ArrowRight /></div>
            </a>
          ))}
        </div>
      </section>

      <section className="g-wrap">
        <div className="g-feature">
          <div className="g-feature-t"><h3>Transform Your Space</h3><p>Elegant interiors, reliable maintenance, complete peace of mind.</p><a className="g-btn g-btn-white" href="/projects">View Our Projects →</a></div>
          <div className="g-feature-i"><Img srcs={['design/transform.jpg', 'design/hero-interior.jpg', 'hero-dubai.jpg']} alt="" /></div>
          <div className="g-feature-q"><Home strokeWidth={1.4} /><b>Quality<br />Design<br />&amp; Service</b></div>
        </div>
      </section>

      <section className="g-wrap g-sec">
        <div className="g-sechead"><div><span className="g-eye dark">See Us at Work</span><h2>Recent Work in Action</h2></div><a href="/projects" className="g-more">All Projects →</a></div>
        <div className="g-reel">{REEL.map((v) => <video key={v} src={`/media/${v}#t=0.1`} controls muted playsInline preload="metadata" />)}</div>
      </section>

      <section className="g-strip"><div className="g-wrap"><span><PencilRuler /> Design</span><span><Wrench /> Maintain</span><span><Sparkles /> Improve</span></div></section>
    </main>
  );
}
