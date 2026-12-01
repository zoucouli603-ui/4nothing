import { TAILLES_VETEMENTS, POINTURES_CLAQUETTES } from '../config';

export type Categorie = 't-shirts' | 'hauts' | 'bas' | 'ensembles' | 'claquettes';

export const CATEGORIES: { id: Categorie; nom: string }[] = [
  { id: 't-shirts', nom: 'T-shirts' },
  { id: 'hauts', nom: 'Polo shirts' },
  { id: 'bas', nom: 'Joggings' },
  { id: 'ensembles', nom: 'Pent coats' },
  { id: 'claquettes', nom: 'Claquettes' },
];

export type Variante = {
  id: string; // utilisé dans l'URL : ?couleur=noir
  couleur: string;
  hex: string;
  images: string[]; // noms de fichiers de src/assets/img (sans extension), la 1re = image principale
};

export type Produit = {
  slug: string;
  nom: string;
  categorie: Categorie;
  prix: number; // en F CFA (XOF)
  tailles: string[];
  libelleTaille: string;
  description: string;
  details: string[];
  variantes: Variante[];
  nouveau?: boolean;
};

export const PRODUITS: Produit[] = [
  {
    slug: 't-shirt-for-nothing',
    nom: 'T-shirt FOR NOTHING',
    categorie: 't-shirts',
    prix: 20000,
    tailles: TAILLES_VETEMENTS,
    libelleTaille: 'Taille',
    description:
      "Le T-shirt signature : coupe droite et ample, logo cœur « FOR NOTHING » brodé sur la poitrine. Huit couleurs, un seul état d'esprit.",
    details: ['Logo brodé poitrine', 'Coupe droite, légèrement oversize', 'Étiquette tissée 4NOTHING Fufalaki'],
    variantes: [
      { id: 'noir', couleur: 'Noir', hex: '#111111', images: ['tee-noir-packshot', 'graffiti-femme-tee-noir', 'detail-tee-noir-broderie', 'interieur-femme-tee-noir-sac', 'interieur-femme-tee-noir'] },
      { id: 'bordeaux', couleur: 'Bordeaux', hex: '#7A0F1C', images: ['tee-bordeaux-packshot', 'soir-duo-bordeaux-pied', 'soir-duo-bordeaux-contreplongee'] },
      { id: 'blanc', couleur: 'Blanc', hex: '#F4F4F2', images: ['tee-blanc-packshot'] },
      { id: 'vert', couleur: 'Vert bouteille', hex: '#0F4A2E', images: ['tee-vert-packshot'] },
      { id: 'marron', couleur: 'Marron', hex: '#7A4A2A', images: ['interieur-tee-marron-duo', 'detail-tee-marron-broderie', 'interieur-duo-marron-rose'] },
      { id: 'rose', couleur: 'Rose', hex: '#F2B8C6', images: ['interieur-duo-marron-rose', 'interieur-duo-cadre-flou'] },
      { id: 'bleu-ciel', couleur: 'Bleu ciel', hex: '#AFC8E4', images: ['soir-femme-bleu-ciel', 'soir-duo-bleus-applique'] },
      { id: 'bleu-roi', couleur: 'Bleu roi', hex: '#1F5FC9', images: ['graffiti-duo-bleus', 'soir-duo-bleus'] },
    ],
  },
  {
    slug: 'polo-shirt',
    nom: 'Polo shirt',
    categorie: 'hauts',
    prix: 25000,
    tailles: TAILLES_VETEMENTS,
    libelleTaille: 'Taille',
    description:
      'Chemise-veste légère à pressions, col classique et poches passepoilées. Le logo FOR NOTHING brodé côté cœur. Se porte ouverte sur un T-shirt ou fermée.',
    details: ['Fermeture à pressions', 'Poignets élastiqués', 'Logo brodé poitrine'],
    variantes: [
      { id: 'noir', couleur: 'Noir', hex: '#111111', images: ['polo-noir-packshot', 'polo-noir-femme-nuit', 'quad-polo-noir-assis', 'polo-noir-portrait-soleil', 'quad-polo-noir-jogging', 'graffiti-polo-noir-dos', 'graffiti-duo-noir-pied'] },
      { id: 'blanc', couleur: 'Blanc', hex: '#F4F4F2', images: ['quad-femme-polo-blanc', 'duo-loyalty-polo-blanc', 'portrait-femme-polo-blanc'] },
    ],
  },
  {
    slug: 'jogging',
    nom: 'Jogging bandes',
    categorie: 'bas',
    prix: 25000,
    tailles: TAILLES_VETEMENTS,
    libelleTaille: 'Taille',
    description: 'Jogging noir à double bande blanche, taille élastique avec cordon, logo FOR NOTHING brodé sur la cuisse.',
    details: ['Taille élastique + cordon', 'Double bande latérale', 'Logo brodé cuisse'],
    variantes: [{ id: 'noir', couleur: 'Noir', hex: '#111111', images: ['jogging-noir-packshot', 'quad-polo-noir-ouvert', 'quad-polo-noir-jogging'] }],
  },
  {
    slug: 'pent-coat-short',
    nom: 'Pent coat short',
    categorie: 'ensembles',
    prix: 55000,
    tailles: TAILLES_VETEMENTS,
    libelleTaille: 'Taille',
    description:
      "L'ensemble chemise manches courtes + short cargo. Deux poches poitrine, poche cargo, logo brodé sur la chemise et le short. Prix pour l'ensemble.",
    details: ['Chemise + short vendus ensemble', 'Poches poitrine et poche cargo', 'Logo brodé ×2'],
    variantes: [
      { id: 'beige', couleur: 'Beige', hex: '#C9B48E', images: ['pent-coat-short-beige-pied', 'pent-coat-short-beige-portrait', 'pent-coat-short-beige-casquette', 'pent-coat-short-beige-tapis', 'bateau-duo-pent-coats'] },
      { id: 'gris', couleur: 'Gris', hex: '#7D7D7B', images: ['pent-coat-short-gris-packshot'] },
    ],
  },
  {
    slug: 'pent-coat-long',
    nom: 'Pent coat long',
    categorie: 'ensembles',
    prix: 75000,
    tailles: TAILLES_VETEMENTS,
    libelleTaille: 'Taille',
    description:
      "L'ensemble veste zippée à grand col + pantalon long. Passepoil contrasté, zip doré, logo FOR NOTHING brodé sur la jambe. Prix pour l'ensemble.",
    details: ['Veste + pantalon vendus ensemble', 'Zip doré, passepoil blanc', 'Logo brodé jambe'],
    variantes: [{ id: 'beige', couleur: 'Beige', hex: '#E3D6BD', images: ['pent-coat-long-beige-packshot', 'bateau-duo-pent-coats'] }],
  },
  {
    slug: 'claquettes',
    nom: 'Claquettes FOR NOTHING',
    categorie: 'claquettes',
    prix: 25000,
    tailles: POINTURES_CLAQUETTES,
    libelleTaille: 'Pointure',
    description: 'Claquettes à bride imprimée du logo cœur FOR NOTHING, semelle noire moulée marquée 4NOTHING. En blanc / noir ou tout noir.',
    details: ['Bride logo FOR NOTHING', 'Semelle confort moulée', 'Pointures 40 à 45'],
    variantes: [
      { id: 'blanc-noir', couleur: 'Blanc / noir', hex: '#F4F4F2', images: ['claquettes-dessus', 'claquettes-cote'] },
      { id: 'noir', couleur: 'Noir', hex: '#111111', images: ['claquettes-noires-dessus'] },
    ],
  },
];

export const COULEURS = [...new Map(PRODUITS.flatMap((p) => p.variantes).map((v) => [v.id, v])).values()];

export function produit(slug: string): Produit {
  const p = PRODUITS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Produit inconnu : ${slug}`);
  return p;
}

/** Une carte catalogue par couleur : plus visuel et filtrable par couleur. */
export function cartesCatalogue() {
  return PRODUITS.flatMap((p) => p.variantes.map((v) => ({ produit: p, variante: v })));
}

export function urlProduit(p: Produit, v?: Variante) {
  return v && p.variantes.length > 1 ? `/produits/${p.slug}/?couleur=${v.id}` : `/produits/${p.slug}/`;
}
