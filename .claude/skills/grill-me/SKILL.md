---
name: grill-me
description: Interroger l'utilisateur sans relâche sur un plan, une page ou une décision (catalogue, prix, panier, commande WhatsApp, design) jusqu'à lever toutes les ambiguïtés. À utiliser quand l'utilisateur dit « grill me », « challenge-moi », « pose-moi des questions », ou avant de figer un plan flou.
---

# grill-me — challenger un plan jusqu'à ce qu'il tienne

Objectif : arriver à une compréhension partagée et sans trou, **avant** d'écrire du code.

## Méthode

1. Relire `CLAUDE.md` et `PLAN.md` (s'il existe) et lister mentalement les décisions encore ouvertes.
2. Parcourir l'arbre des décisions **branche par branche**, en résolvant d'abord celles dont les autres dépendent (ex. stack → structure des pages → données produits → panier → message WhatsApp).
3. **Une seule question à la fois.** Pour chaque question :
   - dire pourquoi elle compte (ce qu'elle débloque ou casse) ;
   - proposer **ta recommandation** et 1–2 alternatives réalistes ;
   - attendre la réponse avant la suivante.
4. Si la réponse se trouve dans le dépôt (fichiers, images, données), va la chercher au lieu de la demander.
5. Noter chaque décision prise dans `PLAN.md` (section « Décisions ») au fur et à mesure.
6. S'arrêter quand il ne reste plus de question dont la réponse changerait ce qu'on construit. Résumer alors les décisions en une liste courte.

## Sujets à creuser pour 4NOTHING

- Prix exact de chaque produit (20 000 / 25 000 / 55 000 / 75 000 F) et variantes de couleur.
- Tailles disponibles par produit, guide des tailles, pointures des claquettes.
- Numéro WhatsApp, format du message, infos client demandées (nom, quartier, ville, livraison/retrait).
- Livraison : zones, frais, délais — affichés ou négociés sur WhatsApp ?
- Devise ISO (XOF ou XAF), pays/ville ciblés pour le SEO local.
- Gestion des ruptures de stock et des produits sans packshot.
- Hébergement et nom de domaine (l'étiquette mentionne `www.4nothing.com`).

## À ne pas faire

- Poser 10 questions d'un coup.
- Accepter « on verra » sur une décision qui bloque la suite : proposer un défaut et le faire valider.
