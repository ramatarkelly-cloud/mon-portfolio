# REGLES_DESIGN.md

## 1. Identité et ambiance
- Nom du portfolio : ART KELLY (signature de marque). Nom réel : Ramata Kelly, affiché dans le Hero et dans À propos.
- Public visé : recruteurs (Chef de Projet, Marketing et Communication) en priorité, puis clients et partenaires de mon agence créative.
- 3 mots qui décrivent l'ambiance : professionnel, énergique, élégant.
- Inspirations (3 sites que j'aime et pourquoi) : [À REMPLIR PAR RAMATA]
- Ce que je ne veux surtout pas : trop chargé, orange en grandes zones ou en petit texte, aspect template générique.

## 2. Couleurs (codes hexadécimaux)
- Couleur principale : #113596 (bleu du logo)
- Couleur secondaire : #F76706 (orange du logo)
- Couleur d'accent (boutons, liens) : boutons principaux en #113596 avec texte blanc. Liens en #113596. Un seul bouton orange par page maximum (#F76706 avec texte #0B1530).
- Fond clair : #FFFFFF (sections alternées : #F4F6FB)
- Fond sombre : #0B1530
- Texte principal : #0B1530
- Texte secondaire : #5B6477
- Couleurs d'état : succès #1B7F3B, erreur #C62828, avertissement #8A5A00
- Règle de contraste : le texte doit rester lisible sur chaque fond. L'orange n'est jamais utilisé en texte sur fond blanc, ni en fond avec du texte blanc. Il sert aux traits, icônes, soulignements, badges et survols. Sur fond sombre, il peut servir en texte.

## 3. Typographie
- Police des titres : Montserrat (la même que le logo)
- Police du texte : Inter
- Tailles (mobile / ordinateur) : titre 1 : 32 px / 48 px, titre 2 : 26 px / 36 px, titre 3 : 20 px / 24 px, texte : 16 px, petit texte : 14 px (jamais en dessous)
- Graisses autorisées : 400 et 500 pour le texte, 600 et 700 pour les titres
- Hauteur de ligne : 1,2 pour les titres, 1,6 pour le texte. Longueur maximale d'une ligne : 70 caractères environ.

## 4. Espacements et grille
- Unité d'espacement de base : 8 px (tous les espaces sont des multiples de 8)
- Largeur maximale du contenu : 1200 px, centré
- Marges et espaces entre sections : marges latérales 16 px sur mobile et 32 px sur ordinateur, espace entre sections 64 px sur mobile et 96 px sur ordinateur
- Grille : 1 colonne sur mobile, 2 sur tablette, 3 sur ordinateur
- Points de rupture réactifs : 640 px, 768 px, 1024 px, 1280 px (valeurs standard de Tailwind)

## 5. Composants
- Bouton principal : fond #113596, texte blanc, coins arrondis 8 px, hauteur 48 px. Survol : bleu à 90 % d'opacité. Clic : réduction à 98 %. Désactivé : 50 % d'opacité, curseur interdit.
- Bouton secondaire : contour bleu 2 px, texte bleu, fond transparent. Survol : fond #F4F6FB.
- Bouton texte : lien bleu souligné.
- Bouton orange : un seul par page maximum, fond #F76706, texte #0B1530.
- Focus clavier : contour bleu 2 px avec décalage de 2 px (orange sur fond sombre).
- Cartes de projet : fond blanc, coins arrondis 12 px, ombre légère, image 16:9 en haut, puis titre, description courte (2 lignes), technologies en badges, liens démo et code. Survol : légère élévation.
- Formulaires : étiquette toujours au-dessus du champ, champs de 48 px, bordure #5B6477, bordure bleue 2 px au focus. Erreur : rouge #C62828 + message écrit + icône (jamais la couleur seule). Les messages d'erreur n'exposent aucune information technique.
- Navigation : barre fixe en haut avec le logo à gauche. Sur mobile, menu burger qui ouvre un panneau.
- Pied de page : fond #0B1530, texte blanc, liens réseaux, mention © 2026 Ramata Kelly (ART KELLY).

## 6. Images et icônes
- Style des images : vraies photos, cadrage propre et cohérent, pas d'illustrations génériques de banque d'images
- Rapport largeur/hauteur des images de projet : 16:9. Photo du Hero : portrait 4:5.
- Bibliothèque d'icônes unique : Lucide
- Textes alternatifs obligatoires sur chaque image

## 7. Animations et interactions
- Animations autorisées : apparition douce (fondu + glissement de 16 px) et effets de survol sur boutons et cartes
- Durée maximale : 400 ms
- Interdits : parallax, animations en boucle, carrousels automatiques
- Respect de la préférence "réduire les animations" : toutes les animations sont désactivées dans ce cas

## 8. Accessibilité et performance
- Contraste minimal à respecter : 4,5 pour le texte normal, 3 pour les grands textes et les composants
- Navigation complète au clavier et focus visible
- Poids maximal d'une image : 2 Mo à l'envoi dans l'Admin, images servies en WebP optimisées (objectif moins de 300 Ko)
- Score Lighthouse minimal visé : 90 en accessibilité et en bonnes pratiques, 80 en performance

## 9. Ton éditorial
- Langue(s) du site : français (version anglaise en bonus seulement)
- Ton des textes : professionnel mais chaleureux, direct, phrases courtes
- Personne utilisée : je

## 10. Interdits
L'IA n'a PAS le droit de :
- utiliser une couleur hors de la palette de la section 2, ni une couleur écrite en dur dans le code (toujours passer par les variables Tailwind)
- utiliser une autre police que Montserrat et Inter
- mettre de l'orange en texte sur fond blanc, ni du texte blanc sur un fond orange
- utiliser du texte sous 14 px
- utiliser une autre bibliothèque d'icônes que Lucide
- ajouter une animation qui n'est pas prévue en section 7
- publier une image sans texte alternatif
- utiliser des valeurs d'espacement en dehors des multiples de 8 px
- créer un composant sans respecter les sections 5 à 8
- modifier un module que je n'ai pas demandé de toucher
- laisser du faux texte (lorem ipsum) ou des contenus fictifs dans la version finale
