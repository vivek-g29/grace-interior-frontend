import Img from './Img.jsx';
export default function PageHero({ eyebrow, title, text, img, light, children }) {
  return (
    <section className={`g-phero${light ? ' light' : ''}`}>
      <div className="g-phero-img"><Img srcs={img} alt="" /></div>
      <div className="g-wrap g-phero-txt">
        <span className="g-eye">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
        {children}
      </div>
    </section>
  );
}
export function CtaBand({ title = 'Need a Service?', text = 'Book your service in minutes and let our experts handle the rest.' }) {
  return (
    <section className="g-wrap"><div className="g-band"><div><h3>{title}</h3><p>{text}</p></div><a className="g-btn g-btn-white" href="/book">Book a Service →</a></div></section>
  );
}
