import { useState } from 'react';
import {
  Trophy, Siren, Search, Phone, HardHat, Home, Wrench, Star, MapPin, ShieldCheck,
  ArrowRight, LayoutGrid, ClipboardList, CalendarDays,
} from 'lucide-react';
import LogoIcon from './LogoIcon.jsx';
import { MEDIA_BASE } from '../config.js';
// import BookMenu from './BookMenu.jsx';
import ServicesMenu from './ServicesMenu.jsx';

export default function Hero({ site, onBook }) {
  const [imgFailed, setImgFailed] = useState(false);
  const tel = `tel:${site.phone}`;

  return (
    <>
      <section className="hero" style={{ '--hero-img': `url(${MEDIA_BASE}hero-dubai.jpg)` }}>

        <div className="wrap hero-grid">
          <div>
            <div className="badges">
              <span className="badge"><Trophy /> #1 Rated in Dubai</span>
              <span className="badge red"><Siren /> 24/7 Emergency</span>
            </div>
            <h1>Interior Design &amp; Property Maintenance in Dubai</h1>
            {/* <p className="sub">Same-Day Service Guaranteed</p> */}
            <p className="sub">Design. Repair. Maintain. Improve.</p>
            <p className="lead">
             Professional interior solutions and reliable home maintenance services for residential and commercial spaces across Dubai, UAE. Trusted by 7,100+ homes &amp; businesses. Licensed technicians, transparent pricing.
            </p>
            <div className="hero-actions">
              <button className="btn btn-blue act-main" onClick={() => onBook('free-inspection')}>
                <Search /> FREE AC Inspection with Repair Service <ArrowRight />
              </button>
              <a className="btn btn-ghost" href="/services"><LayoutGrid /> Services <ArrowRight /></a>
              <a className="btn btn-ghost" href="/amc"><ClipboardList /> AMC <ArrowRight /></a>
              {/* <BookMenu onBook={onBook} className="btn btn-ghost" /> */}
              <a className="btn btn-ghost" href="/book"><CalendarDays /> Book Now <ArrowRight /></a>
              <a className="btn btn-red" href={tel}><Phone /> Call Now <ArrowRight /></a>
            </div>
            <div className="checks">
              <span>Licensed Technicians</span>
              <span>Same Day Service</span>
              <span>100% Satisfaction</span>
            </div>
          </div>

          <div className="hero-card">
            <div className="tech-img" role="img" aria-label="FreezeAC technician ready to serve in Dubai">
              {imgFailed ? <HardHat /> : (
                <img src={`${MEDIA_BASE}freezeac-technician.jpg`} alt="" onError={() => setImgFailed(true)} />
              )}
            </div>
            <span className="team-pill"><i /> {site.brandName} Team</span>
            <div className="info">
              <div className="info-l">
                 <b><LogoIcon /> Expert Technicians</b>
                <span>Certified &amp; ready to serve</span>
              </div>
              <div className="resp">30 min<small>Response</small></div>
            </div>
          </div>
        </div>
      </section>

      <div className="stats">
        <div className="wrap">
          <span><Home /> 7,100+ customers</span><span className="sep">|</span>
          <span><Wrench /> 8,000+ Services Completed</span><span className="sep">|</span>
          <span><Star className="stars-ic" fill="currentColor" /> 4.8</span><span className="sep">|</span>
          <span><MapPin /> All Dubai areas</span><span className="sep">|</span>
          <span><ShieldCheck /> Since 2018</span>
        </div>
      </div>
    </>
  );
}