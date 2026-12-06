# REGLES_PROJET.md

## 0. Méthode de travail avec l'IA

- Avant chaque tâche, lire `REGLES_PROJET.md` et `REGLES_DESIGN.md`.
- Respecter les choix techniques et graphiques déjà validés.
- Effectuer une seule tâche à la fois.
- Ne pas modifier un module qui n'est pas concerné par la demande.
- Ne pas supprimer une fonctionnalité ou du contenu sans autorisation.
- Avant toute modification importante, expliquer brièvement ce qui sera changé.
- À la fin de chaque tâche, préciser les modifications réalisées et comment les tester.
- Ne pas refaire un travail déjà validé sans raison technique.
- Privilégier des solutions simples, fiables et adaptées au niveau du projet.

## 1. Présentation du projet

**Nom du projet :** ART KELLY – Portfolio professionnel de Ramata Kelly.

**Objectif :** présenter le profil, les compétences, les expériences, les formations et les réalisations de Ramata Kelly auprès des recruteurs, entreprises et futurs clients.

Le portfolio comprend :
- Un site public de présentation.
- Un espace administrateur sécurisé.
- Une gestion des contenus reliés à Supabase.
- Un formulaire de contact.
- Des fonctionnalités de référencement et de gestion du site.

Le site doit rester professionnel, moderne, responsive et facile à administrer.

## 2. Stack technique

- Framework : Next.js 16 avec App Router.
- Langage : TypeScript.
- Styles : Tailwind CSS 4.
- Composants : shadcn/ui lorsque nécessaire.
- Base de données : Supabase PostgreSQL.
- Authentification : Supabase Auth.
- Stockage des fichiers : Supabase Storage.
- Versionnement : Git et GitHub.
- Hébergement : Vercel.
- Outil de développement : Cursor.
- Tests : vérifications manuelles, build de production et Lighthouse.

Ne pas ajouter de nouvelle technologie ou dépendance sans en informer l'administratrice.

## 3. Organisation du projet

Principaux dossiers :

- `src/app/` : pages publiques, pages administrateur et routes API.
- `src/app/admin/` : pages de gestion administrateur.
- `src/app/api/` : routes API.
- `src/components/public/` : composants du site public.
- `src/components/admin/` : composants de l'espace administrateur.
- `src/components/ui/` : composants d'interface.
- `src/lib/` : fonctions utilitaires et connexions aux services.
- `src/proxy.ts` : gestion des accès et des redirections.
- `public/` : images et ressources statiques.
- `supabase/` : scripts et éléments liés à la base de données.
- `docs/` : documentation, journal de prompts et rapports.

Fichiers de référence à la racine :
- `REGLES_PROJET.md`
- `REGLES_DESIGN.md`
- `README.md`

## 4. Conventions de développement

- Utiliser des noms de fichiers en minuscules avec des tirets.
- Nommer les composants React en PascalCase.
- Respecter le typage TypeScript strict.
- Éviter l'utilisation de `any`.
- Privilégier des composants réutilisables.
- Séparer les responsabilités entre les composants, les pages et les fonctions métier.
- Utiliser des noms explicites pour les variables et fonctions.
- Rédiger les commentaires en français.
- Respecter les conventions existantes du projet.
- Utiliser des messages de commit en français au format `type: description`.

Types de commits :
- `feat` : nouvelle fonctionnalité.
- `fix` : correction.
- `docs` : documentation.
- `refactor` : amélioration du code sans changement fonctionnel.

## 5. Règles de sécurité

- Aucun mot de passe, secret ou clé privée dans le code source.
- Les variables sensibles doivent être conservées dans les variables d'environnement.
- Le fichier `.env.local` doit rester dans `.gitignore`.
- La clé Supabase `service_role` ne doit jamais être utilisée dans le navigateur.
- Les routes et opérations administrateur doivent vérifier les droits d'accès côté serveur.
- L'accès administrateur est réservé au compte autorisé.
- La protection des données doit s'appuyer sur les politiques RLS de Supabase.
- Les contenus publics doivent être accessibles uniquement selon les règles de publication définies.
- Les opérations d'écriture doivent vérifier l'authentification et les autorisations.
- Les données envoyées par les formulaires doivent être validées côté client et côté serveur.
- Les fichiers importés doivent respecter les formats et limites autorisés.
- Le formulaire de contact doit conserver ses protections anti-spam.
- Les erreurs affichées aux visiteurs ne doivent pas révéler d'informations techniques.

Toute modification touchant à la sécurité doit être expliquée et vérifiée avant validation.

## 6. Gestion de l'espace administrateur

L'espace administrateur est accessible par l'adresse personnalisée :

`/ramatakelly`

L'administration comprend notamment :
- Vue d'ensemble.
- Profil et À propos.
- Compétences.
- Projets.
- Expériences et formations.
- Certifications.
- Cours et ressources.
- Réseaux sociaux.
- Messages reçus.
- Apparence.
- Référencement SEO.
- Paramètres du compte.

Règles :
- Ne pas modifier une rubrique administrateur sans demande explicite.
- Toute opération de suppression doit demander une confirmation.
- Les formulaires doivent afficher des messages compréhensibles.
- Les données enregistrées doivent être correctement récupérées et affichées.
- Le contenu masqué ou non publié ne doit pas apparaître publiquement lorsque la rubrique utilise le système de publication.
- Conserver les fonctionnalités déjà validées.

## 7. Gestion du contenu public

Le site public comprend les rubriques suivantes :

- Accueil.
- À propos.
- Expertise.
- Expériences.
- Réalisations.
- Formation.
- Contact.

Règles :
- Conserver la structure générale et les rubriques validées.
- Ne pas supprimer ou remplacer les réalisations existantes sans autorisation.
- Ne pas dupliquer une réalisation déjà présente sur le site.
- Distinguer les contenus gérés depuis Supabase des contenus intégrés directement dans les composants.
- Un contenu codé directement dans un composant ne doit pas être présenté comme administrable depuis Supabase.
- Toute nouvelle fonctionnalité de gestion de contenu doit respecter l'architecture existante.
- Les modifications du contenu doivent conserver la cohérence du portfolio.

Les projets ART KELLY et MUNA pourront être ajoutés ultérieurement dans la rubrique Projets après sélection et validation de leur contenu.

## 8. Gestion des données

Les principales tables Supabase du projet comprennent notamment :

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

Règles :
- Respecter les noms et structures existants.
- Ne pas supprimer ou renommer une colonne sans vérifier ses dépendances.
- Ne pas modifier les politiques RLS sans comprendre leur rôle.
- Vérifier les relations entre les tables avant toute modification.
- Ne pas créer une table qui existe déjà.
- Documenter les changements SQL importants.

## 9. Images et fichiers

- Formats d'images autorisés pour les imports administrateur : JPG, PNG et WebP.
- Taille maximale prévue pour les images importées : 2 Mo.
- Vérifier les formats et les tailles côté serveur.
- Utiliser des images adaptées aux écrans mobiles et ordinateurs.
- Préserver les chemins et noms des ressources existantes.
- Ne pas supprimer un fichier utilisé par le site sans confirmation.

## 10. Responsive et expérience utilisateur

Le portfolio doit fonctionner sur :
- Ordinateur.
- Tablette.
- Téléphone mobile.

Vérifier notamment :
- L'affichage du menu.
- La lisibilité des textes.
- Le cadrage des images.
- L'accessibilité des boutons.
- L'absence de débordement horizontal.
- La cohérence des espacements.
- Le fonctionnement des formulaires.

Ne pas modifier inutilement une interface déjà validée.

## 11. Référencement et performances

- Utiliser des titres et descriptions adaptés aux pages.
- Préserver les métadonnées SEO existantes.
- Optimiser les images.
- Éviter les dépendances inutiles.
- Limiter les chargements superflus.
- Vérifier les performances avec Lighthouse.
- Conserver une bonne expérience utilisateur sur mobile.

## 12. Interdictions

L'IA ne doit pas :

- Modifier un module qui n'est pas concerné par la demande.
- Supprimer du contenu ou du code sans confirmation.
- Réécrire entièrement un fichier pour une petite correction.
- Ajouter une dépendance sans autorisation préalable.
- Inscrire une clé secrète ou un mot de passe dans le code.
- Désactiver la RLS.
- Exposer une clé privée côté client.
- Dupliquer les réalisations existantes.
- Remplacer un choix graphique validé sans accord.
- Ignorer `REGLES_DESIGN.md`.
- Présenter une fonctionnalité comme testée si elle ne l'a pas été.

## 13. Validation avant livraison

Avant de considérer une modification comme terminée :

1. Vérifier que la fonctionnalité demandée fonctionne.
2. Vérifier qu'aucune fonctionnalité existante n'a été cassée.
3. Exécuter le build lorsque les modifications le nécessitent.
4. Vérifier les affichages sur ordinateur et mobile si l'interface a changé.
5. Vérifier les erreurs éventuelles dans le terminal.
6. Mettre à jour la documentation si nécessaire.
7. Préparer les modifications pour GitHub et Vercel après validation.

**Règle finale :** préserver le travail déjà réalisé, avancer étape par étape et ne modifier que ce qui est nécessaire au projet ART KELLY.