# 4NOTHING — boutique streetwear en ligne

Site vitrine + e-commerce léger pour la marque **4NOTHING** (« FOR NOTHING »), ligne « Fufalaki ».
Pas de paiement en ligne : le client remplit un panier, puis **la commande part sur WhatsApp** sous forme de message pré-rempli.

> Stack : **Astro 7** (site statique), CSS maison, JS vanilla pour le panier. Plan et décisions : `PLAN.md`.

## Commandes

- `npm run dev` — serveur local (http://localhost:4321)
- `npm run build` — génère le site dans `dist/`
- `node scripts/seo-check.mjs` — après un build : vérifie title/description (« 4NOTHING Bamako », « streetwear Mali »), JSON-LD Product/Store (XOF, Bamako), h1, canonical, alt, sitemap et robots
- `npm run images` — recopie `assets/produits/` vers `src/assets/img/` (noms en slug) et régénère logo, favicon et image de partage

## Où est quoi

- `src/config.ts` — numéro WhatsApp, ville, devise, tailles, `formatPrix()`
- `src/data/products.ts` — produits et variantes de couleur ; `src/data/images.ts` — textes `alt` ; `src/data/lookbook.ts` — chapitres du lookbook
- `src/scripts/cart.ts` — panier (`localStorage`) et message WhatsApp
- `src/layouts/Layout.astro` — en-tête, pied de page, tiroir panier, balises SEO
- Articles vus en shooting mais **pas encore en vente** (pas de prix) : quart-zip crème, sweat noir, sac clouté, ensemble gris chiné, casquettes brodées, haut noir imprimé « Loyalty is an action », claquettes noires.
- Contact : Instagram [@4nothing.ml](https://www.instagram.com/4nothing.ml), e-mail waguecheck@yahoo.fr, boutique ACI 2000, Rue 286 / Rue 311, Bamako (carte : `src/components/StoreMap.astro`, adresse dans `src/config.ts`).
- Slogan : « FUFALAKI TO THE WORLD » / « FROM MALI TO THE WORLD » (hero de l'accueil, animation désactivée si `prefers-reduced-motion`).
- Preuve de paiement : WhatsApp ne permet pas de joindre une image via un lien `wa.me`. Le panier affiche un aperçu, ajoute une mention dans le message, et propose le partage natif (image + texte) quand le téléphone le permet.

## Identité de marque

- **Nom** : 4NOTHING (écrit en un mot, chiffre 4). Lettrage secondaire : « FOR NOTHING ».
- **Logo** : cœur rouge (pointe vers le haut, légèrement penché) avec un **« $ »** au centre, entouré du lettrage circulaire **« FOR NOTHING »**, et une **double arabesque** (trait calligraphique) sur la droite. Le « O » de NOTHING porte souvent un petit trait en dessous (« Nº »). Fichier : `assets/produits/3ffcda97-7ace-4df2-9828-c7910fecc0dd.JPG.jpeg` (blanc + cœur bordeaux sur fond noir, JPEG — pas de version vectorielle pour l'instant).
- **Étiquettes** : tissage blanc « 4NOTHING / Fufalaki » (Fufalaki en script rouge). Claquettes : bloc « 4NOTHING » en italique dans un parallélogramme.
- **Ton** : streetwear urbain, africain, assumé. Phrases courtes, pas de jargon marketing anglo-saxon creux.

## Direction visuelle

- **Thème sombre** par défaut : fond quasi-noir (`#0B0B0B` / `#111`), texte blanc cassé (`#F2EFEA`), **rouge cœur** (`#C8102E` environ, à caler sur le logo) comme unique couleur d'accent, **bordeaux** (`#5A0A12`) pour les surfaces secondaires.
- Typo : une grotesque grasse/condensée pour les titres (esprit étiquette 4NOTHING), une sans-serif lisible pour le texte. Pas d'Inter/Roboto par défaut sans raison.
- Les **photos font le design** : grands visuels plein cadre, peu de décor (pas de dégradés, glassmorphism, emojis, icônes décoratives). Voir le skill `anti-ui-slop`.
- **Mobile-first** strict : concevoir à 360–414 px d'abord, puis élargir. Cibles tactiles ≥ 44 px. Le bouton panier/WhatsApp reste accessible au pouce.
- Toutes les photos de shooting sont en **portrait** (~854×1280, compressées WhatsApp) : les exploiter en portrait sur mobile, en split ou en grille sur desktop. Ne pas les étirer en bannières paysage.

## Commerce

- **Marché** : **Bamako, Mali**. Devise franc CFA BCEAO, code ISO **`XOF`**, affiché `20 000 F` (espace insécable comme séparateur de milliers, « F » après). Jamais de décimales.
- **Prix (validés)** :
  | Produit | Prix |
  |---|---|
  | T-shirt | 20 000 F |
  | Jogging | 25 000 F |
  | Polo shirt | 25 000 F |
  | Claquettes | 25 000 F |
  | Pent coat short (ensemble chemise + short) | 55 000 F |
  | Pent coat long (ensemble veste + pantalon long) | 75 000 F |
- **Catalogue filtrable** : par catégorie (T-shirts, Hauts, Vestes, Bas, Ensembles, Accessoires, Claquettes), couleur, prix. Filtres utilisables au pouce (chips/bottom-sheet), état reflété dans l'URL.
- **Taille obligatoire** avant ajout au panier : **S, M, L, XL, XXL** pour les vêtements ; pointures **40, 41, 42, 43, 44, 45** pour les claquettes. Bouton « Ajouter » désactivé tant qu'aucune taille n'est choisie.
- **Panier** : stocké côté client (`localStorage`), quantité modifiable, total en FCFA, persistance entre pages.
- **Commande WhatsApp** : lien `https://wa.me/<NUMERO>?text=<message encodé>` avec, pour chaque ligne, nom + couleur + taille + quantité + prix, puis le total, et nom/quartier du client si saisis. Numéro WhatsApp : **+223 70 15 56 15** → `https://wa.me/22370155615` (le définir dans un seul fichier de config).
- Pas de compte client, pas de paiement en ligne, pas de backend.

## Données et assets

- Les produits vivent dans **un seul fichier de données** (ex. `src/data/products.*`) : `slug`, `nom`, `categorie`, `prix`, `couleurs`, `tailles`, `images` (packshot + photos portées), `description`, `stock` optionnel.
- `assets/produits/` contient les originaux aux noms WhatsApp. Ne pas les référencer tels quels dans le site : les copier/renommer en slugs (`tee-noir-packshot.jpg`, `lookbook-graffiti-duo-01.jpg`…) et générer des versions optimisées (WebP/AVIF, plusieurs largeurs). Garder les originaux intacts.
- Doublons exacts connus : `1.12.09 PM (2)` = `1.12.11 PM (3)` ; `1.12.16 PM (3)` = `1.12.16 PM (4)`.
- Chaque image a un `alt` descriptif en français (produit, couleur, contexte).

## Conventions de travail

- Langue du site, du code commenté et des échanges : **français**.
- Avant toute grosse étape : utiliser le skill `plan-build` (plan → validation → construction par petits lots → vérification dans le navigateur, mobile d'abord).
- Pour challenger une décision floue : skill `grill-me`.
- Avant de livrer une page : skill `anti-ui-slop`, puis `seo-audit`.
- Ne pas inventer de faux avis clients, faux compteurs de stock, fausses promos ou fausses urgences.
- Performance : viser un chargement rapide en 3G/4G (images lazy-load, pas de framework lourd inutile, polices limitées).

## Déploiement

Vercel, site statique (`vercel.json`, Node 24.x). Domaine principal `https://www.4nothingml.com`, `4nothingml.com` redirige vers www. Procédure complète : `DEPLOIEMENT.md`.
