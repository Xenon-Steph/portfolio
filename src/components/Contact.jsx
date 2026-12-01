import { useState } from 'react';
import Icon from './Icons';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { profile } from '../data/profile';

// Clé Web3Forms lue depuis les variables d'environnement (.env / Vercel)
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const ENDPOINT = 'https://api.web3forms.com/submit';

const initial = { name: '', email: '', company: '', subject: 'Proposition de stage', message: '' };
const subjects = ['Proposition de stage', 'Offre d’emploi / alternance', 'Projet freelance', 'Autre'];

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Indiquez votre nom (2 caractères minimum).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Adresse email invalide.';
  if (v.message.trim().length < 20) e.message = 'Votre message doit contenir au moins 20 caractères.';
  if (v.message.length > 3000) e.message = 'Message trop long (3000 caractères maximum).';
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validate(next));
  };
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignoré */ }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errs).length) return;

    // Anti-spam : champ caché rempli uniquement par les robots
    const botcheck = e.target.elements.botcheck?.checked;
    if (botcheck) return;

    if (!ACCESS_KEY) {
      setStatus('error');
      setFeedback('Le formulaire n’est pas encore configuré (clé Web3Forms manquante). Écrivez-moi directement par email.');
      return;
    }

    setStatus('sending');
    setFeedback('');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `[Portfolio] ${values.subject} — ${values.name}`,
          from_name: 'Portfolio Stéphane Fogne',
          replyto: values.email,
          name: values.name,
          email: values.email,
          entreprise: values.company || '—',
          objet: values.subject,
          message: values.message,
          botcheck: false,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        setFeedback('Merci ! Votre message a bien été envoyé. Je vous réponds sous 24 à 48 h.');
        setValues(initial);
        setTouched({});
      } else {
        throw new Error(data.message || 'Erreur inconnue');
      }
    } catch (err) {
      setStatus('error');
      setFeedback(`L’envoi a échoué (${err.message}). Réessayez ou écrivez-moi à ${profile.email}.`);
    }
  };

  const fieldClass = (name) => `field ${touched[name] && errors[name] ? 'has-error' : ''}`;

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <SectionTitle index="06." kicker="Contact" title="Travaillons ensemble" subtitle="Une offre de stage, une question sur un projet ? Je réponds rapidement." />

        <div className="contact-grid">
          <Reveal className="contact-info">
            <a className="contact-item" href={`mailto:${profile.email}`}>
              <span className="skill-icon"><Icon name="mail" /></span>
              <span><small className="muted">Email</small><strong>{profile.email}</strong></span>
            </a>
            <button type="button" className="copy-btn" onClick={copyEmail}>
              <Icon name={copied ? 'check' : 'copy'} size={16} /> {copied ? 'Email copié !' : 'Copier l’email'}
            </button>
            <a className="contact-item" href={`tel:${profile.phoneHref}`}>
              <span className="skill-icon"><Icon name="phone" /></span>
              <span><small className="muted">Téléphone</small><strong>{profile.phone}</strong></span>
            </a>
            <div className="contact-item">
              <span className="skill-icon"><Icon name="pin" /></span>
              <span><small className="muted">Localisation</small><strong>{profile.location}</strong></span>
            </div>
            <a className="contact-item" href={profile.github} target="_blank" rel="noreferrer">
              <span className="skill-icon"><Icon name="github" /></span>
              <span><small className="muted">GitHub</small><strong>{profile.githubUser}</strong></span>
            </a>
            {profile.linkedin && (
              <a className="contact-item" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="skill-icon"><Icon name="linkedin" /></span>
                <span><small className="muted">LinkedIn</small><strong>Voir mon profil</strong></span>
              </a>
            )}
            <a className="btn btn-outline full" href={profile.cv} target="_blank" rel="noreferrer">
              <Icon name="download" size={18} /> Télécharger mon CV (PDF)
            </a>
          </Reveal>

          <Reveal as="form" className="contact-form" onSubmit={onSubmit} noValidate delay={100}>
            <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <div className="form-row">
              <div className={fieldClass('name')}>
                <label htmlFor="name">Nom complet *</label>
                <input id="name" name="name" value={values.name} onChange={onChange} onBlur={onBlur} autoComplete="name" placeholder="Marie Dupont" aria-invalid={!!(touched.name && errors.name)} aria-describedby="name-err" />
                <span id="name-err" className="error">{touched.name && errors.name}</span>
              </div>
              <div className={fieldClass('email')}>
                <label htmlFor="email">Email *</label>
                <input id="email" name="email" type="email" value={values.email} onChange={onChange} onBlur={onBlur} autoComplete="email" placeholder="marie@entreprise.fr" aria-invalid={!!(touched.email && errors.email)} aria-describedby="email-err" />
                <span id="email-err" className="error">{touched.email && errors.email}</span>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="company">Entreprise</label>
                <input id="company" name="company" value={values.company} onChange={onChange} autoComplete="organization" placeholder="Optionnel" />
              </div>
              <div className="field">
                <label htmlFor="subject">Objet</label>
                <select id="subject" name="subject" value={values.subject} onChange={onChange}>
                  {subjects.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className={fieldClass('message')}>
              <label htmlFor="message">Message *</label>
              <textarea id="message" name="message" rows={6} value={values.message} onChange={onChange} onBlur={onBlur} placeholder="Bonjour Stéphane, nous recherchons un stagiaire…" aria-invalid={!!(touched.message && errors.message)} aria-describedby="message-err" />
              <div className="field-foot">
                <span id="message-err" className="error">{touched.message && errors.message}</span>
                <span className="muted small">{values.message.length}/3000</span>
              </div>
            </div>

            <button className="btn btn-primary full" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? <><span className="spinner" /> Envoi en cours…</> : <><Icon name="send" size={18} /> Envoyer le message</>}
            </button>

            <div role="status" aria-live="polite">
              {feedback && (
                <p className={`form-feedback ${status}`}>
                  <Icon name={status === 'success' ? 'check' : 'alert'} size={18} /> {feedback}
                </p>
              )}
            </div>
            <p className="muted small">Vos données servent uniquement à vous répondre. Elles ne sont ni stockées sur ce site ni revendues.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
