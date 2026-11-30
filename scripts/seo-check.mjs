// Contrôle SEO du site généré (après `npm run build`) : node scripts/seo-check.mjs
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const pages = (d) =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? pages(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : [],
  );

let erreurs = 0;
const ko = (page, msg) => { erreurs++; console.log(`  ✗ ${msg}`); };

for (const f of pages(DIST)) {
  const h = readFileSync(f, 'utf8');
  const url = f.slice(DIST.length).replace(/\\/g, '/').replace(/index\.html$/, '');
  const titre = h.match(/<title>(.*?)<\/title>/)?.[1] ?? '';
  const desc = h.match(/<meta name="description" content="(.*?)"/)?.[1] ?? '';
  const ld = [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].flatMap((m) => [].concat(JSON.parse(m[1])));
  const is404 = url.includes('404');
  console.log(`\n${url}\n  title (${titre.length}) : ${titre}\n  description (${desc.length}) : ${desc}\n  JSON-LD : ${ld.map((x) => x['@type']).join(', ') || '—'}`);

  if (!/4NOTHING/.test(titre)) ko(url, 'title sans « 4NOTHING »');
  if (titre.length > 65) ko(url, 'title trop long (> 65)');
  if (!is404 && (desc.length < 110 || desc.length > 165)) ko(url, 'description hors 110–165 caractères');
  if (!is404 && !/4NOTHING/i.test(desc)) ko(url, 'description sans « 4NOTHING »');
  if (!is404 && !/Bamako/.test(desc)) ko(url, 'description sans « Bamako »');
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) ko(url, 'nombre de <h1> ≠ 1');
  if (!/<link rel="canonical"/.test(h)) ko(url, 'canonical manquant');
  if (!/property="og:image"/.test(h)) ko(url, 'og:image manquant');
  if (!/<html lang="fr"/.test(h)) ko(url, 'lang="fr" manquant');
  if (/<img(?![^>]*\balt\b)[^>]*>/.test(h)) ko(url, 'image sans attribut alt');
  // La CSP de vercel.json (script-src 'self') bloque tout script exécutable écrit dans la page
  if (/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/.test(h)) ko(url, 'script inline : bloqué par la CSP en production');
  if (!is404 && !/4NOTHING Bamako/i.test(titre + ' ' + desc)) ko(url, 'ni title ni description ne contient « 4NOTHING Bamako »');
  if (!is404 && !/streetwear Mali/i.test(titre + ' ' + desc)) ko(url, 'ni title ni description ne contient « streetwear Mali »');

  for (const x of ld) {
    if (x['@type'] === 'Product') {
      if (x.offers?.priceCurrency !== 'XOF') ko(url, 'Product sans priceCurrency XOF');
      if (typeof x.offers?.price !== 'number') ko(url, 'Product sans prix numérique');
      if (!x.brand?.name) ko(url, 'Product sans marque');
    }
    if (/Store/.test(x['@type'])) {
      if (x.address?.addressLocality !== 'Bamako' || x.address?.addressCountry !== 'ML') ko(url, 'Store sans adresse Bamako, ML');
      if (x.currenciesAccepted !== 'XOF') ko(url, 'Store sans devise XOF');
    }
  }
}

for (const f of ['sitemap.xml', 'robots.txt']) if (!existsSync(join(DIST, f))) { erreurs++; console.log(`✗ ${f} absent`); }
const sitemap = existsSync(join(DIST, 'sitemap.xml')) ? readFileSync(join(DIST, 'sitemap.xml'), 'utf8') : '';
console.log(`\nsitemap.xml : ${(sitemap.match(/<loc>/g) || []).length} URL`);
if (!/Sitemap: .*sitemap\.xml/.test(readFileSync(join(DIST, 'robots.txt'), 'utf8'))) { erreurs++; console.log('✗ robots.txt ne référence pas le sitemap'); }

console.log(erreurs ? `\n${erreurs} problème(s)` : '\nSEO : tout est OK');
process.exit(erreurs ? 1 : 0);
