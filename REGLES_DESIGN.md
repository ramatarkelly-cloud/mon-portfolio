# REGLES_DESIGN.md

## 1. Identité et ambiance

- Nom du portfolio : ART KELLY (signature de marque).
- Nom réel : Ramata Kelly, affiché dans le Hero et dans À propos.
- Public visé : recruteurs (Chef de Projet, Marketing et Communication) en priorité, puis clients et partenaires de mon agence créative.
- Ambiance : professionnelle, énergique et élégante.
- Inspirations : les références graphiques pourront être ajoutées ultérieurement.
- Ce que je ne veux surtout pas : un site trop chargé, de grandes zones orange, du texte orange peu lisible ou un aspect template générique.

## 2. Couleurs (codes hexadécimaux)

- Couleur principale : #113596 (bleu du logo).
- Couleur secondaire : #F76706 (orange du logo).
- Couleur d'accent :
  - Boutons principaux en #113596 avec texte blanc.
  - Liens en #113596.
  - Un seul bouton orange par page maximum : #F76706 avec texte #0B1530.
- Fond clair : #FFFFFF.
- Fond des sections alternées : #F4F6FB.
- Fond sombre : #0B1530.
- Texte principal : #0B1530.
- Texte secondaire : #5B6477.
- Couleurs d'état :
  - Succès : #1B7F3B.
  - Erreur : #C62828.
  - Avertissement : #8A5A00.

Règles d'utilisation :
- Le contraste doit garantir la lisibilité sur chaque fond.
- L'orange ne doit pas être utilisé comme texte sur fond blanc ni comme fond avec du texte blanc.
- L'orange sert principalement aux traits, icônes, soulignements, badges et effets de survol.
- Sur fond sombre, l'orange peut être utilisé pour du texte si le contraste est suffisant.
- Les couleurs fonctionnelles définies ci-dessus sont autorisées pour les messages de succès, d'erreur et d'avertissement.

## 3. Typographie

- Police des titres : Montserrat (la même que le logo).
- Police du texte : Inter.
- Tailles :
  - Titre 1 : 32 px sur mobile / 48 px sur ordinateur.
  - Titre 2 : 26 px sur mobile / 36 px sur ordinateur.
  - Titre 3 : 20 px sur mobile / 24 px sur ordinateur.
  - Texte courant : 16 px.
  - Petit texte : 14 px minimum.
- Graisses autorisées :
  - 400 et 500 pour le texte.
  - 600 et 700 pour les titres.
- Hauteur de ligne :
  - 1,2 pour les titres.
  - 1,6 pour les textes.
- Longueur maximale recommandée : environ 70 caractères par ligne.

## 4. Espacements et grille

- Unité d'espacement de référence : 8 px.
- Les espacements doivent privilégier les multiples de 8 px lorsque cela est pertinent.
- Les dimensions spécifiques des composants peuvent utiliser d'autres valeurs si cela améliore leur cohérence ou leur accessibilité.
- Largeur maximale du contenu : 1200 px, centrée.
- Marges latérales :
  - 16 px sur mobile.
  - 32 px sur ordinateur.
- Espacement entre les sections :
  - 64 px sur mobile.
  - 96 px sur ordinateur.
- Grille :
  - 1 colonne sur mobile.
  - 2 colonnes sur tablette.
  - 3 colonnes sur ordinateur, selon le contenu.
- Points de rupture réactifs : 640 px, 768 px, 1024 px et 1280 px.

## 5. Composants

### Boutons

- Bouton principal :
  - Fond #113596.
  - Texte blanc.
  - Coins arrondis de 8 px.
  - Hauteur de référence : 48 px.
  - Survol : bleu à 90 % d'opacité.
  - Clic : réduction à 98 %.
  - Désactivé : 50 % d'opacité et curseur interdit.

- Bouton secondaire :
  - Contour bleu de 2 px.
  - Texte bleu.
  - Fond transparent.
  - Survol : fond #F4F6FB.

- Bouton texte : lien bleu souligné.

- Bouton orange :
  - Un seul par page maximum.
  - Fond #F76706.
  - Texte #0B1530.

### Accessibilité des composants

- Focus clavier : contour bleu de 2 px avec décalage de 2 px.
- Sur fond sombre, le contour de focus peut être orange si le contraste est suffisant.

### Cartes de projet

- Fond blanc.
- Coins arrondis de 12 px.
- Ombre légère.
- Image au format 16:9 lorsque le visuel le permet.
- Titre et description courte.
- Technologies, liens de démonstration et liens de code uniquement lorsqu'ils sont pertinents et disponibles.
- Survol : légère élévation.
- Ne jamais inventer de projet, de technologie ou de lien.

### Formulaires

- Étiquette toujours placée au-dessus du champ.
- Hauteur de référence des champs : 48 px.
- Bordure #5B6477.
- Focus : bordure bleue de 2 px.
- Erreur : rouge #C62828, message explicatif et icône.
- Ne jamais utiliser uniquement la couleur pour signaler une erreur.
- Les messages d'erreur ne doivent exposer aucune information technique sensible.

### Navigation

- Barre fixe en haut avec le logo à gauche.
- Sur mobile, menu burger ouvrant un panneau de navigation.
- Navigation claire et cohérente sur toutes les pages.

### Pied de page

- Fond #0B1530.
- Texte blanc.
- Liens vers les réseaux sociaux.
- Mention : © 2026 Ramata Kelly (ART KELLY).

## 6. Images et icônes

- Style des images : vraies photos et visuels authentiques, avec un cadrage propre et cohérent.
- Éviter les illustrations génériques de banques d'images.
- Rapport largeur/hauteur des images de projet : 16:9 lorsque cela convient.
- Photo du Hero : portrait au format 4:5.
- Bibliothèque d'icônes : Lucide uniquement.
- Texte alternatif obligatoire pour chaque image porteuse d'information.
- Les images purement décoratives doivent être ignorées par les lecteurs d'écran.
- Ne pas modifier les visuels de marque validés sans demande explicite.

## 7. Animations et interactions

Animations autorisées :
- Apparition douce : fondu et glissement de 16 px.
- Effets de survol sur les boutons et les cartes.
- Durée maximale : 400 ms.

Animations interdites :
- Parallax.
- Animations en boucle.
- Carrousels automatiques.

Respecter la préférence système « réduire les animations » : les animations non essentielles doivent être désactivées dans ce cas.

## 8. Accessibilité et performance

- Contraste minimal :
  - 4,5:1 pour le texte normal.
  - 3:1 pour les grands textes et les composants graphiques concernés.
- Navigation complète au clavier.
- Focus visible sur les éléments interactifs.
- Images envoyées depuis l'Admin : poids maximal de 2 Mo.
- Images servies dans un format optimisé, idéalement WebP.
- Objectif de poids : moins de 300 Ko par image lorsque la qualité le permet.
- Objectifs Lighthouse :
  - Accessibilité : au moins 90.
  - Bonnes pratiques : au moins 90.
  - Performance : au moins 80.

Ces scores sont des objectifs à vérifier lors des tests, et non des résultats considérés comme déjà acquis.

## 9. Ton éditorial

- Langue principale du site : français.
- Version anglaise : bonus éventuel, non prioritaire.
- Ton : professionnel, chaleureux et direct.
- Phrases courtes et naturelles.
- Personne utilisée : première personne du singulier (« je »).
- Ne pas exagérer les expériences, les compétences ou les résultats.

## 10. Interdits et règles de modification

L'IA ne doit pas :

- Utiliser des couleurs hors de la palette définie, sauf nécessité fonctionnelle justifiée et validée.
- Ajouter des couleurs directement dans le code sans respecter les variables et conventions du projet.
- Utiliser une autre police que Montserrat et Inter.
- Mettre du texte orange sur fond blanc ou du texte blanc sur fond orange.
- Utiliser du texte inférieur à 14 px.
- Utiliser une autre bibliothèque d'icônes que Lucide.
- Ajouter des animations non prévues dans la section 7.
- Publier une image porteuse d'information sans texte alternatif.
- Multiplier inutilement les valeurs d'espacement : privilégier les multiples de 8 px.
- Créer un composant sans respecter les règles des sections 5 à 8.
- Modifier un module que je n'ai pas demandé de toucher.
- Laisser du faux texte (Lorem ipsum) ou des contenus fictifs dans la version finale.
- Remplacer un contenu réel par un contenu inventé.
- Refaire un composant ou une page déjà validés sans demande explicite.

### Règle de préservation

Les règles graphiques guident les nouvelles créations et les modifications demandées. Elles ne constituent pas une autorisation de refondre automatiquement les composants déjà réalisés et validés.

Toute modification doit respecter l'identité ART KELLY, préserver les fonctionnalités existantes et rester limitée au périmètre demandé.
