import { Zap, Droplets, Wrench, Building2, ClipboardList, ArrowRight } from 'lucide-react';
import LogoIcon from './LogoIcon.jsx';

const CHIPS = [
  { icon: LogoIcon, label: 'AC Maintenance' },
  { icon: Zap, label: 'Electrical' },
  { icon: Droplets, label: 'Plumbing' },
  { icon: Wrench, label: 'General' },
  { icon: Building2, label: 'Villa Renovation' },
];

export default function AmcBanner() {
  return (
    <section className="block" id="amc">
      <div className="wrap">
        <div className="amc">
          <h2><ClipboardList /> Annual Maintenance Contracts</h2>
          <p>
            Year-round comfort for villas and commercial properties. AC, electrical, plumbing, general
            maintenance &amp; full villa renovation — all covered.
          </p>
          <div className="chips">
            {CHIPS.map((c) => <span key={c.label} className="chip"><c.icon /> {c.label}</span>)}
          </div>
          <a className="btn btn-white" href="/amc">View AMC Services <ArrowRight /></a>
        </div>
      </div>
    </section>
  );
}