import { useEffect, useRef, useState } from 'react';
import { LayoutGrid, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../data/services.js';

export default function ServicesMenu({ onBook, className = 'btn btn-ghost' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const timer = useRef(null);
  const lastInput = useRef('key');

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const hoverIn = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hoverOut = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 200);
  };
  const pick = (service) => { setOpen(false); onBook(service); };
  const viewAll = () => {
    setOpen(false);
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="book-menu" ref={ref} onPointerEnter={hoverIn} onPointerLeave={hoverOut}>
      <button
        type="button"
        className={className}
        aria-haspopup="true"
        aria-expanded={open}
        onPointerDown={(e) => { lastInput.current = e.pointerType; }}
        onKeyDown={() => { lastInput.current = 'key'; }}
        onClick={() => setOpen((o) => (lastInput.current === 'mouse' ? true : !o))}
      >
        <LayoutGrid /> Services <ChevronDown className="chev" />
      </button>
      {open && (
        <ul className="book-pop">
          {CATEGORIES.map((c) => (
            <li key={c.nav}>
              <button type="button" onClick={() => pick(c.service)}><c.icon /> {c.title}</button>
            </li>
          ))}
          <li>
            <button type="button" onClick={viewAll}><LayoutGrid /> View all services</button>
          </li>
        </ul>
      )}
    </div>
  );
}