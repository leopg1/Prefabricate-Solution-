# Prefabsolution

Site de prezentare (one-page) pentru **Prefabsolution**, producător de prefabricate din beton vibrat și aditivat: gard prefabricat, coame și capace stâlpi, pavaj 3D, piatră decorativă travertin și ZET, monumente funerare. Producție proprie, transport și montaj gard la cerere.

Construit cu **Astro 5 + Tailwind CSS v4**. One-page, responsive, optimizat pentru mobil, SEO local (meta, Open Graph, JSON-LD LocalBusiness, sitemap, robots).

## Dezvoltare

```bash
npm install
npm run dev      # server local (http://localhost:4321)
npm run build    # build de producție în dist/
npm run preview  # previzualizează build-ul din dist/
```

## De completat înainte de publicare

Toate datele de contact sunt centralizate în [`src/data/site.ts`](src/data/site.ts) (marcate `[DE COMPLETAT]`):

- telefon afișat + link `tel:`
- număr WhatsApp
- email
- adresă și program
- link embed Google Maps

Domeniul se setează în [`astro.config.mjs`](astro.config.mjs) (`site`).

## Imagini

Pozele reale sunt în `public/images/` (nume semantice). Originalele sunt în `fotografii/`.
Galeria și mapările sunt în componentele din `src/components/`.

## Structură

12 secțiuni: hero, despre, produse, garduri (comparativ), pavaj și piatră, monumente,
transport și montaj, de ce noi, galerie filtrabilă, încredere, CTA final, contact.

## Deploy

Build static (`dist/`), se poate publica pe Netlify, Vercel, Cloudflare Pages sau orice hosting static.
