# Déployer 4NOTHING sur Vercel

Le site est **100 % statique** (Astro → dossier `dist/`). Aucune variable d'environnement, aucun backend.
Configuration déjà prête : `vercel.json` (framework Astro, `dist/`, slash final, redirection `4nothingml.com` → `www.4nothingml.com`, cache des images), `astro.config.mjs` (`site: https://www.4nothingml.com`), `package.json` (Node 24.x).

## 0. Vérifier avant chaque mise en ligne

```powershell
npm run build
```

```powershell
npm run seo-check
```

Les deux doivent finir sans erreur (« SEO : tout est OK »).

---

## Option A — via GitHub (recommandé : chaque `git push` redéploie tout seul)

1. Dans le dossier du projet, créer le dépôt local et le premier commit :

   ```powershell
   git init -b main
   ```

   ```powershell
   git add .
   ```

   ```powershell
   git commit -m "Site 4NOTHING"
   ```

2. Sur github.com : **New repository** → nom `4nothing` → **Private** → ne coche rien (pas de README) → **Create repository**.
3. Relier et envoyer (remplace `TON-COMPTE`) :

   ```powershell
   git remote add origin https://github.com/TON-COMPTE/4nothing.git
   ```

   ```powershell
   git push -u origin main
   ```

4. Sur vercel.com : **Add New… → Project** → **Import** le dépôt `4nothing`.
   Vercel détecte **Astro** : laisse les réglages par défaut (Build `npm run build`, Output `dist`) → **Deploy**.
5. Au bout d'une minute environ, Vercel donne une adresse `https://4nothing-xxxx.vercel.app` : ouvre-la et vérifie le site.

Pour les mises à jour ensuite : `git add .` → `git commit -m "..."` → `git push`.

## Option B — via la CLI Vercel (sans GitHub)

```powershell
npm install -g vercel
```

```powershell
vercel login
```

```powershell
vercel
```

Réponses : *Set up and deploy?* **Y** → ton compte → *Link to existing project?* **N** → nom `4nothing` → dossier `./` → *Modify settings?* **N**.
Tu obtiens une URL de prévisualisation. Quand elle est bonne :

```powershell
vercel --prod
```

Pour les mises à jour : relancer `vercel --prod` depuis le dossier.

---

## Relier `www.4nothingml.com` et `4nothingml.com`

1. Vercel → projet **4nothing** → **Settings → Domains**.
2. Ajoute **`www.4nothingml.com`** (domaine principal).
3. Ajoute **`4nothingml.com`** et choisis **Redirect to www.4nothingml.com** (308). `vercel.json` fait aussi cette redirection, en secours.
4. Chez ton registrar (là où tu as acheté 4nothingml.com), crée les enregistrements DNS **exactement comme Vercel les affiche** dans l'écran Domains. En général :

   | Type  | Nom / Hôte | Valeur |
   |-------|------------|--------|
   | A     | `@`        | `76.76.21.21` (ou l'IP affichée par Vercel) |
   | CNAME | `www`      | `cname.vercel-dns.com` (ou la valeur affichée par Vercel) |

   Supprime les anciens enregistrements `A`/`AAAA`/`CNAME` sur `@` et `www` qui pointeraient ailleurs (page parking du registrar).
   Alternative : remplacer les serveurs de noms du domaine par `ns1.vercel-dns.com` et `ns2.vercel-dns.com`. Dans ce cas, tout le DNS est géré par Vercel, y compris les e-mails éventuels : recrée-les (MX) dans Vercel avant de basculer.
5. Attends que les deux domaines passent en **Valid Configuration** (quelques minutes à quelques heures). Le certificat HTTPS est créé automatiquement.

## Après la mise en ligne

- Ouvre `https://www.4nothingml.com`, `https://4nothingml.com` (doit rediriger vers www), une fiche produit et `https://www.4nothingml.com/sitemap.xml`.
- Teste l'aperçu de lien : colle `https://www.4nothingml.com` dans une conversation WhatsApp.
- Teste les données produit dans le **Test des résultats enrichis** de Google (search.google.com/test/rich-results) avec une fiche produit.
- **Google Search Console** : ajoute la propriété de domaine `4nothingml.com` (vérification par un enregistrement TXT DNS), puis **Sitemaps** → envoie `https://www.4nothingml.com/sitemap.xml`.
- Mets le lien `https://www.4nothingml.com` dans la bio Instagram @4nothing.ml.
