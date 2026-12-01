import { useEffect, useState } from 'react';
import { CONFIG, PALETTES } from './config.js';
import { store, useRoute, useAmbient } from './hooks.js';
import SceneCanvas from './components/SceneCanvas.jsx';
import Nav from './components/Nav.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import Contact from './components/Contact.jsx';

const TITLE_PREFIX = { home: '', about: 'About — ', work: 'Work — ', contact: 'Contact — ' };

export default function App() {
  const route = useRoute();
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [theme, setTheme] = useState(() => {
    const saved = store.get('colour', 'blue');
    return Object.prototype.hasOwnProperty.call(PALETTES, saved) ? saved : 'blue';
  });
  const [motion, setMotion] = useState(() => store.get('motion', reduced ? 'off' : 'on') === 'on');
  const [detail, setDetail] = useState(() => store.get('detail', 'high'));
  const [sound, toggleSound] = useAmbient();

  // Colour theme -> CSS variables used by the UI
  useEffect(() => {
    const p = PALETTES[theme];
    const root = document.documentElement;
    root.style.setProperty('--bg', p.bg);
    root.style.setProperty('--accent', p.accent);
    root.style.setProperty('--veil', p.veil);
    root.dataset.theme = theme;
    store.set('colour', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle('no-motion', !motion);
    store.set('motion', motion ? 'on' : 'off');
  }, [motion]);

  useEffect(() => { store.set('detail', detail); }, [detail]);

  // Route -> <html data-route> (drives the veil in CSS) and the tab title
  useEffect(() => {
    document.documentElement.dataset.route = route;
    document.title = `${TITLE_PREFIX[route]}${CONFIG.brand.join('')} — creative developer`;
  }, [route]);

  return (
    <>
      <SceneCanvas route={route} theme={theme} motion={motion} detail={detail} />
      <div className="veil veil-bottom" />
      <div className="veil veil-full" />

      {route === 'about' ? <About key="about" />
        : route === 'work' ? <Work key="work" theme={theme} />
        : route === 'contact' ? <Contact key="contact" />
        : <Home key="home" />}

      <Nav
        route={route}
        theme={theme} setTheme={setTheme}
        motion={motion} setMotion={setMotion}
        detail={detail} setDetail={setDetail}
        sound={sound} toggleSound={toggleSound}
      />
    </>
  );
}
