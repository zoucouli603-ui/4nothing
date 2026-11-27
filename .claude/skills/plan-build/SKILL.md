---
name: plan-build
description: Workflow plan → validation → construction par petits lots → vérification pour le site 4NOTHING. À utiliser avant de créer ou modifier une page, une section, le catalogue, le panier ou la commande WhatsApp, et quand l'utilisateur dit « plan », « construis », « build », « implémente ».
---

# plan-build — planifier, faire valider, construire, vérifier

## 1. Comprendre

- Relire `CLAUDE.md` et `PLAN.md`.
- Inspecter ce qui existe (fichiers, données produits, images concernées). Ne rien supposer qu'on peut vérifier.
- S'il reste une décision bloquante, la poser (ou utiliser `grill-me`). Une décision non bloquante : choisir un défaut raisonnable et l'annoncer.

## 2. Planifier

Écrire/mettre à jour `PLAN.md` avec, pour la tâche :
- **But** en une phrase, et ce qui est hors périmètre.
- **Fichiers** à créer/modifier.
- **Lots** de travail ordonnés, chacun livrable et vérifiable seul (ex. : données produits → carte produit → grille catalogue → filtres → fiche produit → panier → message WhatsApp).
- **Critères de fin** observables (« à 375 px, choisir M puis Ajouter met 1 article dans le panier et le total affiche 20 000 F »).

## 3. Faire valider

Présenter le plan **court** à l'utilisateur et **attendre son accord** avant d'écrire le site. Les petites corrections n'ont pas besoin de cette étape.

## 4. Construire par lots

- Un lot à la fois ; ne pas ouvrir le lot suivant tant que le précédent ne marche pas.
- Respecter `CLAUDE.md` (mobile-first, thème sombre, FCFA, taille obligatoire, WhatsApp).
- Pas de dépendance ajoutée sans raison claire.

## 5. Vérifier

- Lancer le site et le tester dans le navigateur **à 375 px puis desktop** : navigation, filtres, sélection de taille, panier (ajout, quantité, suppression, persistance après rechargement), lien WhatsApp (ouvrir l'URL générée et relire le texte décodé).
- Console sans erreur.
- Passer `anti-ui-slop` sur les pages touchées ; `seo-audit` avant une mise en ligne.
- Rapporter honnêtement : ce qui marche, ce qui n'a pas été vérifié, ce qui reste.
