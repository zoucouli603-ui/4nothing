# PLAN — site 4NOTHING (à valider)

Les noms d'images sont abrégés : `09(1)` = `WhatsApp Image 2026-11-27 at 1.12.09 PM (1).jpeg`, `09` = `… 1.12.09 PM.jpeg`, etc. `LOGO` = `3ffcda97-….JPG.jpeg`.

## 1. Inventaire des 34 images

### Logo (1)
| Fichier | Contenu | Usage |
|---|---|---|
| LOGO | Cœur bordeaux « $ » + « FOR NOTHING » circulaire + arabesque, blanc sur noir | Header, favicon, écran de chargement, og:image par défaut. À vectoriser en SVG (recommandé). |

### Packshots fond blanc (11, dont 1 doublon)
| Fichier | Produit | Prix proposé* |
|---|---|---|
| 11(1) | T-shirt noir, logo blanc + cœur rouge | 20 000 F |
| 09(2) = 11(3) | T-shirt blanc, logo noir + cœur rouge | 20 000 F |
| 11(2) | T-shirt bordeaux, logo brodé noir ton-sur-ton | 20 000 F |
| 11 | T-shirt vert bouteille, logo jaune + cœur rouge | 20 000 F |
| 09(1) | Claquettes blanc/noir (vue de côté) | 25 000 F |
| 11(4) | Claquettes blanc/noir (vue de dessus) — 2e photo du même produit | — |
| 10(1) | Pantalon jogging noir à bandes blanches | 25 000 F |
| 10 | Coach jacket noire à pressions, logo brodé | 55 000 F |
| 09 | Ensemble zippé beige (veste col + pantalon) | 75 000 F |
| 12(1) | Ensemble chemise manches courtes + short cargo gris | 75 000 F |

\* Hypothèse à confirmer — je n'ai que la grille 20 000 / 25 000 / 55 000 / 75 000 F.

### Photos de shooting (22, dont 1 doublon)
Trois décors : **A. Intérieur plantes/bambou** (lumière chaude), **B. Applique murale** (ambiance soir, peau dorée), **C. Mur graffiti** (street, extérieur), + **D. extras**.

| Fichier | Décor | Ce qu'on voit | Rôle |
|---|---|---|---|
| 13 | C | Homme quart-zip crème + cargo camo, ajuste sa casquette, 2 personnes floues derrière | **HERO principal** (mobile portrait parfait) |
| 17(3) | D | Homme ensemble chemise+short beige, tapis logo 4NOTHING au sol | **HERO alternatif** / bannière « Ensembles » |
| 15(2) | C | Duo noir : sweat col rond + coach jacket + sac clouté | Lookbook, section « Vestes » |
| 15(3) | C | Même duo en pied | Lookbook |
| 15 | C | Femme T-shirt noir, en pied devant graffiti | Lookbook / fiche tee noir |
| 17(1) | C | Duo bleu roi / bleu ciel + sac | Lookbook / fiches tees bleus |
| 13(1) | A | Duo tee marron / tee rose, plantes | Lookbook / fiches marron & rose |
| 13(2) | A | Même duo, homme au premier plan | Fiche tee marron |
| 16(1) | A | Duo marron/rose cadré à travers un trou flou | **Ambiance** (bandeau éditorial) |
| 16 | A | Détail tee marron brodé, escalier | **Détail broderie** (section « Qualité ») |
| 14(2) | A | Trio dans l'escalier (tees noirs, quart-zip, sac) | **Ambiance / À propos** (« le crew ») |
| 14(3) | A | Femme tee noir, contre-plongée, contre-jour | Lookbook |
| 12 | A | Gros plan sac noir brodé + mains | **Détail** / fiche sac |
| 13(3) | B | Duo bleu ciel / bleu roi sous l'applique | Lookbook |
| 15(1) | B | Variante duo bleus | Fiche tee bleu roi |
| 14(1) | B | Femme tee bleu ciel, applique | Fiche tee bleu ciel |
| 14 | B | Variante très proche de 14(1) | Réserve (doublon visuel) |
| 16(3) = 16(4) | B | Duo T-shirts bordeaux en pied | Fiche tee bordeaux (porté) |
| 17 | B | Variante duo bordeaux | Lookbook |
| 16(2) | B | Duo bordeaux, contre-plongée serrée | **Ambiance** (bandeau) |
| 17(2) | D | Duo ensemble gris chiné tee + jogging, mur briques | Fiche « Ensemble jogging gris » |

**Produits vus en shooting mais sans packshot** : tee marron, tee rose, tee bleu ciel, tee bleu roi, quart-zip crème, sweat noir col rond, sac polochon noir clouté, ensemble gris chiné (tee + jogging), ensemble chemise+short **beige** (le packshot est gris). → Fiches possibles avec les photos portées comme image principale.

**Limite technique** : tout est compressé par WhatsApp (~854 px de large). Suffisant en mobile, un peu juste en plein écran desktop → sur desktop, hero en split (photo portrait + texte) plutôt qu'en pleine largeur. Si tu as les originaux du photographe, ce sera nettement mieux.

## 2. Pages et sections

1. **Accueil** `/`
   - Header fixe : logo, lien Catalogue, icône panier avec compteur.
   - **Hero** : photo 13 plein écran en mobile, titre « FOR NOTHING », bouton « Voir la collection ».
   - **Catégories** en bandes photo : T-shirts · Vestes & hauts · Ensembles · Accessoires (sac, claquettes).
   - **Nouveautés / best-sellers** : 4–6 cartes produit (packshot, survol/2e image = porté).
   - **Bandeau ambiance** : 16(1) ou 16(2), une phrase de marque.
   - **Lookbook (aperçu)** : 3 photos graffiti → lien page Lookbook.
   - **Comment commander** : 3 étapes (Choisis ta taille → Panier → Envoie sur WhatsApp) + livraison.
   - Footer : WhatsApp, Instagram/TikTok, zones de livraison.
2. **Catalogue** `/catalogue` : grille 2 colonnes en mobile, 3–4 en desktop ; filtres en chips (catégorie) + bottom-sheet (couleur, prix, taille) ; tri prix ; filtres dans l'URL.
3. **Fiche produit** `/produits/<slug>` : galerie swipe (packshot + photos portées), nom, prix FCFA, **pastilles couleur** (bascule de variante), **sélecteur de taille obligatoire** + guide des tailles, quantité, « Ajouter au panier », et raccourci « Commander direct sur WhatsApp » (ce seul article). Produits associés.
4. **Panier** : tiroir latéral (drawer) accessible partout + page `/panier` en secours. Lignes modifiables, total, champs optionnels (nom, quartier/ville, remarque), bouton **« Commander sur WhatsApp »**.
5. **Lookbook** `/lookbook` : les 3 décors en chapitres (Graffiti · Intérieur · Soir), chaque photo cliquable vers les produits portés (« Shop the look »).
6. **À propos / Contact** `/a-propos` : histoire FOR NOTHING / Fufalaki, photo 14(2), WhatsApp, réseaux, FAQ livraison/échanges/tailles.

## 3. Catalogue, panier, WhatsApp — structure

**Données** (`src/data/products.json` ou `.ts`) — un produit = un modèle, avec ses variantes de couleur :
```json
{
  "slug": "tee-logo-coeur",
  "nom": "T-shirt FOR NOTHING",
  "categorie": "t-shirts",
  "prix": 20000,
  "tailles": ["S","M","L","XL","XXL"],
  "variantes": [
    { "couleur": "Noir", "hex": "#111", "images": ["tee-noir-packshot", "lookbook-graffiti-femme-noir"] },
    { "couleur": "Bordeaux", "hex": "#7a0f1c", "images": ["tee-bordeaux-packshot", "duo-bordeaux-pied"] }
  ],
  "description": "Coton épais, logo brodé…",
  "nouveau": true
}
```
Question ouverte : un seul « T-shirt FOR NOTHING » avec 8 couleurs, ou un produit par couleur ? (je recommande **un modèle + variantes** : catalogue plus lisible, filtre couleur toujours possible).

**Panier** (`localStorage`, clé `4nothing-cart`) : `[{ slug, couleur, taille, qte, prix }]`. Une même combinaison slug+couleur+taille s'incrémente. Compteur dans le header.

**Message WhatsApp** (généré puis `encodeURIComponent`, lien `https://wa.me/<NUMERO>?text=…`) :
```
Salut 4NOTHING ! Je veux commander :
• T-shirt FOR NOTHING – Noir – L ×1 = 20 000 F
• Coach jacket – Noir – M ×1 = 55 000 F
Total : 75 000 F
Nom : …
Quartier / ville : …
```

## 4. Stack proposée

**Astro (site statique) + CSS maison + un petit script JS pour le panier.** Une vraie page HTML par produit (bon pour Google et pour les aperçus de liens WhatsApp), quasi zéro JavaScript, optimisation automatique des images (WebP + tailles multiples), hébergement gratuit (Vercel/Netlify).
Alternative si tu veux zéro outil : HTML/CSS/JS pur — plus simple à ouvrir, mais SEO et images à gérer à la main.

## 5. Ordre de construction (après validation)

1. Copier/renommer/optimiser les images ; logo en SVG.
2. Fichier produits + config (numéro WhatsApp, devise).
3. Layout sombre + header/footer + tiroir panier.
4. Catalogue + filtres → fiche produit + taille → panier → message WhatsApp.
5. Accueil, Lookbook, À propos.
6. Passes `anti-ui-slop` et `seo-audit`, test mobile 375 px.

## 6. Décisions à prendre

- [x] Prix, numéro WhatsApp, pays/ville, tailles (voir « Décisions »)
- [x] Polo shirt = coach jacket noire
- [x] Quart-zip, sweat noir, sac, ensemble gris : pas en vente pour l'instant (lookbook uniquement)
- [x] Stack : Astro
- [ ] Modèle + variantes de couleur, ou un produit par couleur
- [ ] Stack : Astro (recommandé) ou HTML pur
- [ ] Hero : photo 13 (graffiti) ou 17(3) (ensemble beige + tapis)

## Décisions

- 2026-11-27 — Prix : T-shirt 20 000 F · Jogging 25 000 F · Polo shirt 25 000 F · Claquettes 25 000 F · Pent coat short 55 000 F · Pent coat long 75 000 F.
- 2026-11-27 — WhatsApp de commande : +223 70 15 56 15 (`wa.me/22370155615`).
- 2026-11-27 — Marché : Bamako, Mali → devise `XOF`, SEO local Bamako.
- 2026-11-27 — Tailles : S à XXL (vêtements), 40 à 45 (claquettes).
- Correspondance photos supposée : Pent coat short = ensemble chemise + short (gris `12(1)`, beige `17(3)`) ; Pent coat long = ensemble zippé beige `09`.
- 2026-11-27 — Polo shirt blanc confirmé à 25 000 F (même modèle que le noir).
