import { useState, useEffect, useRef } from 'react';

/* localStorage that never throws (private mode, blocked storage, etc.) */
export const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem('folio:' + k);
      return v === null ? d : v;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('folio:' + k, v);
    } catch (e) {}
  },
};

/* Tiny hash router: #/, #/about, #/work, #/contact */
function parseRoute() {
  const r = (location.hash || '').replace(/^#\/?/, '').split(/[?#]/)[0];
  return r === 'about' || r === 'work' || r === 'contact' ? r : 'home';
}

export function useRoute() {
  const [route, setRoute] = useState(parseRoute);
  useEffect(() => {
    const onChange = () => setRoute(parseRoute());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

/* Soft ambient pad from the Web Audio API, no audio files needed.
   Starts automatically. Browsers block sound until the first click, tap or key press,
   so it begins on that first interaction. A manual mute is remembered. */
export function useAmbient() {
  const ref = useRef(null);
  const wanted = useRef(store.get('sound', 'on') === 'on');
  const [on, setOn] = useState(wanted.current);

  function build() {
    if (ref.current) return ref.current;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ac = new AC();
    const master = ac.createGain();
    master.gain.value = 0;
    master.connect(ac.destination);
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 700;
    filter.connect(master);
    [110, 164.81, 220, 277.18, 329.63].forEach((f, i) => {
      const o = ac.createOscillator();
      o.type = i % 2 ? 'sine' : 'triangle';
      o.frequency.value = f;
      o.detune.value = (i - 2) * 4;
      const g = ac.createGain();
      g.gain.value = 0.05;
      o.connect(g);
      g.connect(filter);
      o.start();
    });
    const lfo = ac.createOscillator();
    lfo.frequency.value = 0.07;
    const lg = ac.createGain();
    lg.gain.value = 250;
    lfo.connect(lg);
    lg.connect(filter.frequency);
    lfo.start();
    ref.current = { ac, master };
    return ref.current;
  }

  function fade(to, secs) {
    const r = build();
    if (!r) return;
    const { ac, master } = r;
    master.gain.cancelScheduledValues(ac.currentTime);
    master.gain.setValueAtTime(master.gain.value, ac.currentTime);
    master.gain.linearRampToValueAtTime(to, ac.currentTime + secs);
  }

  function play() {
    const r = build();
    if (!r) return;
    r.ac.resume().catch(() => {});
    fade(0.5, 2);
  }

  // Autoplay on load, falling back to the first user interaction
  useEffect(() => {
    if (!wanted.current) return;
    play();
    const events = ['pointerdown', 'keydown', 'touchstart'];
    const unlock = () => {
      if (wanted.current) play();
      events.forEach((e) => window.removeEventListener(e, unlock, true));
    };
    events.forEach((e) => window.addEventListener(e, unlock, true));
    return () => events.forEach((e) => window.removeEventListener(e, unlock, true));
  }, []);

  function toggle() {
    const next = !on;
    wanted.current = next;
    store.set('sound', next ? 'on' : 'off');
    if (next) play();
    else fade(0, 0.8);
    setOn(next);
  }

  return [on, toggle];
}
