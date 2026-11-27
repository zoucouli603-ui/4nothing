---
name: seo-audit
description: Auditer et corriger le SEO technique, on-page et local du site e-commerce 4NOTHING (balises, données structurées Product en FCFA, images, performance mobile, partage WhatsApp/Instagram). À utiliser avant une mise en ligne, après ajout de pages/produits, ou quand l'utilisateur parle de SEO, Google, référencement, aperçu de lien.
---

# seo-audit — référencement de la boutique 4NOTHING

## Procédure

1. Lister toutes les pages générées (accueil, catalogue, chaque fiche produit, lookbook, à propos/contact).
2. Pour chaque page, passer la checklist. Corriger directement ce qui est corrigeable ; lister le reste.
3. Rendre un tableau court : page · problème · gravité (bloquant / important / mineur) · corrigé ?

## Checklist par page

- `<html lang="fr">`, `<meta charset>`, `<meta name="viewport">`.
- `<title>` unique, ≤ 60 caractères, format `Nom produit – 4NOTHING` ; accueil : `4NOTHING – Streetwear FOR NOTHING`.
- `<meta name="description">` unique, 120–155 caractères, en français, avec le prix pour une fiche produit.
- Un seul `<h1>`, hiérarchie `h2/h3` logique.
- URL lisible en slug (`/produits/tee-bordeaux`), `<link rel="canonical">`. Les filtres du catalogue ne doivent pas créer de pages dupliquées indexables (canonical vers `/catalogue`).
- **Open Graph + Twitter Card** : `og:title`, `og:description`, `og:image` (≥ 1200 px de large si possible, sinon la meilleure photo dispo), `og:url`, `og:type`. Crucial : les liens seront partagés sur **WhatsApp et Instagram**. Vérifier l'aperçu.
- Favicon + `apple-touch-icon` dérivés du logo cœur.

## Fiches produit

- JSON-LD `Product` avec `name`, `image`, `description`, `brand: 4NOTHING`, `offers` (`price` en nombre sans espace, `priceCurrency: "XOF"` (Mali), `availability`).
- Pas de `aggregateRating`/`review` inventés.
- `BreadcrumbList` (Accueil › Catalogue › Produit).

## Site

- JSON-LD `Organization` (nom, logo, liens Instagram/TikTok/WhatsApp quand fournis) sur l'accueil.
- `ClothingStore` avec `addressLocality: Bamako`, `addressCountry: ML`, téléphone `+22370155615`.
- `sitemap.xml` avec toutes les pages produit, `robots.txt` qui le référence.
- Page 404 utile (lien vers le catalogue).

## Images & performance

- Chaque `<img>` a un `alt` descriptif en français (« T-shirt bordeaux 4NOTHING, logo brodé noir, porté en duo »).
- Noms de fichiers en slug, pas « WhatsApp Image… ».
- WebP/AVIF + `srcset`/`sizes`, `width`/`height` renseignés (pas de CLS), `loading="lazy"` sauf l'image hero (`fetchpriority="high"`).
- Mesurer avec Lighthouse en mode mobile : viser LCP < 2,5 s, CLS < 0,1. Signaler les images les plus lourdes.

## Contenu

- Texte réel sur l'accueil et le catalogue (qui est 4NOTHING, ville/pays, comment commander via WhatsApp, livraison) — pas seulement des images.
- Mots-clés naturels : streetwear, t-shirt brodé, ensemble, claquettes, ville/pays ciblés.
