import { useEffect, useRef, useState } from 'react';
import { Icon, Seg, GEAR } from './ui.jsx';

const ITEMS = [['home', 'Main'], ['about', 'About'], ['work', 'Work'], ['contact', 'Contact']];

function hrefFor(key, route) {
  return key === 'home' || route === key ? '#/' : `#/${key}`;
}

export default function Nav({ route, theme, setTheme, motion, setMotion, detail, setDetail, sound, toggleSound }) {
  const [open, setOpen] = useState(false); // settings panel
  const [menu, setMenu] = useState(false); // mobile menu
  const wrap = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => { setMenu(false); }, [route]);

  return (
    <>
      <header className="nav">
        <nav className="links" aria-label="Main">
          {ITEMS.map(([key, label]) => (
            <a key={key} href={hrefFor(key, route)} aria-current={route === key ? 'page' : undefined}>{label}</a>
          ))}
        </nav>

        <div className="settings-wrap" ref={wrap}>
          <button className="navbtn" type="button" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(!open)}>
            <Icon d={GEAR} />
            <span className="lbl">Settings</span>
          </button>
          {(
            <div className={'panel' + (open ? ' open' : '')} role="dialog" aria-label="Settings" aria-hidden={!open}>
              <div className="row">
                <span>Colour</span>
                <Seg label="Colour" value={theme} onChange={setTheme} options={[['rose', 'Rose'], ['blue', 'Blue'], ['green', 'Green'], ['bw', 'B&W']]} />
              </div>
              <div className="row">
                <span>Motion</span>
                <Seg label="Motion" value={motion ? 'on' : 'off'} onChange={(v) => setMotion(v === 'on')} options={[['on', 'On'], ['off', 'Off']]} />
              </div>
              <div className="row">
                <span>Particle detail</span>
                <Seg label="Particle detail" value={detail} onChange={setDetail} options={[['low', 'Low'], ['high', 'High']]} />
              </div>
            </div>
          )}
        </div>

        <button
          className={'navbtn sound' + (sound ? ' on' : '')}
          type="button"
          aria-pressed={sound}
          aria-label={sound ? 'Turn ambient sound off' : 'Turn ambient sound on'}
          onClick={toggleSound}
        >
          <span className="bars" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ '--d': i }} />)}
          </span>
        </button>

        <button className="navbtn menu-btn" type="button" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? 'Close' : 'Menu'}
        </button>
      </header>

      {menu && (
        <div className="menu">
          <nav aria-label="Mobile">
            {ITEMS.map(([key, label]) => (
              <a key={key} href={hrefFor(key, route)} aria-current={route === key ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
