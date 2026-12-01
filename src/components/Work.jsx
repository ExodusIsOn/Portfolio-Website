import { useEffect, useRef, useState } from 'react';
import { CONFIG, PALETTES } from '../config.js';
import { Page, Title } from './ui.jsx';

export default function Work({ theme }) {
  const w = CONFIG.work;
  const [hot, setHot] = useState(-1);
  const [category, setCategory] = useState('Photography');
  const [zoomed, setZoomed] = useState(null);
  const preview = useRef(null);
  const categories = ['Photography', 'Illustrations', 'Design', 'Other works'];

  useEffect(() => {
    if (!zoomed) return undefined;
    function closeOnEscape(e) {
      if (e.key === 'Escape') setZoomed(null);
    }
    window.addEventListener('keydown', closeOnEscape);
    document.documentElement.classList.add('zoom-open');
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.documentElement.classList.remove('zoom-open');
    };
  }, [zoomed]);

  // Keep the preview tied to the row under the pointer, not the last row entered.
  function move(e) {
    if (!preview.current) return;
    const item = e.target.closest?.('[data-project-index]');
    const index = item ? Number(item.dataset.projectIndex) : -1;
    setHot((current) => current === index ? current : index);
    const x = Math.min(e.clientX + 32, window.innerWidth - 300);
    preview.current.style.transform = `translate3d(${x}px, ${e.clientY - 150}px, 0)`;
  }

  const projects = category === 'Design'
    ? w.projects
    : category === 'Other works' ? w.otherWorks : w[category.toLowerCase()];
  const project = hot >= 0 ? projects[hot] : null;
  const hue = PALETTES[theme].hue + (hot >= 0 ? hot * 16 : 0);
  const zoomImages = zoomed?.project.images?.length
    ? zoomed.project.images
    : zoomed?.project.image ? [zoomed.project.image] : [];

  function showImage(offset) {
    if (zoomImages.length < 2) return;
    setZoomed((current) => current && ({
      ...current,
      imageIndex: (current.imageIndex + offset + zoomImages.length) % zoomImages.length,
    }));
  }

  return (
    <Page>
      <div className="work-heading">
        <Title text={w.title} className="work-title" />
        <p className="work-subtitle">“I want to make beautiful things, even if nobody cares.” ~Saul Bass</p>
      </div>

      <nav className="work-nav enter" aria-label="Work categories">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => {
              setCategory(name);
              setHot(-1);
            }}
          >
            {name}
          </button>
        ))}
      </nav>

      <div
        className="list enter"
        onMouseMove={move}
        onMouseLeave={() => setHot(-1)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setHot(-1);
        }}
      >
        {projects.length === 0
          ? <p className="work-empty">More work coming soon.</p>
          : projects.map((p, i) => (
          <button
            key={p.title}
            className="proj"
            data-project-index={i}
            type="button"
            onFocus={() => setHot(i)}
            onClick={() => {
              if (p.href && p.href !== '#') {
                window.open(p.href, '_blank', 'noopener,noreferrer');
                return;
              }
              setZoomed({
                project: p,
                hue: PALETTES[theme].hue + i * 16,
                imageIndex: 0,
              });
            }}
          >
            <span className="pt">{p.title}</span>
            <span className="tags">{p.tags}</span>
            <span className="yr">{p.year}</span>
          </button>
        ))}
      </div>

      <div
        ref={preview}
        className={'preview' + (project ? ' on' : '')}
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 30% 18%, hsl(${hue},95%,82%), transparent 55%), linear-gradient(160deg, hsl(${hue},75%,58%), hsl(${hue + 34},70%,26%))`,
        }}
      >
        {(project?.images?.[0] || project?.image) && (
          <img className="preview-image" src={project.images?.[0] || project.image} alt="" />
        )}
        <span>{project ? project.title : ''}</span>
      </div>

      {zoomed && (
        <div className="zoom-backdrop" onClick={() => setZoomed(null)}>
          <div
            className="zoom-content"
            role="dialog"
            aria-modal="true"
            aria-label={`${zoomed.project.title} project`}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: `radial-gradient(circle at 30% 18%, hsl(${zoomed.hue},95%,82%), transparent 55%), linear-gradient(160deg, hsl(${zoomed.hue},75%,58%), hsl(${zoomed.hue + 34},70%,26%))`,
            }}
          >
            {zoomImages.length > 0
              ? zoomImages.length > 1
                ? (
                  <button
                    className="zoom-image-button"
                    type="button"
                    aria-label={`Next image (${zoomed.imageIndex + 1} of ${zoomImages.length})`}
                    onClick={() => showImage(1)}
                  >
                    <img
                      src={zoomImages[zoomed.imageIndex]}
                      alt={`${zoomed.project.title}, image ${zoomed.imageIndex + 1} of ${zoomImages.length}`}
                    />
                  </button>
                )
                : <img src={zoomImages[0]} alt={zoomed.project.title} />
              : <span>{zoomed.project.title}</span>}
          </div>
          {zoomImages.length > 1 && (
            <>
              <button
                className="zoom-arrow zoom-prev"
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  showImage(-1);
                }}
              >
                ‹
              </button>
              <button
                className="zoom-arrow zoom-next"
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  showImage(1);
                }}
              >
                ›
              </button>
              <span className="zoom-count" aria-live="polite">
                {zoomed.imageIndex + 1} / {zoomImages.length}
              </span>
            </>
          )}
          <button
            className="zoom-close"
            type="button"
            aria-label="Close enlarged project"
            onClick={() => setZoomed(null)}
          >
            ×
          </button>
        </div>
      )}
    </Page>
  );
}
