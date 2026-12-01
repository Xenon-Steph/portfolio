import Icon from './Icons';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { experiences, education } from '../data/profile';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle index="05." kicker="Parcours" title="Expériences & formation" />

        <div className="timeline-grid">
          <div>
            <h3 className="timeline-heading"><Icon name="briefcase" /> Expériences</h3>
            <ol className="timeline">
              {experiences.map((e, i) => (
                <Reveal as="li" key={e.title + e.period} delay={i * 80}>
                  <span className="timeline-dot" aria-hidden="true" />
                  <p className="timeline-period mono">{e.period}</p>
                  <h4>{e.title}</h4>
                  <p className="muted">{e.company} — {e.place}</p>
                  <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <div className="tech-list">{e.tags.map((t) => <span key={t} className="tag tag-sm">{t}</span>)}</div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="timeline-heading"><Icon name="cap" /> Formation</h3>
            <ol className="timeline">
              {education.map((e, i) => (
                <Reveal as="li" key={e.degree} delay={i * 80}>
                  <span className="timeline-dot" aria-hidden="true" />
                  <p className="timeline-period mono">{e.period}</p>
                  <h4>{e.degree}</h4>
                  <p className="muted">{e.school} — {e.place}</p>
                  <p>{e.detail}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal className="lang-card">
              <strong>Langues</strong>
              <p>🇫🇷 Français — langue maternelle</p>
              <p>🇬🇧 Anglais — bilingue (anglais technique)</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
