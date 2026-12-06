# Journal de prompts et d'erreurs – Projet ART KELLY

**Projet :** Portfolio professionnel ART KELLY  
**Développeuse :** Ramata Kelly  
**Formation :** Référent Digital – Orange Digital Center  
**Technologie principale :** Vibe Coding avec Cursor et assistance IA

## Introduction

Ce journal présente les principales demandes formulées à l'intelligence artificielle pendant le développement de mon portfolio professionnel.

Il retrace les étapes de réalisation, les résultats recherchés, les difficultés rencontrées et les corrections apportées.

Les prompts sont reformulés pour présenter clairement les objectifs et les consignes de développement.

---

# PARTIE 1 – LES 10 PROMPTS IMPORTANTS

## Prompt 1 : Initialiser le projet

**Objectif :** mettre en place l'environnement technique.

### Prompt initial

Lis d'abord REGLES_DESIGN.md et REGLES_PROJET.md. Objectif : initialiser un projet Next.js (App Router) avec TypeScript, Tailwind CSS et shadcn/ui dans le dossier courant, sans écraser les fichiers de règles. Couleurs et polices selon REGLES_DESIGN.md (Montserrat pour les titres, Inter pour le texte). Aucune page ni aucun composant pour l'instant. Interdits : ne rien toucher d'autre, ne pas ajouter de dépendance hors liste, ne pas faire de commit.

### Résultat obtenu

L'agent a lu les deux fichiers de règles puis a lancé l'installation de Next.js et la mise en place de la structure initiale du projet.

### Problème rencontré

L'installation avec npm a échoué à cause d'un problème de certificat de sécurité.

### Correction

L'installation a été relancée en utilisant les certificats du système Windows avec l'option `--use-system-ca`, sans désactiver les contrôles de sécurité.

### Résultat final

L'environnement Next.js a été initialisé et le développement a pu commencer.

---

## Prompt 2 : Définir l'identité visuelle et l'interface

**Objectif :** construire une interface cohérente avec l'identité ART KELLY.

### Prompt reconstitué

Respecte les règles de REGLES_DESIGN.md. Utilise le bleu principal #113596, l'orange #F76706 avec modération, le bleu foncé #0B1530, le fond #F4F6FB et les typographies Montserrat et Inter. Crée une interface professionnelle, élégante et dynamique, adaptée à un portfolio destiné aux recruteurs et aux futurs clients.

### Résultat recherché

Obtenir une interface visuelle cohérente, lisible et professionnelle, sans surcharge graphique.

---

## Prompt 3 : Construire les sections du site public

**Objectif :** organiser les différentes parties du portfolio.

### Prompt reconstitué

Construis la page d'accueil du portfolio ART KELLY avec les sections suivantes : navigation, présentation, à propos, compétences, projets, expériences, formations, contact et pied de page. Organise les composants dans des fichiers séparés pour faciliter leur maintenance.

### Résultat recherché

Obtenir un site structuré, avec une navigation claire et des composants réutilisables.

---

## Prompt 4 : Connecter le profil à Supabase

**Objectif :** afficher les informations professionnelles depuis la base de données.

### Prompt reconstitué

Connecte la section de présentation à Supabase. Récupère les informations de la table `profil` et affiche dynamiquement le nom, le titre, l'accroche et les autres informations disponibles. Gère les erreurs de récupération des données.

### Résultat obtenu

La section Hero a été connectée à Supabase. Une erreur de récupération des données a ensuite été corrigée.

---

## Prompt 5 : Développer l'espace administrateur

**Objectif :** permettre la gestion des contenus du portfolio.

### Prompt reconstitué

Crée un espace administrateur sécurisé permettant de gérer les contenus du portfolio : profil, compétences, projets, expériences, certifications, ressources, messages, apparence et paramètres SEO. Utilise Supabase pour les données et l'authentification. Protège les opérations réservées à l'administrateur.

### Résultat recherché

Disposer d'un espace de gestion distinct du site public, avec des fonctionnalités adaptées aux différents contenus.

---

## Prompt 6 : Mettre en place les protections de sécurité

**Objectif :** protéger les données et les accès administrateur.

### Prompt reconstitué

Vérifie les politiques RLS des tables Supabase. Les visiteurs doivent uniquement accéder aux données publiques autorisées. Les opérations de gestion doivent être réservées à l'administrateur identifié. Vérifie également les contrôles côté serveur et la protection des informations sensibles.

### Résultat obtenu

Les politiques RLS et plusieurs contrôles d'accès administrateur ont été examinés et ajustés.

---

## Prompt 7 : Sécuriser le formulaire de contact

**Objectif :** limiter les messages indésirables.

### Prompt reconstitué

Mets en place une protection anti-spam pour le formulaire de contact. Ajoute une vérification des données, un champ honeypot et une limitation du nombre de tentatives. Les clés sensibles doivent rester côté serveur.

### Résultat obtenu

Une protection anti-spam a été mise en place avec une limitation des tentatives et une vérification des données envoyées.

---

## Prompt 8 : Améliorer les compétences et les réalisations

**Objectif :** présenter les compétences et travaux réalisés.

### Prompt reconstitué

Organise les compétences par catégories et présente les réalisations sous forme de sections visuelles. Veille à conserver une présentation professionnelle, avec des images adaptées et une bonne lisibilité.

### Résultat recherché

Mettre en valeur les compétences en marketing digital, communication, design, gestion de projet et outils numériques, ainsi que les réalisations concrètes.

---

## Prompt 9 : Adapter le site aux appareils mobiles

**Objectif :** assurer une bonne expérience sur ordinateur et téléphone.

### Prompt reconstitué

Vérifie le responsive design de toutes les sections du portfolio. Corrige les problèmes d'affichage, les débordements horizontaux, les espacements et les tailles de texte. Vérifie notamment le rendu sur une largeur mobile de 390 pixels.

### Résultat obtenu

La version mobile a été examinée et les principaux éléments de navigation et d'affichage ont été vérifiés.

---

## Prompt 10 : Finaliser la documentation du projet

**Objectif :** préparer les documents techniques et la livraison.

### Prompt reconstitué

Prépare une documentation claire du projet ART KELLY comprenant le README, les règles du projet, les règles de design et un journal des prompts et des erreurs. Décris les technologies, les fonctionnalités, l'architecture, les variables d'environnement et les étapes de déploiement sans exposer de données secrètes.

### Résultat recherché

Disposer d'une documentation permettant de comprendre, maintenir et présenter le projet.

---

# PARTIE 2 – LES 5 ERREURS ET LEURS CORRECTIONS

## Erreur 1 : Problème de certificat pendant l'installation

**Contexte :** installation des dépendances avec npm.

**Message / problème :** échec de l'installation lié à la vérification d'un certificat de sécurité.

**Cause identifiée :** problème de reconnaissance du certificat sur l'environnement de connexion.

**Correction :** utilisation de l'option `--use-system-ca` pour s'appuyer sur les certificats du système Windows.

**Enseignement :** il faut comprendre l'origine d'une erreur avant de modifier la configuration de sécurité.

---

## Erreur 2 : Erreur de récupération du profil depuis Supabase

**Contexte :** affichage des informations dans la section Hero.

**Problème :** les données du profil ne s'affichaient pas correctement.

**Correction :** analyse de la connexion et de la récupération des données depuis Supabase, puis correction du problème.

**Enseignement :** lorsqu'une interface dépend d'une base de données, il faut vérifier à la fois la connexion, les données et les autorisations d'accès.

---

## Erreur 3 : Mauvaise configuration des variables d'environnement

**Contexte :** configuration de Supabase dans `.env.local`.

**Problème :** les noms des variables avaient été dupliqués dans les affectations.

**Exemple de configuration incorrecte :**

```env
NEXT_PUBLIC_SUPABASE_URL=NEXT_PUBLIC_SUPABASE_URL=https://...
```

**Correction :** conserver une seule affectation par variable, avec le nom à gauche et la valeur à droite.

**Enseignement :** les variables d'environnement doivent respecter une syntaxe précise. Il ne faut jamais partager les clés secrètes dans un dépôt public.

---

## Erreur 4 : Blocage de l'exécution de npm dans PowerShell

**Contexte :** utilisation des commandes npm dans le terminal Windows.

**Problème :** PowerShell bloquait l'exécution du script npm à cause de sa politique d'exécution.

**Correction :** utilisation de `npm.cmd` à la place de `npm` pour exécuter les commandes nécessaires sans modifier la politique de sécurité de PowerShell.

**Enseignement :** connaître les particularités de son environnement de développement permet de contourner certains blocages sans modifier inutilement la configuration du système.

---

## Erreur 5 : Git indisponible dans le terminal de développement

**Contexte :** gestion des versions du projet.

**Problème :** après le redémarrage de l'environnement Cursor, la commande Git n'était plus reconnue dans son terminal.

**Correction :** utilisation de Git Bash pour exécuter les commandes de versionnement.

**Enseignement :** il est important de savoir utiliser plusieurs terminaux et de distinguer les problèmes liés à l'environnement des problèmes liés au code.

---

# PARTIE 3 – BILAN PERSONNEL

La réalisation de ce portfolio m'a permis de découvrir et de mettre en pratique le Vibe Coding.

J'ai appris à formuler des consignes précises, à organiser un projet web, à travailler avec Next.js, TypeScript, Tailwind CSS et Supabase, et à utiliser Git et Vercel dans un processus de développement.

J'ai également compris que l'intelligence artificielle ne remplace pas la vérification humaine. Chaque modification doit être comprise, contrôlée et testée.

Les erreurs rencontrées m'ont permis de progresser dans la lecture des messages d'erreur, la configuration de l'environnement et la résolution de problèmes techniques.

**Conclusion :** ce projet représente une première expérience concrète de création d'un site web dynamique avec le Vibe Coding. Il constitue une base pour approfondir mes compétences en conception, développement et gestion de projets web.

---

*Document de suivi du projet ART KELLY – Version de travail.*