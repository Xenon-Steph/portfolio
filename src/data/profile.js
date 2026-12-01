// ============================================================
//  TOUT LE CONTENU DU PORTFOLIO EST ICI.
//  Modifie ce fichier pour changer un texte, un lien ou un projet.
// ============================================================

export const profile = {
  firstName: 'Stéphane',
  fullName: 'Stéphane Brown Fogne Singhe',
  initials: 'SB',
  role: 'Développeur Full-Stack Junior',
  stack: 'Laravel · React · PostgreSQL',
  roles: ['Développeur Full-Stack', 'Développeur Laravel', 'Développeur React', 'Passionné de DevOps'],
  location: 'Nice, Côte d’Azur',
  email: 'stephanefogne@gmail.com',
  phone: '06 19 38 13 40',
  phoneHref: '+33619381340',
  github: 'https://github.com/Xenon-Steph',
  githubUser: 'Xenon-Steph',
  linkedin: '', // ← ajoute ici l'URL de ton profil LinkedIn (laisse vide pour la masquer)
  cv: '/cv/CV_Stephane_Brown_Fogne_Singhe_Developpeur_FullStack.pdf',
  availability: 'Disponible pour un stage de fin d’études (BUT 3)',
  pitch:
    'Je conçois et je mets en production des applications web complètes : API REST Laravel sécurisées, interfaces React modernes, bases PostgreSQL, intégration continue avec GitHub Actions.',
};

export const stats = [
  { value: 2, suffix: '', label: 'applications en production' },
  { value: 3, suffix: '', label: 'stages en développement' },
  { value: 27, suffix: '', label: 'points de sécurité vérifiés' },
  { value: 2, suffix: '', label: 'langues : français & anglais' },
];

export const about = {
  paragraphs: [
    'Étudiant en 3e année de BUT Informatique à l’IUT Nice Côte d’Azur et titulaire d’un BTS (HND) en Génie Logiciel, je développe des applications web de bout en bout : de la modélisation de la base de données jusqu’au déploiement en production.',
    'Mon terrain de jeu : Laravel côté serveur, React côté interface, PostgreSQL pour les données. J’accorde une grande importance à la qualité : tests automatisés, sécurité (authentification, CSRF, secrets), revue via pull requests et intégration continue.',
    'Je recherche un stage de fin d’études à Nice, Sophia Antipolis ou en télétravail, pour rejoindre une équipe et livrer du code utile dès les premières semaines.',
  ],
  highlights: [
    { title: 'Full-stack', text: 'API REST Laravel + interfaces React, du schéma SQL au déploiement.' },
    { title: 'Qualité', text: 'Tests PHPUnit, CI GitHub Actions bloquante, scan de secrets.' },
    { title: 'Production', text: 'Vercel, Render, Docker, PostgreSQL (Supabase), HTTPS.' },
    { title: 'Équipe', text: 'Agile en sprints, branches feature, pull requests.' },
  ],
};

// level : 1 à 5 (affiché sous forme de jauge)
export const skillGroups = [
  {
    id: 'backend',
    title: 'Back-end',
    icon: 'server',
    skills: [
      { name: 'PHP 8', level: 4 },
      { name: 'Laravel 12 / 13', level: 4 },
      { name: 'API REST', level: 4 },
      { name: 'Laravel Sanctum (auth)', level: 4 },
      { name: 'Architecture MVC / Eloquent', level: 4 },
      { name: 'Tests PHPUnit', level: 3 },
    ],
  },
  {
    id: 'frontend',
    title: 'Front-end',
    icon: 'layout',
    skills: [
      { name: 'React 18 / 19', level: 4 },
      { name: 'JavaScript ES6+', level: 4 },
      { name: 'HTML5 / CSS3', level: 4 },
      { name: 'Vite / React Router', level: 3 },
      { name: 'Axios', level: 4 },
      { name: 'Responsive Design', level: 4 },
    ],
  },
  {
    id: 'data',
    title: 'Bases de données',
    icon: 'database',
    skills: [
      { name: 'PostgreSQL', level: 4 },
      { name: 'MySQL', level: 4 },
      { name: 'Supabase', level: 3 },
      { name: 'Merise / UML', level: 4 },
    ],
  },
  {
    id: 'git',
    title: 'Versioning',
    icon: 'git',
    skills: [
      { name: 'Git', level: 4 },
      { name: 'GitHub', level: 4 },
      { name: 'Branches (main / develop / feature)', level: 4 },
      { name: 'Pull requests', level: 4 },
      { name: 'GitHub Actions (CI)', level: 3 },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    icon: 'cloud',
    skills: [
      { name: 'Docker', level: 3 },
      { name: 'Kubernetes (Minikube)', level: 2 },
      { name: 'Vercel', level: 4 },
      { name: 'Render', level: 3 },
      { name: 'Gitleaks / secrets', level: 3 },
    ],
  },
  {
    id: 'methods',
    title: 'Méthodes & outils',
    icon: 'compass',
    skills: [
      { name: 'Agile / Scrum (sprints)', level: 4 },
      { name: 'Débogage', level: 4 },
      { name: 'Stripe (mode test)', level: 3 },
      { name: 'Python / Bash', level: 3 },
    ],
  },
];

// Pour ajouter une capture : place l'image dans public/projects/ puis
// renseigne image: '/projects/nom-du-fichier.png'
export const projects = [
  {
    id: 'ems',
    name: 'EMS',
    tagline: 'Application de gestion des ressources humaines',
    category: 'web',
    featured: true,
    year: '2026',
    description:
      'Plateforme RH complète pour les entreprises : gestion des employés et des départements, pointage, congés, paie et rapports, avec un tableau de bord et un abonnement par employé.',
    features: [
      'Employés, départements et profils avec avatar',
      'Pointage arrivée / départ et récapitulatif de présence',
      'Demandes de congés avec circuit de validation',
      'Paie : génération et suivi des paiements',
      'Rapports et tableau de bord',
      'Abonnement entreprise par employé (Stripe, mode test)',
    ],
    tech: ['Laravel 12', 'React 18', 'PostgreSQL', 'Supabase', 'Sanctum', 'Docker', 'Stripe', 'GitHub Actions'],
    live: 'https://ems-lemon-two.vercel.app',
    repo: 'https://github.com/Xenon-Steph/EMS',
    image: '',
    accent: '#ff8a3d',
  },
  {
    id: 'novatask',
    name: 'NovaTask 2.0',
    tagline: 'Gestionnaire de tâches collaboratif',
    category: 'web',
    featured: true,
    year: '2026',
    description:
      'Application de productivité pour les équipes : tableau Kanban, projets, sous-tâches et minuteur de concentration, avec espaces d’équipe à rôles et un assistant de planification par IA.',
    features: [
      'Kanban en glisser-déposer (3 colonnes)',
      'Projets, tâches, sous-tâches, priorités et échéances',
      'Espaces d’équipe : propriétaire, admin, membre, lecteur',
      'Assistant de planification IA (suggestions à valider)',
      'Statistiques et minuteur focus enregistré côté serveur',
      'Abonnement Pro mensuel (Stripe, mode test)',
    ],
    tech: ['Laravel 13', 'React 19', 'Vite', 'PostgreSQL', 'Sanctum', 'Docker', 'Stripe', 'GitHub Actions'],
    live: 'https://novatask-two.vercel.app',
    repo: 'https://github.com/Xenon-Steph/Novatask',
    image: '',
    accent: '#7c8cff',
  },
  {
    id: 'pos',
    name: 'Logiciel de caisse (POS)',
    tagline: 'Projet de stage — Prime Technologies',
    category: 'stage',
    featured: false,
    year: '2025',
    description:
      'Développement complet d’un logiciel de point de vente : enregistrement des ventes, gestion des transactions et suivi des stocks.',
    features: ['Gestion des ventes et des transactions', 'Suivi et mise à jour des stocks', 'Architecture MVC'],
    tech: ['PHP', 'Laravel', 'JavaScript', 'React', 'SQL'],
    live: '',
    repo: '',
    image: '',
    accent: '#2ec4a6',
  },
  {
    id: 'pointage',
    name: 'Système de pointage',
    tagline: 'Projet de stage — Prime Technologies',
    category: 'stage',
    featured: false,
    year: '2025',
    description:
      'Application de pointage des employés pour enregistrer les présences, accompagnée de sites web interactifs pour l’entreprise.',
    features: ['Enregistrement des présences', 'Sites web interactifs', 'Base de données relationnelle'],
    tech: ['PHP', 'Laravel', 'React', 'SQL'],
    live: '',
    repo: '',
    image: '',
    accent: '#f2c14e',
  },
];

export const projectFilters = [
  { id: 'all', label: 'Tous' },
  { id: 'web', label: 'Apps en ligne' },
  { id: 'stage', label: 'Projets de stage' },
];

export const gitWorkflow = {
  intro:
    'Chaque fonctionnalité suit le même chemin, du ticket jusqu’à la production. Rien n’arrive sur main sans être passé par une pull request et une CI au vert.',
  steps: [
    { cmd: 'git switch -c feature/kanban-drag-drop develop', title: 'Branche feature', text: 'Une branche par fonctionnalité, créée depuis develop.' },
    { cmd: 'git commit -m "feat(kanban): glisser-déposer des tâches"', title: 'Commits clairs', text: 'Petits commits lisibles, préfixés par leur type (feat, fix, docs…).' },
    { cmd: 'git push -u origin feature/kanban-drag-drop', title: 'Push', text: 'La branche est publiée sur GitHub.' },
    { cmd: 'gh pr create --base develop', title: 'Pull request', text: 'Description, relecture du diff, discussion avant fusion.' },
    { cmd: 'GitHub Actions ✓ secrets ✓ tests ✓ docker ✓ build', title: 'CI bloquante', text: 'Scan de secrets, tests PHPUnit sur PostgreSQL, image Docker, build React.' },
    { cmd: 'git merge → main → Vercel + Render', title: 'Mise en production', text: 'Fusion vers main puis déploiement automatique.' },
  ],
  branches: [
    { name: 'main', role: 'Production', color: '#2ec4a6' },
    { name: 'develop', role: 'Intégration', color: '#7c8cff' },
    { name: 'feature/*', role: 'Fonctionnalités', color: '#ff8a3d' },
  ],
};

export const experiences = [
  {
    title: 'Stagiaire Développement & Automatisation',
    company: 'Prime Technologies',
    place: 'Cameroun',
    period: 'Sept. 2025 – Janv. 2026',
    points: [
      'Conception et déploiement de workflows d’automatisation et de scripts d’intégration de contenus multi-projets.',
      'Optimisation des processus de production digitale, montage vidéo et gestion technique des livrables.',
    ],
    tags: ['Automatisation', 'Scripts', 'Production digitale'],
  },
  {
    title: 'Stagiaire Développeur Full-Stack',
    company: 'Prime Technologies',
    place: 'Cameroun',
    period: 'Juil. – Août 2025',
    points: [
      'Développement complet d’un logiciel de caisse (POS) : ventes, transactions et stocks.',
      'Création d’un système de pointage des employés et de sites web interactifs (MVC, Laravel, React, SQL).',
    ],
    tags: ['Laravel', 'React', 'SQL', 'MVC'],
  },
  {
    title: 'Stagiaire en Génie Logiciel',
    company: 'Innovative Clan',
    place: 'Douala, Cameroun',
    period: 'Juil. – Août 2024',
    points: [
      'Participation au cycle de développement : analyse des besoins, développement, tests fonctionnels et débogage.',
      'Travail au sein d’une équipe de développement selon les méthodes d’ingénierie logicielle.',
    ],
    tags: ['Cycle de vie logiciel', 'Tests', 'Équipe'],
  },
];

export const education = [
  {
    degree: 'BUT Informatique — 3e année',
    school: 'IUT Nice Côte d’Azur',
    place: 'Nice, France',
    period: '2026 – 2027',
    detail: 'SAE Sentinelle en sprints, virtualisation Docker / Kubernetes, modélisation mathématique.',
  },
  {
    degree: 'BTS / HND en Génie Logiciel',
    school: 'IME — Institut de Management et de l’Entrepreneuriat',
    place: 'Bafoussam, Cameroun',
    period: '2023 – 2025',
    detail: 'Moyenne : 15/20',
  },
  {
    degree: 'GCE Advanced Level (équiv. Baccalauréat)',
    school: 'G.B.H.S Bafoussam',
    place: 'Cameroun',
    period: '2022 – 2023',
    detail: 'Mention Très Bien — 18/20',
  },
];

export const softSkills = [
  { title: 'Esprit d’analyse', text: 'Conception rigoureuse et résolution de problèmes.' },
  { title: 'Autonomie', text: 'Montée en compétence rapide sur de nouveaux outils.' },
  { title: 'Travail d’équipe', text: 'Collaboration Agile et communication claire.' },
];

export const interests = ['♟ Échecs', '⚽ Football', '📚 Lecture & veille tech'];

export const navLinks = [
  { id: 'about', label: 'À propos' },
  { id: 'skills', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'workflow', label: 'Git' },
  { id: 'experience', label: 'Parcours' },
  { id: 'contact', label: 'Contact' },
];
