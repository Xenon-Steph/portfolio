import { useEffect, useState } from 'react';
import Icon from './Icons';
import { navLinks, profile } from '../data/profile';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <a href="#top" className="logo"><span className="logo-mark">{profile.initials}</span><span className="logo-text">{profile.firstName}<span className="accent">.dev</span></span></a>
          <p className="muted small">{profile.role} · {profile.stack}</p>
        </div>
        <nav aria-label="Liens du pied de page">
          <ul className="footer-links">{navLinks.map((l) => <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>)}</ul>
        </nav>
        <div className="footer-social">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn"><Icon name="github" /></a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn"><Icon name="linkedin" /></a>}
          <a href={`mailto:${profile.email}`} aria-label="Email" className="icon-btn"><Icon name="mail" /></a>
        </div>
      </div>
      <p className="container footer-copy muted small">© {new Date().getFullYear()} {profile.fullName} — Conçu et développé avec React & Vite, déployé sur Vercel.</p>

      <a href="#top" className={`back-to-top ${showTop ? 'is-visible' : ''}`} aria-label="Retour en haut"><Icon name="arrowUp" /></a>
    </footer>
  );
}
