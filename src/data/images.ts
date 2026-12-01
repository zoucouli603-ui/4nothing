import type { ImageMetadata } from 'astro';

const fichiers = import.meta.glob<ImageMetadata>('../assets/img/*.{jpg,png}', {
  eager: true,
  import: 'default',
});

export type Photo = { src: ImageMetadata; alt: string; packshot: boolean };

/** Texte alternatif de chaque image (SEO + accessibilité). */
const ALT: Record<string, string> = {
  'tee-noir-packshot': 'T-shirt noir 4NOTHING, logo FOR NOTHING blanc et cœur rouge brodés',
  'tee-blanc-packshot': 'T-shirt blanc 4NOTHING, logo FOR NOTHING noir et cœur rouge',
  'tee-bordeaux-packshot': 'T-shirt bordeaux 4NOTHING, logo brodé noir ton sur ton',
  'tee-vert-packshot': 'T-shirt vert bouteille 4NOTHING, logo jaune et cœur rouge',
  'claquettes-cote': 'Claquettes 4NOTHING blanches et noires, logo cœur sur la bride',
  'claquettes-dessus': 'Claquettes 4NOTHING vues de dessus, semelle noire marquée 4NOTHING',
  'claquettes-noires-dessus': 'Claquettes noires 4NOTHING vues de dessus, logo cœur rouge FOR NOTHING sur la bride',
  'jogging-noir-packshot': 'Jogging noir 4NOTHING à bandes blanches, logo brodé sur la cuisse',
  'polo-noir-packshot': 'Polo shirt noir 4NOTHING à pressions, logo brodé sur la poitrine',
  'pent-coat-long-beige-packshot': 'Pent coat long beige 4NOTHING : veste zippée et pantalon, logo brodé',
  'pent-coat-short-gris-packshot': 'Pent coat short gris 4NOTHING : chemise manches courtes et short cargo',
  'hero-graffiti-quartzip': 'Homme en haut crème 4NOTHING et cargo camouflage devant un mur graffiti',
  'pent-coat-short-beige-tapis': 'Homme en pent coat short beige 4NOTHING devant un tapis au logo FOR NOTHING',
  'graffiti-duo-noir-buste': 'Duo en tenues noires 4NOTHING et polo shirt noir devant un graffiti',
  'graffiti-duo-noir-pied': 'Duo en noir 4NOTHING en pied devant un mur graffiti, sac brodé',
  'graffiti-femme-tee-noir': 'Femme en T-shirt noir 4NOTHING devant un mur graffiti jaune et rouge',
  'graffiti-duo-bleus': 'Duo en T-shirts bleu roi et bleu ciel 4NOTHING devant un graffiti',
  'interieur-duo-marron-rose': 'Duo en T-shirts marron et rose 4NOTHING au milieu des plantes',
  'interieur-tee-marron-duo': 'Homme en T-shirt marron 4NOTHING, femme en rose derrière',
  'interieur-duo-cadre-flou': 'Duo en T-shirts marron et rose 4NOTHING vus à travers un cadre flou',
  'detail-tee-marron-broderie': 'Détail de la broderie FOR NOTHING sur un T-shirt marron',
  'interieur-trio-escalier': 'Trio 4NOTHING dans un escalier, T-shirts noirs et sac brodé',
  'interieur-femme-tee-noir': 'Femme en T-shirt noir 4NOTHING en contre-plongée, lumière du jour',
  'detail-sac-brode': 'Gros plan du logo FOR NOTHING brodé sur un sac noir',
  'soir-duo-bleus-applique': 'Duo en T-shirts bleu ciel et bleu roi 4NOTHING sous une applique',
  'soir-duo-bleus': 'Duo en T-shirts bleu ciel et bleu roi 4NOTHING contre un mur clair',
  'soir-femme-bleu-ciel': 'Femme en T-shirt bleu ciel 4NOTHING sous une lumière chaude',
  'soir-duo-bordeaux-pied': 'Duo en T-shirts bordeaux 4NOTHING en pied',
  'soir-duo-bordeaux': 'Duo en T-shirts bordeaux 4NOTHING, logo brodé noir',
  'soir-duo-bordeaux-contreplongee': 'Duo en T-shirts bordeaux 4NOTHING vu en contre-plongée',
  'ensemble-gris-chine-duo': 'Duo en ensemble gris chiné 4NOTHING devant un mur en pierre',
  'quad-polo-noir-jogging': 'Homme en polo shirt noir et jogging 4NOTHING sur un quad, mur blanc et palmiers',
  'quad-polo-noir-assis': 'Homme en polo shirt noir 4NOTHING assis sur un quad, vu de face',
  'quad-polo-noir-ouvert': 'Homme en polo shirt noir ouvert et jogging à bandes 4NOTHING sur un quad',
  'pent-coat-short-beige-pied': 'Homme en pent coat short beige 4NOTHING en pied, claquettes et chaussettes rayées',
  'pent-coat-short-beige-portrait': 'Portrait en chemise beige 4NOTHING et casquette brodée, lumière de fin de journée',
  'pent-coat-short-beige-casquette': 'Homme en chemise beige 4NOTHING et casquette FOR NOTHING bordeaux',
  'graffiti-polo-noir-dos': 'Femme de dos, polo shirt noir 4NOTHING sur l’épaule, devant un graffiti',
  'detail-tee-noir-broderie': 'Gros plan de la broderie FOR NOTHING sur un T-shirt noir',
  'interieur-femme-tee-noir-sac': 'Femme en T-shirt noir 4NOTHING avec un sac brodé FOR NOTHING',
  'graffiti-duo-noir-buste-hd': 'Duo en noir 4NOTHING, polo shirt et sweat brodés, devant un graffiti',
  'bateau-duo-pent-coats': 'Duo en pent coat short et pent coat long beiges 4NOTHING sur un bateau',
  'portrait-femme-polo-blanc': 'Femme souriante en polo shirt blanc 4NOTHING et casquette à l’envers',
  'quad-femme-polo-blanc': 'Femme en polo shirt blanc et jogging noir 4NOTHING devant un quad',
  'quad-dos-loyalty': 'Homme de dos sur un quad, haut noir imprimé « Loyalty is an action »',
  'duo-loyalty-polo-blanc': 'Duo : haut noir imprimé « Loyalty is an action » et polo shirt blanc 4NOTHING',
  'polo-noir-femme-nuit': 'Femme en polo shirt noir 4NOTHING et casquette FOR NOTHING verte, de nuit au bord d’une piscine',
  'polo-noir-portrait-soleil': 'Homme en polo shirt noir 4NOTHING ouvert et casquette brodée, en plein soleil contre un mur blanc',
  logo: 'Logo 4NOTHING : cœur rouge avec dollar et lettrage FOR NOTHING',
};

export function photo(nom: string): Photo {
  const entree = Object.entries(fichiers).find(([chemin]) => chemin.includes(`/${nom}.`));
  if (!entree) throw new Error(`Image inconnue : ${nom}`);
  return { src: entree[1], alt: ALT[nom] ?? '', packshot: /packshot|claquettes/.test(nom) };
}
