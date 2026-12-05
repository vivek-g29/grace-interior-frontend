import { useEffect } from 'react';
import { Award, Users, Tag, Star, Target, Eye } from 'lucide-react';
import Img from './Img.jsx';
import PageHero from './PageHero.jsx';

const VALUES = [[Award, 'Quality Workmanship', 'Attention to detail in every project.'], [Users, 'Skilled Professionals', 'Experienced and trained team.'], [Tag, 'Transparent Pricing', 'Clear quotes with no hidden costs.'], [Star, 'Customer Satisfaction', 'Your comfort and happiness are our priority.']];

export default function AboutPage() {
  useEffect(() => { document.title = 'About Us | Grace Interior Decoration L.L.C.'; }, []);
  return (
    <main>
      <PageHero light eyebrow="About Us" title={<>Designing Beautiful Spaces,<br />Keeping Them Running</>} text="Grace Interior Decoration L.L.C. is a trusted interior design, decoration and property maintenance company in Dubai, UAE. We combine creativity with reliable services to make your spaces more beautiful, comfortable and functional." img={['design/about-hero.jpg', 'design/hero-interior.jpg', 'hero-dubai.jpg']} />
      <section className="g-values"><div className="g-wrap">{VALUES.map(([I, t, d]) => <div key={t}><I /><b>{t}</b><p>{d}</p></div>)}</div></section>
      <section className="g-wrap g-sec g-story">
        <div><h2>Our Story</h2><p>What began with a passion for beautiful spaces and reliable property care has grown into a full-service interior design and maintenance company in Dubai. Through hard work, professionalism and a customer-first approach, we continue to deliver spaces people love and services they can count on.</p><a className="g-btn g-btn-dark" href="/projects">Our Projects →</a></div>
        <div className="g-story-i"><Img srcs={['design/story.jpg', 'design/hero-interior.jpg', 'hero-dubai.jpg']} alt="" /></div>
      </section>
      <section className="g-wrap g-mv">
        <div><Target /><h3>Our Mission</h3><p>To enhance spaces and simplify property care across Dubai by delivering exceptional design, reliable maintenance, transparent pricing and professional service.</p></div>
        <div><Eye /><h3>Our Vision</h3><p>To be a trusted leader in Dubai's interior design and property maintenance industry, recognized for innovative designs, reliable services and outstanding customer satisfaction.</p></div>
      </section>
    </main>
  );
}
