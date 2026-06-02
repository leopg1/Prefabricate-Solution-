# DESIGN.md — Prefabsolution

## Register
brand. Editorial, industrial-premium. Design committed, nu safe.

## Theme & Scene
Scenă fizică: un proprietar din România, seara, pe telefon, după ce a văzut gardul vecinului, vrea să simtă că firma e reală, solidă și că poate veni să-i monteze. → Bază **luminoasă, minerală, caldă** (lumina de zi, beton crem, cer albastru din pozele reale), cu **secțiuni antracit profund** pentru greutate și contrast dramatic. Nu dark-by-default, nu alb steril.

## Color — OKLCH
Strategie: **Committed** spre Restrained. Câmp mineral cald + structură antracit + un singur accent bronz/cupru pe acțiuni. Neutrele sunt înclinate spre cald (hue ~70-85), niciodată #000/#fff.

| Token | OKLCH | Rol |
|---|---|---|
| `--paper` | oklch(0.972 0.006 80) | fundal principal warm-white |
| `--mineral` | oklch(0.928 0.012 82) | bej mineral, blocuri alternante |
| `--mineral-2` | oklch(0.895 0.014 80) | bej mai adânc, carduri/imagini |
| `--ink` | oklch(0.205 0.012 75) | antracit cald — secțiuni dark |
| `--ink-deep`| oklch(0.155 0.010 75) | antracit profund — footer/hero overlay |
| `--text` | oklch(0.255 0.012 65) | text pe fundal deschis |
| `--muted` | oklch(0.475 0.012 65) | text secundar |
| `--line` | oklch(0.86 0.010 80) | hairline pe deschis |
| `--bronze` | oklch(0.565 0.092 55) | accent / CTA |
| `--bronze-deep`| oklch(0.485 0.090 50) | hover CTA |
| `--on-dark` | oklch(0.93 0.008 80) | text pe antracit |
| `--on-dark-muted`| oklch(0.72 0.010 78) | text secundar pe antracit |

Accentul bronz apare strict pe CTA, numere de secțiune și hairline-uri active. Sub 10% din suprafață.

## Typography
- **Display:** `Archivo` (700–900), UPPERCASE pentru titluri mari, tracking strâns negativ pe scale mari. Forță industrială, monumentală.
- **Body:** `Inter` (400–500), line-length 65–72ch.
- **Serif sobru:** `Fraunces` (400–500, optical large) — folosit DOAR în secțiunea Monumente funerare, pentru un registru clasic, calm, respectuos. Schimbarea de font marchează schimbarea de ton.
- Scale ratio ≥1.25. Titluri hero `clamp()` mari (până la ~5.5rem desktop).

## Layout
- Lățime conținut max ~1200px, dar secțiuni full-bleed cu imagini mari.
- Compoziții **asimetrice** și editoriale; numerotare de secțiune (01–12) ca fir conducător.
- FĂRĂ grid de carduri identice. Produsele = rânduri alternante imagine/text (zig-zag), gama = listă editorială, galeria = grid mozaic cu dimensiuni variate.
- Spațiere variată pentru ritm; secțiuni generos distanțate (clamp 5–8rem vertical).
- Hairlines fine (1px `--line`) în loc de borduri grele. Niciodată side-stripe colorat.

## Motion
- Reveal discret la scroll: fade + translateY 16px, ease-out (cubic-bezier .22,.61,.36,1), 600ms, prag IntersectionObserver. `prefers-reduced-motion` respectat.
- Hover: imagini scale 1.03 + ușoară desaturare→saturare, transform/opacity doar. Underline care crește pe linkuri.
- Header sticky: trece din transparent-pe-hero în solid antracit la scroll.

## Components / Recurring
- Header sticky cu logo wordmark + nav + CTA bronz + buton telefon.
- Eyebrow = număr secțiune monospace + etichetă uppercase tracking larg.
- Buton primar: fill bronz, text on-dark, fără rotunjire exagerată (radius mic ~4px), industrial.
- Buton secundar: outline subțire pe antracit/ink.
- Imagini: radius mic (4px), overlay gradient antracit subtil pentru lizibilitatea textului suprapus.

## Bans specifice
Toate banurile impeccable. În plus: fără cercuri colorate cu iconițe, fără hero-metric template, fără em-dash în copy, fără gradiente pe text.
