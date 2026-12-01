# Portfolio — Stéphane Brown Fogne Singhe

Portfolio en **React 19 + Vite**, à déployer sur **Vercel**.
Sections : accueil animé, chiffres clés, à propos, compétences (filtrables), projets (EMS, NovaTask, POS, pointage) avec fenêtre de détails, workflow Git/GitHub, parcours (expériences + formation), contact avec **formulaire Web3Forms qui envoie de vrais emails**, thème clair/sombre, menu mobile, CV téléchargeable.

## 1. Lancer le projet en local

```bash
npm install
cp .env.example .env      # puis colle ta clé Web3Forms dans .env
npm run dev               # ouvre http://localhost:5173
```

## 2. Obtenir la clé Web3Forms (formulaire de contact)

1. Va sur https://web3forms.com et clique sur **Create your Access Key**.
2. Entre ton email (celui qui recevra les messages) → la clé arrive par email.
3. Colle-la dans `.env` : `VITE_WEB3FORMS_KEY=ta-cle`.
4. Le fichier `.env` est dans `.gitignore` : il ne part **pas** sur GitHub.

Sans clé, le formulaire affiche un message invitant à écrire directement par email.

## 3. Mettre le code sur GitHub (avec branches + pull request)

```bash
git init
git add .
git commit -m "feat: première version du portfolio"
git branch -M main
git remote add origin https://github.com/Xenon-Steph/portfolio.git   # crée d'abord le dépôt vide sur GitHub
git push -u origin main

# Pour chaque modification ensuite :
git switch -c feature/ma-modif
# ... modifications ...
git add . && git commit -m "feat: description de la modif"
git push -u origin feature/ma-modif
# puis ouvre une Pull Request sur GitHub et fusionne-la dans main
```

## 4. Déployer sur Vercel

1. https://vercel.com → **Add New… → Project** → importe le dépôt `portfolio`.
2. Vercel détecte Vite automatiquement (build : `npm run build`, dossier : `dist`).
3. **Environment Variables** : ajoute `VITE_WEB3FORMS_KEY` avec ta clé.
4. **Deploy**. Chaque push sur `main` redéploie automatiquement.

⚠️ Si tu ajoutes la variable après le premier déploiement, refais un **Redeploy** pour qu'elle soit prise en compte.

## 5. Personnaliser

| Quoi | Où |
|---|---|
| Textes, liens, projets, compétences, expériences | `src/data/profile.js` |
| Lien LinkedIn | `linkedin: ''` dans `src/data/profile.js` |
| Couleurs | haut de `src/styles/global.css` |
| Captures d'écran des projets | mets l'image dans `public/projects/` puis `image: '/projects/ems.png'` |
| CV | remplace le PDF dans `public/cv/` (même nom de fichier) |

## Structure

```
public/            favicon, CV PDF, captures de projets
src/
  data/profile.js  tout le contenu du site
  hooks/           thème, section active, effet machine à écrire, apparition au scroll
  components/      Navbar, Hero, Stats, About, Skills, Projects, GitWorkflow,
                   Experience, Contact, Footer, ScrollProgress, Icons, Reveal
  styles/global.css
```
