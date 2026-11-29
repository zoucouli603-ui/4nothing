import { formatPrix, lienWhatsApp } from '../config';

export type LignePanier = {
  slug: string;
  nom: string;
  couleur: string;
  taille: string;
  libelleTaille: string;
  prix: number;
  qte: number;
  image: string;
  url: string;
};

const CLE = '4nothing-cart';
const CLE_CLIENT = '4nothing-client';
const MAX_QTE = 20;

function lire(): LignePanier[] {
  try {
    const v = JSON.parse(localStorage.getItem(CLE) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function ecrire(lignes: LignePanier[]) {
  try { localStorage.setItem(CLE, JSON.stringify(lignes)); } catch { /* stockage indisponible */ }
}

let lignes = lire();
const cle = (l: Pick<LignePanier, 'slug' | 'couleur' | 'taille'>) => `${l.slug}|${l.couleur}|${l.taille}`;

export function messageCommande(
  items: LignePanier[],
  client: { nom?: string; quartier?: string } = {},
  capture = false,
) {
  const total = items.reduce((s, l) => s + l.prix * l.qte, 0);
  const corps = items
    .map((l) => `• ${l.nom} – ${l.couleur} – ${l.libelleTaille} ${l.taille} ×${l.qte} = ${formatPrix(l.prix * l.qte)}`)
    .join('\n');
  return [
    'Salut 4NOTHING ! Je veux commander :',
    corps,
    `Total : ${formatPrix(total)}`,
    '',
    `Nom : ${client.nom?.trim() || '…'}`,
    `Quartier / ville : ${client.quartier?.trim() || '…'}`,
    ...(capture ? ['', 'Paiement : capture de paiement jointe (je l’envoie dans cette conversation).'] : []),
  ].join('\n');
}

// Preuve de paiement : gardée en mémoire le temps de la visite (trop lourde pour localStorage)
let capture: File | null = null;
let captureUrl = '';

const $ = <T extends Element>(s: string) => document.querySelector<T>(s);
const drawer = $<HTMLElement>('[data-drawer]');
const liste = $<HTMLUListElement>('[data-cart-lines]');
const vide = $<HTMLElement>('[data-cart-empty]');
const totalEl = $<HTMLElement>('[data-cart-total]');
const lienWa = $<HTMLAnchorElement>('[data-cart-whatsapp]');
const form = $<HTMLFormElement>('[data-cart-form]');
const toast = $<HTMLElement>('[data-toast]');
let dernierFocus: HTMLElement | null = null;

function client() {
  const d = form ? new FormData(form) : null;
  return { nom: String(d?.get('nom') || ''), quartier: String(d?.get('quartier') || '') };
}

function rendre() {
  const n = lignes.reduce((s, l) => s + l.qte, 0);
  document.querySelectorAll('[data-cart-count]').forEach((el) => (el.textContent = String(n)));
  if (!liste) return;
  liste.replaceChildren(
    ...lignes.map((l) => {
      const li = document.createElement('li');
      li.className = 'line';
      li.innerHTML = `
        <a class="line__img" href="${l.url}"><img src="${l.image}" alt="" width="72" height="90" loading="lazy"></a>
        <div class="line__info">
          <a class="line__name" href="${l.url}"></a>
          <p class="line__meta"></p>
          <div class="line__row">
            <div class="qty" role="group" aria-label="Quantité">
              <button type="button" data-dec aria-label="Retirer un">−</button>
              <span aria-live="polite">${l.qte}</span>
              <button type="button" data-inc aria-label="Ajouter un">+</button>
            </div>
            <span class="price">${formatPrix(l.prix * l.qte)}</span>
          </div>
          <button type="button" class="line__remove" data-remove>Retirer</button>
        </div>`;
      li.querySelector('.line__name')!.textContent = l.nom;
      li.querySelector('.line__meta')!.textContent = `${l.couleur} · ${l.libelleTaille} ${l.taille}`;
      const k = cle(l);
      li.querySelector('[data-dec]')!.addEventListener('click', () => changerQte(k, -1));
      li.querySelector('[data-inc]')!.addEventListener('click', () => changerQte(k, 1));
      li.querySelector('[data-remove]')!.addEventListener('click', () => retirer(k));
      return li;
    }),
  );
  if (vide) vide.hidden = lignes.length > 0;
  const total = lignes.reduce((s, l) => s + l.prix * l.qte, 0);
  if (totalEl) totalEl.textContent = formatPrix(total);
  majLien();
}

function majLien() {
  if (!lienWa) return;
  if (lignes.length === 0) {
    lienWa.setAttribute('aria-disabled', 'true');
    lienWa.href = '#';
  } else {
    lienWa.removeAttribute('aria-disabled');
    lienWa.href = lienWhatsApp(messageCommande(lignes, client(), !!capture));
  }
  majCapture();
}

const preuveInput = $<HTMLInputElement>('[data-proof-input]');
const preuvePick = $<HTMLElement>('[data-proof-pick]');
const preuveDone = $<HTMLElement>('[data-proof-done]');
const preuveThumb = $<HTMLImageElement>('[data-proof-thumb]');
const preuveNom = $<HTMLElement>('[data-proof-name]');
const preuveNote = $<HTMLElement>('[data-proof-note]');
const preuveShare = $<HTMLButtonElement>('[data-proof-share]');

function peutPartager(f: File) {
  try { return !!navigator.canShare?.({ files: [f] }); } catch { return false; }
}

function majCapture() {
  if (!preuvePick || !preuveDone) return;
  preuvePick.hidden = !!capture;
  preuveDone.hidden = !capture;
  if (preuveNote) preuveNote.hidden = !capture;
  if (preuveShare) preuveShare.hidden = !(capture && lignes.length > 0 && peutPartager(capture));
  if (capture && preuveThumb && preuveNom) {
    preuveThumb.src = captureUrl;
    preuveNom.textContent = capture.name;
  }
}

// Validation stricte : liste blanche de types MIME, taille max, et signature binaire
// (le type déclaré vient de l'extension et peut mentir : on lit les premiers octets).
const PREUVE_MAX_OCTETS = 8 * 1024 * 1024; // 8 Mo
const PREUVE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'] as const;
type TypePreuve = (typeof PREUVE_TYPES)[number];

async function typeReel(f: File): Promise<TypePreuve | null> {
  const b = new Uint8Array(await f.slice(0, 12).arrayBuffer());
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b[0] === 0x89 && ascii(1, 4) === 'PNG' && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) return 'image/png';
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'image/webp';
  if (ascii(4, 8) === 'ftyp') {
    const marque = ascii(8, 12);
    if (['heic', 'heix', 'hevc', 'hevx'].includes(marque)) return 'image/heic';
    if (['mif1', 'msf1', 'heim', 'heis'].includes(marque)) return 'image/heif';
  }
  return null;
}

async function validerPreuve(f: File): Promise<string | null> {
  if (f.size === 0) return 'Ce fichier est vide.';
  if (f.size > PREUVE_MAX_OCTETS) return 'Image trop lourde (8 Mo maximum).';
  const declare = f.type.toLowerCase();
  if (!(PREUVE_TYPES as readonly string[]).includes(declare)) return 'Format non accepté : JPEG, PNG, WebP ou HEIC.';
  const reel = await typeReel(f).catch(() => null);
  if (!reel) return 'Ce fichier n’est pas une image valide.';
  // HEIC/HEIF partagent le même conteneur : on les traite comme une seule famille.
  const famille = (t: string) => (t === 'image/heif' ? 'image/heic' : t);
  if (famille(reel) !== famille(declare)) return 'Le contenu du fichier ne correspond pas à son format.';
  return null;
}

preuveInput?.addEventListener('change', async () => {
  const f = preuveInput.files?.[0];
  if (!f) return;
  const erreur = await validerPreuve(f);
  if (erreur) { notifier(erreur); preuveInput.value = ''; return; }
  if (captureUrl) URL.revokeObjectURL(captureUrl);
  capture = f;
  captureUrl = URL.createObjectURL(f);
  majLien();
});
$('[data-proof-remove]')?.addEventListener('click', () => {
  if (captureUrl) URL.revokeObjectURL(captureUrl);
  capture = null;
  captureUrl = '';
  if (preuveInput) preuveInput.value = '';
  majLien();
});
// Sur mobile compatible : partage de l'image + du texte en une fois (l'utilisateur choisit WhatsApp puis la conversation 4NOTHING)
preuveShare?.addEventListener('click', async () => {
  if (!capture) return;
  try {
    await navigator.share({ files: [capture], text: messageCommande(lignes, client(), true) });
  } catch { /* partage annulé */ }
});

function changerQte(k: string, delta: number) {
  const l = lignes.find((x) => cle(x) === k);
  if (!l) return;
  l.qte = Math.min(MAX_QTE, l.qte + delta);
  if (l.qte <= 0) lignes = lignes.filter((x) => x !== l);
  ecrire(lignes);
  rendre();
}
function retirer(k: string) {
  lignes = lignes.filter((x) => cle(x) !== k);
  ecrire(lignes);
  rendre();
}

export function ajouter(item: LignePanier) {
  const existant = lignes.find((x) => cle(x) === cle(item));
  if (existant) existant.qte = Math.min(MAX_QTE, existant.qte + item.qte);
  else lignes.push(item);
  ecrire(lignes);
  rendre();
}

export function ouvrir() {
  if (!drawer) return;
  dernierFocus = document.activeElement as HTMLElement;
  drawer.hidden = false;
  document.body.style.overflow = 'hidden';
  drawer.querySelector<HTMLElement>('.drawer__close')?.focus();
}
export function fermer() {
  if (!drawer) return;
  drawer.hidden = true;
  document.body.style.overflow = '';
  dernierFocus?.focus();
}

export function notifier(texte: string) {
  if (!toast) return;
  toast.textContent = texte;
  toast.classList.add('is-on');
  window.setTimeout(() => toast.classList.remove('is-on'), 2200);
}

document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t.closest('[data-open-cart]')) { e.preventDefault(); ouvrir(); }
  else if (t.closest('[data-close-cart]')) fermer();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer && !drawer.hidden) fermer();
});
window.addEventListener('storage', (e) => {
  if (e.key === CLE) { lignes = lire(); rendre(); }
});
window.addEventListener('cart:add', (e) => {
  ajouter((e as CustomEvent<LignePanier>).detail);
  notifier('Ajouté au panier');
});

// Infos client mémorisées pour la prochaine commande
if (form) {
  try {
    const c = JSON.parse(localStorage.getItem(CLE_CLIENT) || '{}');
    for (const k of ['nom', 'quartier']) {
      const input = form.elements.namedItem(k) as HTMLInputElement | null;
      if (input && c[k]) input.value = c[k];
    }
  } catch { /* ignore */ }
  form.addEventListener('input', () => {
    try { localStorage.setItem(CLE_CLIENT, JSON.stringify(client())); } catch { /* ignore */ }
    majLien();
  });
  form.addEventListener('submit', (e) => e.preventDefault());
}

rendre();
