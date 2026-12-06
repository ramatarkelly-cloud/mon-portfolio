# ART KELLY – Portfolio professionnel

Portfolio professionnel de Ramata Kelly, développé dans le cadre de la formation Référent Digital à Orange Digital Center.

Le projet présente mon profil, mes compétences, mon parcours professionnel, mes formations et mes réalisations dans les domaines du marketing, de la communication, du développement commercial et du numérique.

Il comprend également un espace administrateur sécurisé permettant de gérer les contenus connectés à Supabase.

## 1. Technologies utilisées

- **Framework :** Next.js 16 avec App Router
- **Langage :** TypeScript
- **Interface :** Tailwind CSS 4
- **Composants :** shadcn/ui
- **Base de données :** Supabase PostgreSQL
- **Authentification :** Supabase Auth
- **Stockage :** Supabase Storage
- **Versionnement :** Git et GitHub
- **Hébergement :** Vercel
- **Environnement de développement :** Cursor

## 2. Fonctionnalités

### Site public

- Présentation et profil professionnel.
- À propos.
- Expertise et compétences.
- Expériences professionnelles.
- Réalisations.
- Formations et certifications.
- Formulaire de contact.
- Navigation responsive sur ordinateur, tablette et mobile.

### Espace administrateur

L'administration est accessible par une adresse personnalisée :

`/ramatakelly`

Elle permet notamment de gérer :

- Le profil et les informations personnelles.
- Les compétences.
- Les projets.
- Les expériences et formations.
- Les certifications.
- Les cours et ressources.
- Les liens vers les réseaux sociaux.
- Les messages reçus.
- L'apparence du site.
- Les paramètres SEO.
- Les paramètres du compte.

Les fonctionnalités dépendent des modules effectivement connectés à Supabase.

## 3. Installation locale

### Prérequis

- Node.js
- npm
- Git
- Un compte Supabase pour les services de base de données et d'authentification.

### Récupérer le projet

```bash
git clone https://github.com/ramatarkelly-cloud/mon-portfolio.git
cd mon-portfolio
```

### Installer les dépendances

```bash
npm install
```

### Configurer les variables d'environnement

Créer un fichier `.env.local` à la racine du projet.

Les variables nécessaires comprennent :

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
ADMIN_USER_ID=
SUPABASE_SERVICE_ROLE_KEY=
CONTACT_RATE_LIMIT_SECRET=
```

Renseigner les valeurs depuis la configuration Supabase et les paramètres du projet.

**Important :** ne jamais publier le contenu de `.env.local`, ni transmettre les clés secrètes dans un dépôt GitHub ou un document public.

La clé `SUPABASE_SERVICE_ROLE_KEY` doit rester exclusivement côté serveur.

### Lancer le serveur de développement

```bash
npm run dev
```

Ouvrir ensuite :

`http://localhost:3000`

## 4. Commandes utiles

Lancer le serveur de développement :

```bash
npm run dev
```

Vérifier la compilation de production :

```bash
npm run build
```

Lancer le serveur de production après compilation :

```bash
npm run start
```

Vérifier les changements avant leur mise en production.

## 5. Architecture du projet

Principaux dossiers :

```text
mon-portfolio/
├── public/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   ├── api/
│   │   └── page.tsx
│   ├── components/
│   │   ├── admin/
│   │   ├── public/
│   │   └── ui/
│   ├── lib/
│   └── proxy.ts
├── supabase/
├── docs/
├── REGLES_DESIGN.md
├── REGLES_PROJET.md
├── README.md
└── package.json
```

Cette structure présente les principaux emplacements du projet. Elle peut évoluer selon les fonctionnalités ajoutées.

## 6. Base de données et sécurité

Le projet utilise Supabase pour gérer les données, l'authentification et le stockage.

Les principales tables comprennent :

- `profil`
- `competences`
- `projets`
- `experiences`
- `liens_sociaux`
- `messages`
- `apparence`
- `seo`
- `certifications`
- `ressources`

Les protections reposent notamment sur :

- Les politiques de sécurité RLS.
- La vérification des droits administrateur côté serveur.
- La validation des données.
- La protection des opérations d'écriture.
- La protection anti-spam du formulaire de contact.
- La protection des variables sensibles.

Ne jamais désactiver la RLS pour contourner un problème d'accès.

## 7. Déploiement

Le projet est destiné à être hébergé sur Vercel.

Étapes générales :

1. Envoyer le code source sur GitHub.
2. Connecter le dépôt GitHub à Vercel.
3. Configurer les variables d'environnement dans Vercel.
4. Lancer le déploiement.
5. Vérifier le fonctionnement du site public et de l'administration.

Chaque mise à jour validée peut être envoyée sur GitHub puis déployée sur Vercel.

## 8. Tests et qualité

Avant une mise en production, vérifier :

- Le bon fonctionnement des pages publiques.
- La navigation sur ordinateur et mobile.
- L'authentification administrateur.
- Les opérations de gestion des contenus.
- Le formulaire de contact.
- Les protections d'accès.
- La compilation de production.
- Les performances et l'accessibilité avec Lighthouse.

Ne pas présenter un test comme réussi s'il n'a pas été effectué.

## 9. Documentation du projet

Les documents de référence sont :

- `REGLES_PROJET.md` : organisation, architecture, conventions et règles de développement.
- `REGLES_DESIGN.md` : identité visuelle, couleurs, typographie et règles graphiques.
- `docs/` : journal de prompts, rapport de sécurité et rapport Lighthouse.

## 10. Auteur

**Ramata Kelly – ART KELLY**

Référente digitale | Marketing, Communication et Développement commercial.

Projet réalisé dans le cadre de la formation Référent Digital à Orange Digital Center.