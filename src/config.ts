// Réglages boutique — un seul endroit à modifier.
export const SHOP = {
  nom: '4NOTHING',
  slogan: 'FOR NOTHING',
  ville: 'Bamako',
  pays: 'Mali',
  paysCode: 'ML',
  devise: 'XOF',
  whatsappAffiche: '+223 70 15 56 15',
  whatsapp: '22370155615', // format wa.me : indicatif + numéro, sans + ni espaces
  site: 'https://www.4nothingml.com',
  instagram: 'https://www.instagram.com/4nothing.ml',
  instagramHandle: '@4nothing.ml',
  email: 'waguecheck@yahoo.fr',
  adresse: 'ACI 2000, Rue 286 / Rue 311',
};

// Carte : recherche par adresse (pas de coordonnées exactes fournies). Remplacer `q` par « lat,lng » pour un point précis.
const lieu = encodeURIComponent(`${SHOP.adresse}, ${SHOP.ville}, ${SHOP.pays}`);
export const CARTE = {
  embed: `https://www.google.com/maps?q=${lieu}&z=16&output=embed`,
  itineraire: `https://www.google.com/maps/dir/?api=1&destination=${lieu}`,
};

export const TAILLES_VETEMENTS = ['S', 'M', 'L', 'XL', 'XXL'];
export const POINTURES_CLAQUETTES = ['40', '41', '42', '43', '44', '45'];

/** 20000 → « 20 000 F » (espace fine insécable comme séparateur) */
export function formatPrix(n: number): string {
  return `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} F`;
}

export function lienWhatsApp(texte: string): string {
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(texte)}`;
}
