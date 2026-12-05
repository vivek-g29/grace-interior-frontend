import { useState } from 'react';
import { MEDIA_BASE } from '../config.js';

export default function BeforeAfter({ onBook }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <section className="block">
      <div className="wrap">
        <div className="sec-head">
          <h2>Real Results, Every Time</h2>
          <p>See the difference a professional Grace Interior clean makes</p>
        </div>
        <div className="ba">
          <div className="ba-img" role="img" aria-label="Before and after AC cleaning: dirty coil vs clean coil">
            <div className="b">BEFORE · Dirty coil</div>
            <div className="a">AFTER · Clean coil</div>
            {imgOk && (
              <img src={`${MEDIA_BASE}before-after-ac.jpg`} alt="" onError={() => setImgOk(false)} />
            )}
          </div>
          <div className="ba-body">
            <div>
              <h3>AC Deep Cleaning Service</h3>
              <p>Removes dust, mold, and bacteria — improves airflow and reduces energy bills</p>
            </div>
            <button className="btn btn-blue" onClick={() => onBook('cleaning')}>Book a Clean →</button>
          </div>
        </div>
      </div>
    </section>
  );
}
