import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { gitWorkflow } from '../data/profile';

export default function GitWorkflow() {
  return (
    <section id="workflow" className="section section-alt">
      <div className="container">
        <SectionTitle index="04." kicker="Git & GitHub" title="Mon workflow de versioning" subtitle={gitWorkflow.intro} />

        <Reveal className="branch-graph" aria-label="Schéma des branches main, develop et feature">
          <svg viewBox="0 0 800 170" role="img" aria-hidden="true">
            <line x1="30" y1="35" x2="770" y2="35" stroke="#2ec4a6" strokeWidth="4" strokeLinecap="round" />
            <line x1="30" y1="85" x2="770" y2="85" stroke="#7c8cff" strokeWidth="4" strokeLinecap="round" />
            <path d="M150 85 C 190 85, 190 135, 230 135 L 470 135 C 510 135, 510 85, 550 85" fill="none" stroke="#ff8a3d" strokeWidth="4" strokeLinecap="round" className="branch-path" />
            <path d="M600 85 C 640 85, 640 35, 680 35" fill="none" stroke="#7c8cff" strokeWidth="4" strokeLinecap="round" className="branch-path" />
            {[60, 680, 740].map((x) => <circle key={`m${x}`} cx={x} cy="35" r="9" fill="var(--bg)" stroke="#2ec4a6" strokeWidth="4" />)}
            {[100, 150, 550, 600].map((x) => <circle key={`d${x}`} cx={x} cy="85" r="9" fill="var(--bg)" stroke="#7c8cff" strokeWidth="4" />)}
            {[260, 330, 400, 460].map((x) => <circle key={`f${x}`} cx={x} cy="135" r="9" fill="var(--bg)" stroke="#ff8a3d" strokeWidth="4" />)}
            <text x="505" y="160" className="svg-label">pull request</text>
            <text x="618" y="25" className="svg-label">release</text>
          </svg>
          <ul className="branch-legend">
            {gitWorkflow.branches.map((b) => (
              <li key={b.name}><span style={{ background: b.color }} /> <code>{b.name}</code> {b.role}</li>
            ))}
          </ul>
        </Reveal>

        <ol className="workflow-steps">
          {gitWorkflow.steps.map((s, i) => (
            <Reveal as="li" key={s.title} className="workflow-step" delay={i * 70}>
              <span className="step-num mono">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
                <code className="terminal">$ {s.cmd}</code>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
