import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { about, profile, softSkills, interests } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle index="01." kicker="À propos" title="Du schéma SQL à la mise en production" />
        <div className="about-grid">
          <Reveal className="about-text">
            {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            <div className="about-tags">
              {interests.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </Reveal>

          <div className="about-side">
            <Reveal className="profile-card" delay={100}>
              <div className="avatar" aria-hidden="true">{profile.initials}</div>
              <div>
                <strong>{profile.fullName}</strong>
                <p className="muted">{profile.role}</p>
                <p className="muted small">{profile.stack}</p>
              </div>
            </Reveal>
            <div className="highlight-grid">
              {about.highlights.map((h, i) => (
                <Reveal key={h.title} className="highlight" delay={150 + i * 70}>
                  <strong>{h.title}</strong>
                  <p>{h.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="soft-skills">
          {softSkills.map((s, i) => (
            <Reveal key={s.title} className="soft-card" delay={i * 80}>
              <strong>{s.title}</strong>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
