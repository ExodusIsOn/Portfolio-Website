import { useEffect } from 'react';
import { CONFIG } from '../config.js';

export const GEAR =
  'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z';

export const ARROW = 'M6 5v6a3 3 0 0 0 3 3h9 M14 10l4 4-4 4';
export const CLOSE = 'M6 6l12 12 M18 6L6 18';

export function Icon({ d, sw = 1.6 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/* Segmented control used in the Settings panel */
export function Seg({ label, value, options, onChange }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map(([val, text]) => (
        <button key={val} type="button" aria-pressed={value === val} onClick={() => onChange(val)}>
          {text}
        </button>
      ))}
    </div>
  );
}

/* One-line page header shared by every inner page */
export function Title({ text, className = '' }) {
  return (
    <h1 className={`page-title rise ${className}`.trim()} style={{ '--i': 1 }}>{text}</h1>
  );
}

export function Foot() {
  return (
    <footer className="foot">
      <span>© 2026 {CONFIG.brand.join('')}</span>
      <a className="close" href="#/" aria-label="Close and return home">
        <Icon d={CLOSE} sw={1.8} />
      </a>
    </footer>
  );
}

/* Scrollable page shell that sits above the canvas */
export function Page({ children }) {
  // Esc also leaves the page
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') location.hash = '#/'; };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="page">
      <div className="wrap">{children}</div>
      <Foot />
    </main>
  );
}
