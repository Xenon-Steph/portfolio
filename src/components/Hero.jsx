import Icon from './Icons';
import { profile } from '../data/profile';
import { useTypewriter } from '../hooks/useTypewriter';

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="grid-overlay" />
      </div>

      <div className="container hero-inner">
        <div className="hero-text">
          <p className="badge-available"><span className="pulse" /> {profile.availability}</p>
          <h1>
            Bonjour, je suis <span className="gradient-text">{profile.fullName}</span>
          </h1>
          <p className="hero-role mono" aria-live="polite">
            <span className="accent">&gt;</span> {typed}<span className="caret" aria-hidden="true">_</span>
          </p>
          <p className="hero-pitch">{profile.pitch}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">Voir mes projets <Icon name="arrowRight" size={18} /></a>
            <a href="#contact" className="btn btn-outline">Me contacter</a>
          </div>

          <ul className="hero-meta">
            <li><Icon name="pin" size={16} /> {profile.location}</li>
            <li><a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={16} /> {profile.githubUser}</a></li>
            <li><a href={`mailto:${profile.email}`}><Icon name="mail" size={16} /> {profile.email}</a></li>
          </ul>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="code-card">
            <div className="code-card-bar">
              <span className="dot r" /><span className="dot y" /><span className="dot g" />
              <span className="code-card-title mono">developer.php</span>
            </div>
            <pre className="code mono">
<span className="k">class</span> <span className="t">Developer</span> <span className="p">{'{'}</span>{'\n'}
{'  '}<span className="k">public</span> <span className="v">$name</span> = <span className="s">'Stéphane'</span>;{'\n'}
{'  '}<span className="k">public</span> <span className="v">$location</span> = <span className="s">'Nice'</span>;{'\n'}
{'  '}<span className="k">public</span> <span className="v">$stack</span> = [{'\n'}
{'    '}<span className="s">'Laravel'</span>, <span className="s">'React'</span>,{'\n'}
{'    '}<span className="s">'PostgreSQL'</span>, <span className="s">'Docker'</span>,{'\n'}
{'  '}];{'\n'}
{'\n'}
{'  '}<span className="k">public function</span> <span className="f">workflow</span>() {'{'}{'\n'}
{'    '}<span className="k">return</span> <span className="s">'branch → PR → CI ✓ → prod'</span>;{'\n'}
{'  '}{'}'}{'\n'}
{'\n'}
{'  '}<span className="k">public function</span> <span className="f">lookingFor</span>() {'{'}{'\n'}
{'    '}<span className="k">return</span> <span className="s">'Stage BUT 3 🚀'</span>;{'\n'}
{'  '}{'}'}{'\n'}
<span className="p">{'}'}</span>
            </pre>
          </div>
          <div className="floating-chip chip-1 mono">git push ✓</div>
          <div className="floating-chip chip-2 mono">CI passed ✓</div>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Défiler vers la suite"><span /></a>
    </section>
  );
}
