// Copie les originaux WhatsApp de assets/produits vers src/assets/img avec des noms en slug.
// Les originaux ne sont jamais modifiés. Relancer : npm run images
import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const SRC = 'assets/produits';
const OUT = 'src/assets/img';
const wa = (t) => `WhatsApp Image 2026-11-27 at 1.12.${t}.jpeg`;
const wa2 = (t) => `WhatsApp Image 2026-11-27 at ${t}.jpeg`;
const wa3 = (t) => `WhatsApp Image 2026-11-30 at ${t}.jpeg`;

const map = {
  // Packshots
  [wa('11 PM (1)')]: 'tee-noir-packshot.jpg',
  [wa('09 PM (2)')]: 'tee-blanc-packshot.jpg',
  [wa('11 PM (2)')]: 'tee-bordeaux-packshot.jpg',
  [wa('11 PM')]: 'tee-vert-packshot.jpg',
  [wa('09 PM (1)')]: 'claquettes-cote.jpg',
  [wa('11 PM (4)')]: 'claquettes-dessus.jpg',
  [wa('10 PM (1)')]: 'jogging-noir-packshot.jpg',
  [wa('10 PM')]: 'polo-noir-packshot.jpg',
  [wa('09 PM')]: 'pent-coat-long-beige-packshot.jpg',
  [wa('12 PM (1)')]: 'pent-coat-short-gris-packshot.jpg',
  // Shooting
  [wa('13 PM')]: 'hero-graffiti-quartzip.jpg',
  [wa('17 PM (3)')]: 'pent-coat-short-beige-tapis.jpg',
  [wa('15 PM (2)')]: 'graffiti-duo-noir-buste.jpg',
  [wa('15 PM (3)')]: 'graffiti-duo-noir-pied.jpg',
  [wa('15 PM')]: 'graffiti-femme-tee-noir.jpg',
  [wa('17 PM (1)')]: 'graffiti-duo-bleus.jpg',
  [wa('13 PM (1)')]: 'interieur-duo-marron-rose.jpg',
  [wa('13 PM (2)')]: 'interieur-tee-marron-duo.jpg',
  [wa('16 PM (1)')]: 'interieur-duo-cadre-flou.jpg',
  [wa('16 PM')]: 'detail-tee-marron-broderie.jpg',
  [wa('14 PM (2)')]: 'interieur-trio-escalier.jpg',
  [wa('14 PM (3)')]: 'interieur-femme-tee-noir.jpg',
  [wa('12 PM')]: 'detail-sac-brode.jpg',
  [wa('13 PM (3)')]: 'soir-duo-bleus-applique.jpg',
  [wa('15 PM (1)')]: 'soir-duo-bleus.jpg',
  [wa('14 PM (1)')]: 'soir-femme-bleu-ciel.jpg',
  [wa('16 PM (3)')]: 'soir-duo-bordeaux-pied.jpg',
  [wa('17 PM')]: 'soir-duo-bordeaux.jpg',
  [wa('16 PM (2)')]: 'soir-duo-bordeaux-contreplongee.jpg',
  [wa('17 PM (2)')]: 'ensemble-gris-chine-duo.jpg',
  // Shooting 2 (ajouts du 27/11, 14 h 55 et 15 h 04)
  [wa2('2.31.24 PM')]: 'quad-polo-noir-jogging.jpg',
  [wa2('2.31.25 PM (1)')]: 'quad-polo-noir-assis.jpg',
  [wa2('2.31.25 PM')]: 'quad-polo-noir-ouvert.jpg',
  [wa2('2.31.25 PM (2)')]: 'pent-coat-short-beige-pied.jpg',
  [wa2('2.31.25 PM (3)')]: 'pent-coat-short-beige-portrait.jpg',
  [wa2('2.31.26 PM')]: 'pent-coat-short-beige-casquette.jpg',
  [wa2('2.31.26 PM (1)')]: 'graffiti-polo-noir-dos.jpg',
  [wa2('2.31.26 PM (2)')]: 'detail-tee-noir-broderie.jpg',
  [wa2('2.31.26 PM (3)')]: 'interieur-femme-tee-noir-sac.jpg',
  [wa2('2.31.26 PM (4)')]: 'graffiti-duo-noir-buste-hd.jpg',
  [wa2('3.01.03 PM')]: 'bateau-duo-pent-coats.jpg',
  [wa2('3.01.03 PM (1)')]: 'portrait-femme-polo-blanc.jpg',
  [wa2('3.01.04 PM (1)')]: 'quad-femme-polo-blanc.jpg',
  [wa2('3.01.04 PM (2)')]: 'quad-dos-loyalty.jpg',
  [wa2('3.01.04 PM')]: 'duo-loyalty-polo-blanc.jpg',
  // Shooting 3 (ajouts du 30/11)
  [wa3('6.25.21 PM')]: 'polo-noir-femme-nuit.jpg',
  [wa3('6.25.22 PM')]: 'polo-noir-portrait-soleil.jpg',
  [wa3('11.03.19 PM')]: 'claquettes-noires-dessus.jpg',
  // Non utilisés (doublons) : 11 PM (3) = 09 PM (2), 16 PM (4) = 16 PM (3), 14 PM ≈ 14 PM (1)
};

mkdirSync(OUT, { recursive: true });
for (const [from, to] of Object.entries(map)) {
  const p = join(SRC, from);
  if (!existsSync(p)) throw new Error(`Introuvable : ${p}`);
  copyFileSync(p, join(OUT, to));
}

// Logo : recadrage carré autour du cœur + lettrage (l'original fait 1280×1280, marque au centre)
const LOGO = join(SRC, '3ffcda97-7ace-4df2-9828-c7910fecc0dd.JPG.jpeg');
await sharp(LOGO).extract({ left: 430, top: 390, width: 460, height: 500 }).toFile(join(OUT, 'logo.png'));
mkdirSync('public', { recursive: true });
await sharp(LOGO).extract({ left: 430, top: 390, width: 500, height: 500 }).resize(512, 512).png().toFile('public/icon-512.png');
await sharp(LOGO).extract({ left: 430, top: 390, width: 500, height: 500 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(LOGO).extract({ left: 430, top: 390, width: 500, height: 500 }).resize(48, 48).png().toFile('public/favicon.png');
// Image de partage (WhatsApp / réseaux) : logo centré sur fond noir 1200×630
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#000' } })
  .composite([{ input: await sharp(LOGO).extract({ left: 430, top: 390, width: 460, height: 500 }).resize({ height: 480 }).toBuffer(), gravity: 'center' }])
  .jpeg({ quality: 85 })
  .toFile('public/og-default.jpg');

console.log(`${Object.keys(map).length} images copiées + logo/icônes générés.`);
