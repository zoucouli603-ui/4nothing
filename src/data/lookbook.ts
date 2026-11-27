// Chapitres du lookbook : chaque photo renvoie vers les articles portés (« Shop the look »).
export type Look = { image: string; portes: { slug: string; variante: string }[] };
export type Chapitre = { id: string; titre: string; texte: string; looks: Look[] };

const tee = (variante: string) => ({ slug: 't-shirt-for-nothing', variante });
const polo = (variante: string) => ({ slug: 'polo-shirt', variante });
const jogging = { slug: 'jogging', variante: 'noir' };
const shortBeige = { slug: 'pent-coat-short', variante: 'beige' };
const longBeige = { slug: 'pent-coat-long', variante: 'beige' };

export const LOOKBOOK: Chapitre[] = [
  {
    id: 'grand-air',
    titre: 'Grand air',
    texte: 'Quad, palmiers et bord de l’eau. Le polo shirt, le jogging et les pent coats beiges.',
    looks: [
      { image: 'quad-polo-noir-jogging', portes: [polo('noir'), jogging] },
      { image: 'quad-polo-noir-assis', portes: [polo('noir'), jogging] },
      { image: 'quad-femme-polo-blanc', portes: [polo('blanc'), jogging] },
      { image: 'duo-loyalty-polo-blanc', portes: [polo('blanc'), jogging] },
      { image: 'quad-polo-noir-ouvert', portes: [polo('noir'), jogging] },
      { image: 'quad-dos-loyalty', portes: [jogging] },
      { image: 'pent-coat-short-beige-pied', portes: [shortBeige] },
      { image: 'pent-coat-short-beige-portrait', portes: [shortBeige] },
      { image: 'bateau-duo-pent-coats', portes: [shortBeige, longBeige] },
      { image: 'pent-coat-short-beige-casquette', portes: [shortBeige] },
      { image: 'portrait-femme-polo-blanc', portes: [polo('blanc')] },
    ],
  },
  {
    id: 'graffiti',
    titre: 'Graffiti',
    texte: 'Dehors, contre le mur. Le noir, le bleu et le cœur rouge.',
    looks: [
      { image: 'hero-graffiti-quartzip', portes: [] },
      { image: 'graffiti-duo-noir-buste-hd', portes: [polo('noir')] },
      { image: 'graffiti-femme-tee-noir', portes: [tee('noir')] },
      { image: 'graffiti-duo-bleus', portes: [tee('bleu-roi'), tee('bleu-ciel')] },
      { image: 'graffiti-polo-noir-dos', portes: [polo('noir')] },
      { image: 'graffiti-duo-noir-pied', portes: [polo('noir')] },
    ],
  },
  {
    id: 'interieur',
    titre: 'Intérieur',
    texte: 'Lumière du jour, plantes et escaliers. Les couleurs chaudes.',
    looks: [
      { image: 'interieur-duo-marron-rose', portes: [tee('marron'), tee('rose')] },
      { image: 'interieur-femme-tee-noir-sac', portes: [tee('noir')] },
      { image: 'interieur-femme-tee-noir', portes: [tee('noir')] },
      { image: 'interieur-duo-cadre-flou', portes: [tee('marron'), tee('rose')] },
      { image: 'interieur-trio-escalier', portes: [tee('noir')] },
      { image: 'detail-tee-marron-broderie', portes: [tee('marron')] },
      { image: 'detail-tee-noir-broderie', portes: [tee('noir')] },
    ],
  },
  {
    id: 'soir',
    titre: 'Le soir',
    texte: "Sous l'applique. Bordeaux et bleu ciel.",
    looks: [
      { image: 'soir-duo-bordeaux-pied', portes: [tee('bordeaux')] },
      { image: 'soir-femme-bleu-ciel', portes: [tee('bleu-ciel')] },
      { image: 'soir-duo-bordeaux-contreplongee', portes: [tee('bordeaux')] },
      { image: 'soir-duo-bleus-applique', portes: [tee('bleu-ciel'), tee('bleu-roi')] },
      { image: 'pent-coat-short-beige-tapis', portes: [shortBeige] },
    ],
  },
];
