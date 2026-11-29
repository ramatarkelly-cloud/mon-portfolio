# REGLES_PROJET.md

## 0. Méthode de travail avec l'IA
- Avant chaque tâche, lire REGLES_DESIGN.md et REGLES_PROJET.md.
- Une seule tâche par demande.
- À la fin de chaque tâche, expliquer ce qui a changé et comment le tester.

## 1. Stack technique
- Framework : Next.js (App Router) avec TypeScript
- Style : Tailwind CSS, configuré selon REGLES_DESIGN.md
- Composants : shadcn/ui
- Base de données, authentification et stockage de fichiers : Supabase (PostgreSQL, Auth, Storage)
- Versionnement : Git et GitHub
- Hébergement : Vercel
- Outil de vibe coding : Cursor
- Tests : Lighthouse et tests manuels

## 2. Structure des dossiers
- src/app : pages et routes (pages publiques, /admin, /admin/login)
- src/components/ui : composants shadcn/ui
- src/components/public : composants du site public
- src/components/admin : composants de l'espace Admin
- src/lib : connexion Supabase, fonctions utilitaires, validations
- src/types : types TypeScript
- supabase : schéma SQL de la base
- docs : journal de prompts, rapport de sécurité, rapport Lighthouse
- à la racine : REGLES_DESIGN.md, REGLES_PROJET.md, README.md

## 3. Conventions de code
- Noms de fichiers en minuscules avec tirets (exemple : carte-projet.tsx)
- Noms de composants en PascalCase
- TypeScript strict, pas de "any"
- Un composant par fichier
- Commentaires en français
- Messages de commit en français, format "type: description" (feat, fix, docs)
- Noms des tables et colonnes en français, en minuscules

## 4. Règles de sécurité
- Aucun secret dans le code, ni dans un prompt, ni sur GitHub
- Les clés sont dans .env.local, qui est dans .gitignore, et dans les variables d'environnement de Vercel
- La clé "service_role" de Supabase n'est jamais utilisée côté navigateur
- Toutes les routes /admin sont protégées côté serveur, et chaque action d'écriture vérifie la session
- Un seul compte administrateur
- RLS activée sur toutes les tables : lecture publique du contenu publié, écriture réservée à l'administrateur
- Champs validés côté formulaire ET côté serveur
- Images limitées à JPG, PNG et WebP, 2 Mo maximum
- Formulaire de contact protégé contre le spam
- Messages d'erreur génériques, sans information technique

## 5. Règles de gestion du contenu
- Tout contenu visible sur le site est modifiable depuis /admin, sans toucher au code
- Le public lit uniquement ce qui est publié
- Un projet masqué n'apparaît jamais sur le site public
- Toute suppression demande une confirmation
- L'ordre d'affichage est géré par un champ "ordre"
- Tables : profil, competences, projets, experiences, liens_sociaux, messages, apparence, seo

## 6. Interdits
L'IA n'a PAS le droit de :
- modifier un module que je n'ai pas demandé de toucher
- supprimer du contenu ou du code sans confirmation
- écrire une clé ou un mot de passe dans le code
- désactiver la RLS
- ajouter une dépendance sans me le dire d'abord
- ignorer REGLES_DESIGN.md
- écrire du contenu en dur dans les pages quand il doit venir de la base
