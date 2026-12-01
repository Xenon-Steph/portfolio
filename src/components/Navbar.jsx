import { useEffect, useState } from 'react';
import Icon from './Icons';
import { navLinks, profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

const ids = navLinks.map((l) => l.id);

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="container nav-inner" aria-label="Navigation principale">
        <a href="#top" className="logo" aria-label="Retour en haut">
          <span className="logo-mark">{profile.initials}</span>
          <span className="logo-text">{profile.firstName}<span className="accent">.dev</span></span>
        </a>

        <ul className={`nav-links ${open ? 'is-open' : ''}`} id="nav-menu">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={active === l.id ? 'is-active' : ''} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
          <li className="nav-cv-mobile">
            <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-primary">
              <Icon name="download" size={18} /> Mon CV
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <button className="icon-btn" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre'}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-small btn-outline nav-cv">
            <Icon name="download" size={16} /> CV
          </a>
          <button className="icon-btn burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="nav-menu" aria-label="Ouvrir le menu">
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>
    </header>
  );
}
