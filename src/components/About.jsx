import { CONFIG } from '../config.js';
import { Page } from './ui.jsx';

export default function About() {
  const a = CONFIG.about;
  return (
    <Page>
      <div className="about-intro">
        <h1 className="page-title about-title rise" style={{ '--i': 1 }}>
          {a.title.split('\n').map((line) => <span key={line}>{line}</span>)}
        </h1>
        <div className="about-image">
          <img src={a.face} alt="Jonathan Farrel Wijaya" />
        </div>
      </div>
      <div className="enter">
        <section className="sec">
          <h2>Who I am</h2>
          <div>
            {a.bio.map((p) => <p key={p} className="prose">{p}</p>)}
          </div>
        </section>

        <section className="sec">
          <h2>What I do</h2>
          <ul className="caps">
            {a.capabilities.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </section>

        <section className="sec">
          <h2>Where I’ve worked</h2>
          <div>
            {a.experience.map((x) => (
              <div key={x.yr} className="xp">
                <span className="yr">{x.yr}</span>
                <b>{x.role}</b>
                <span>{x.at}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="sec">
          <h2>Tools &amp; media</h2>
          <ul className="caps">
            {a.toolsMedia.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        </section>

        <section className="sec">
          <h2>Camera</h2>
          <p className="prose">{a.camera}</p>
        </section>
      </div>
    </Page>
  );
}
