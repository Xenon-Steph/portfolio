import { useEffect, useState } from 'react';
import Icon from './Icons';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { projects, projectFilters } from '../data/profile';

function hostOf(url) {
  try { return new URL(url).host; } catch { return url; }
}

function Preview({ p }) {
  return (
    <div className="browser" style={{ '--pa': p.accent }}>
      <div className="browser-bar">
        <span className="dot r" /><span className="dot y" /><span className="dot g" />
        <span className="browser-url mono">{p.live ? hostOf(p.live) : 'projet-de-stage.local'}</span>
      </div>
      {p.image ? (
        <img src={p.image} alt={`Capture d’écran de ${p.name}`} loading="lazy" />
      ) : (
        <div className="browser-mock" aria-hidden="true">
          <div className="mock-side"><i /><i /><i /><i /></div>
          <div className="mock-main">
            <div className="mock-title">{p.name}</div>
            <div className="mock-cards"><b /><b /><b /></div>
            <div className="mock-rows"><i /><i /><i /></div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectModal({ p, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Fermer" autoFocus><Icon name="close" /></button>
        <Preview p={p} />
        <div className="modal-body">
          <p className="kicker">{p.tagline} · {p.year}</p>
          <h3 id="modal-title">{p.name}</h3>
          <p>{p.description}</p>
          <h4>Fonctionnalités</h4>
          <ul className="check-list">
            {p.features.map((f) => <li key={f}><Icon name="check" size={16} /> {f}</li>)}
          </ul>
          <h4>Technologies</h4>
          <div className="tech-list">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          <div className="project-links">
            {p.live && <a className="btn btn-primary" href={p.live} target="_blank" rel="noreferrer"><Icon name="external" size={18} /> Voir l’app en ligne</a>}
            {p.repo && <a className="btn btn-outline" href={p.repo} target="_blank" rel="noreferrer"><Icon name="github" size={18} /> Code source</a>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const featured = list.filter((p) => p.featured);
  const others = list.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle index="03." kicker="Projets" title="Des applications en production" subtitle="Testez-les directement en ligne ou parcourez le code sur GitHub." />

        <div className="chips" role="tablist" aria-label="Filtrer les projets">
          {projectFilters.map((f) => (
            <button key={f.id} role="tab" aria-selected={filter === f.id} className={`chip ${filter === f.id ? 'is-active' : ''}`} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="featured-list">
          {featured.map((p, i) => (
            <Reveal key={p.id} className={`featured ${i % 2 ? 'is-reversed' : ''}`} style={{ '--pa': p.accent }}>
              <button className="featured-media" onClick={() => setSelected(p)} aria-label={`Détails de ${p.name}`}>
                <Preview p={p} />
              </button>
              <div className="featured-info">
                <p className="kicker">Projet phare · {p.year}</p>
                <h3>{p.name}</h3>
                <p className="featured-tagline">{p.tagline}</p>
                <div className="featured-desc"><p>{p.description}</p></div>
                <ul className="check-list compact">
                  {p.features.slice(0, 4).map((f) => <li key={f}><Icon name="check" size={16} /> {f}</li>)}
                </ul>
                <div className="tech-list">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                <div className="project-links">
                  <a className="btn btn-primary" href={p.live} target="_blank" rel="noreferrer"><Icon name="external" size={18} /> Démo en ligne</a>
                  <a className="btn btn-outline" href={p.repo} target="_blank" rel="noreferrer"><Icon name="github" size={18} /> Code</a>
                  <button className="btn btn-ghost" onClick={() => setSelected(p)}>Détails</button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {others.length > 0 && (
          <div className="project-grid">
            {others.map((p, i) => (
              <Reveal key={p.id} className="project-card" delay={i * 80} style={{ '--pa': p.accent }}>
                <div className="project-card-top">
                  <span className="skill-icon"><Icon name="code" /></span>
                  <span className="muted small">{p.year}</span>
                </div>
                <h3>{p.name}</h3>
                <p className="muted small">{p.tagline}</p>
                <p>{p.description}</p>
                <div className="tech-list">{p.tech.map((t) => <span key={t} className="tag tag-sm">{t}</span>)}</div>
                <button className="link-btn" onClick={() => setSelected(p)}>En savoir plus <Icon name="arrowRight" size={16} /></button>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal className="github-cta">
          <div>
            <strong>Tout mon code est versionné sur GitHub</strong>
            <p className="muted">Dépôts publics, historique de commits, branches et workflows CI.</p>
          </div>
          <a className="btn btn-outline" href="https://github.com/Xenon-Steph" target="_blank" rel="noreferrer"><Icon name="github" size={18} /> github.com/Xenon-Steph</a>
        </Reveal>
      </div>

      {selected && <ProjectModal p={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
