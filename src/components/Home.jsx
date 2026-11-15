import { CONFIG } from '../config.js';

export default function Home() {
  const { eyebrow, hero } = CONFIG;
  return (
    <div className="home">
      <p className="eyebrow rise" style={{ '--i': 1 }}>{eyebrow}</p>
      <h1 className="hero">
        {hero.lead && <em className="lead rise" style={{ '--i': 2 }}>{hero.lead}</em>}
        <span className="lines">
          {hero.lines.map((l, i) => (
            <span key={l} className="line rise" style={{ '--i': 3 + i }}>{l}</span>
          ))}
        </span>
      </h1>
    </div>
  );
}
