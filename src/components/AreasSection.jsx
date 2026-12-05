import { AREAS } from '../data/areas.js';

export default function AreasSection() {
  return (
    <section className="block" id="areas">
      <div className="wrap">
        <div className="sec-head">
          <h2>Areas We Serve Across Dubai</h2>
          <p>Click any area to see dedicated service information.</p>
        </div>
        <div className="areas-grid">
          {AREAS.map((a) => (
            <a className="area-link" key={a.slug} href={`/areas/${a.slug}`}>{a.name}</a>
          ))}
        </div>
      </div>
    </section>
  );
}