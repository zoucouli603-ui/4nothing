---
name: anti-ui-slop
description: Relire et corriger une interface pour éliminer le « UI slop » (design générique d'IA) et garder l'identité streetwear sombre de 4NOTHING. À utiliser avant de livrer une page, après une grosse modif de CSS/HTML, ou quand l'utilisateur dit que ça fait « template », « générique », « IA ».
---

# anti-ui-slop — pas de design générique

4NOTHING est une marque streetwear : les **photos** et le **logo** portent l'identité. L'interface doit s'effacer, être nette, dense et assumée.

## Procédure

1. Ouvrir la page dans le navigateur, **d'abord à 375 px**, puis desktop. Faire une capture.
2. Passer la checklist ci-dessous ; pour chaque point qui échoue, corriger dans le code (pas juste le signaler).
3. Refaire une capture et comparer avant/après.

## Interdits (à supprimer si présents)

- Dégradés violet/bleu, néon, « aurora », mesh gradients, glassmorphism, blur décoratif.
- Emojis dans l'UI, icônes décoratives à côté de chaque titre, illustrations 3D génériques.
- Grille de 3 « feature cards » arrondies avec icône + titre + 2 lignes.
- Coins très arrondis partout (`rounded-2xl` systématique), ombres portées molles sur tout.
- Hero centré « titre + sous-titre + 2 boutons » sur fond uni, sans photo.
- Copy creuse : « Elevate your style », « Discover our collection », « Unleash », « Premium quality », « Welcome to… ».
- Faux avis, fausses notes ★★★★★, faux compteurs « Plus que 2 en stock ! », faux timers de promo.
- Lorem ipsum, images placeholder, photos de banque d'images.
- Texte gris clair sur fond gris (contraste < 4.5:1).
- Animations au scroll sur chaque bloc, parallaxe gratuite, curseur custom.

## Ce qu'on veut

- Fond noir/quasi-noir, blanc cassé, **une seule** couleur d'accent : le rouge du cœur. Bordeaux en secondaire.
- Photos grandes, recadrées avec intention (visages et logo brodé visibles), jamais déformées.
- Typo titres grasse/condensée, en capitales courtes ; texte courant sobre. 2 familles max.
- Hiérarchie claire : nom produit → prix en FCFA (`25 000 F`) → choix taille → bouton.
- Coins vifs ou très légèrement arrondis, bordures fines `1px` plutôt qu'ombres.
- Copy en français, courte, avec le vocabulaire de la marque (FOR NOTHING, Fufalaki).
- États visibles : taille sélectionnée, bouton désactivé, panier vide, focus clavier.
- Espacements réguliers (échelle 4/8 px), alignements nets, pas de vide « décoratif » géant sur mobile.

## Sortie

Liste courte : ce qui a été corrigé (fichier:ligne), et ce qui reste à décider par l'utilisateur.
