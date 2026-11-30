# Journal de prompts

## Prompt 1 : initialiser le projet (Next.js, TypeScript, Tailwind, shadcn/ui)

### Prompt initial
Lis d'abord REGLES_DESIGN.md et REGLES_PROJET.md. Objectif : initialiser un projet Next.js (App Router) avec TypeScript, Tailwind CSS et shadcn/ui dans le dossier courant, sans écraser les fichiers de règles. Couleurs et polices selon REGLES_DESIGN.md (Montserrat pour les titres, Inter pour le texte). Aucune page ni aucun composant pour l'instant. Interdits : ne rien toucher d'autre, ne pas ajouter de dépendance hors liste, ne pas faire de commit.

### Résultat obtenu
L'agent a lu les deux fichiers de règles puis a lancé l'installation de Next.js. [À compléter : ce que l'agent a créé à la fin]

### Problème rencontré
L'installation avec npm a échoué à cause d'un problème de certificat de sécurité. Cause probable : npm n'a pas accepté un certificat sur ma connexion (à confirmer).

### Correction
L'agent a relancé la commande en utilisant les certificats du système Windows (option --use-system-ca). Aucune vérification de sécurité n'a été désactivée.

### Résultat final
[À compléter]

### Comment j'ai vérifié
[À compléter : par exemple, npm run dev démarre, les couleurs et polices correspondent à REGLES_DESIGN.md, les deux fichiers de règles sont intacts]

## Prompt 2 : [titre]
...
