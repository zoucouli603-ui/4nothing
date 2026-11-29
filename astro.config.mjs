// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Domaine de production : sert aux URL canoniques, au sitemap, aux balises Open Graph et au JSON-LD.
  site: 'https://www.4nothingml.com',
  // Site 100 % statique (aucune fonction serveur) : Vercel sert directement le dossier dist/.
  output: 'static',
  // Les pages sont générées en dossiers (/catalogue/index.html) : URL avec « / » final, alignées sur vercel.json.
  trailingSlash: 'always',
  build: { format: 'directory' },
});
