import { useEffect, useRef, useState } from 'react';
import { CalendarDays, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../data/services.js';

export default function BookMenu({ onBook, className = 'btn btn-white', label = 'Book Now' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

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

  const pick = (service) => { setOpen(false); onBook(service); };

  return (
    <div className="book-menu" ref={ref}>
      <button type="button" className={className} aria-haspopup="menu" aria-expanded={open}
              onClick={() => setOpen((o) => !o)}>
        <CalendarDays /> {label} <ChevronDown className="chev" />
      </button>
      {open && (
        <ul className="book-pop" role="menu">
          {CATEGORIES.map((c) => (
            <li key={c.nav} role="none">
              <button type="button" role="menuitem" onClick={() => pick(c.service)}>
                <c.icon /> {c.title}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}