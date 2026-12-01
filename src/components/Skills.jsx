import { useState } from 'react';
import Icon from './Icons';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { skillGroups } from '../data/profile';

const levelLabel = ['', 'Notions', 'Bases solides', 'Intermédiaire', 'Avancé', 'Expert'];

export default function Skills() {
  const [active, setActive] = useState('all');
  const groups = active === 'all' ? skillGroups : skillGroups.filter((g) => g.id === active);

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionTitle index="02." kicker="Compétences" title="Ma boîte à outils" subtitle="Les technologies que j’utilise dans mes projets en production." />

        <div className="chips" role="tablist" aria-label="Filtrer les compétences">
          <button role="tab" aria-selected={active === 'all'} className={`chip ${active === 'all' ? 'is-active' : ''}`} onClick={() => setActive('all')}>Toutes</button>
          {skillGroups.map((g) => (
            <button key={g.id} role="tab" aria-selected={active === g.id} className={`chip ${active === g.id ? 'is-active' : ''}`} onClick={() => setActive(g.id)}>
              {g.title}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {groups.map((g, gi) => (
            <Reveal key={g.id} className={`skill-card ${g.id === 'git' ? 'skill-card-git' : ''}`} delay={gi * 70}>
              <div className="skill-card-head">
                <span className="skill-icon"><Icon name={g.icon} /></span>
                <h3>{g.title}</h3>
              </div>
              <ul>
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <div className="skill-row">
                      <span>{s.name}</span>
                      <span className="muted small">{levelLabel[s.level]}</span>
                    </div>
                    <div className="bar" role="meter" aria-valuemin={0} aria-valuemax={5} aria-valuenow={s.level} aria-label={`${s.name} : ${levelLabel[s.level]}`}>
                      <span style={{ '--w': `${s.level * 20}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
