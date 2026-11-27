import { SHOP, CARTE, formatPrix } from '../config';

const abs = (p: string) => new URL(p, SHOP.site).href;

/** Données structurées de la boutique (schema.org ClothingStore, sous-type de Store). */
export function boutiqueLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ClothingStore',
    '@id': abs('/#boutique'),
    name: '4NOTHING',
    alternateName: ['4Nothing Bamako', 'FOR NOTHING', 'Fufalaki'],
    slogan: 'Fufalaki to the world — from Mali to the world',
    description: 'Streetwear Mali brodé FOR NOTHING à Bamako : T-shirts, polo shirts, joggings, pent coats et claquettes.',
    url: SHOP.site,
    logo: abs('/icon-512.png'),
    image: abs('/og-default.jpg'),
    telephone: `+${SHOP.whatsapp}`,
    email: SHOP.email,
    sameAs: [SHOP.instagram],
    priceRange: `${formatPrix(20000)} – ${formatPrix(75000)}`,
    currenciesAccepted: SHOP.devise,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SHOP.adresse,
      addressLocality: SHOP.ville,
      addressCountry: SHOP.paysCode,
    },
    areaServed: { '@type': 'City', name: SHOP.ville },
    hasMap: CARTE.itineraire,
  };
}

/** Référence courte vers la boutique, pour le vendeur d'une offre Product. */
export const vendeurLd = () => ({
  '@type': 'ClothingStore',
  '@id': abs('/#boutique'),
  name: '4NOTHING',
  address: { '@type': 'PostalAddress', streetAddress: SHOP.adresse, addressLocality: SHOP.ville, addressCountry: SHOP.paysCode },
});
