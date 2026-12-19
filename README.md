# Acolada — Magazin Piese Tractoare, Utilaje Agricole & Auto

Website oficial pentru **ACOLADA S.R.L.** — magazin local de familie din Tecuci, Galați (fondat în 1997), specializat în piese de tractor, piese pentru utilaje agricole, roți și anvelope agricole, baterii heavy-duty, uleiuri, filtre și consumabile auto.

**Live:** [https://www.acolada-tecuci.ro](https://www.acolada-tecuci.ro)

---

## Funcționalități

- **Design light, modern și ușor de citit** (verde pădure + chihlimbar), optimizat pentru mobil și utilizare rapidă direct din câmp sau atelier.
- **Status live Deschis / Închis** calculat automat pe fusul orar al României (`Europe/Bucharest`).
- **6 categorii principale de produse** — selectarea unei categorii pre-completează automat formularul de cerere de ofertă.
- **Cerere de ofertă adaptată pentru agricultură** (fără serie de șasiu/VIN obligatorie):
  - **WhatsApp**: generează automat un mesaj structurat în română și încurajează atașarea unei poze cu piesa veche sau cu dimensiunea anvelopei.
  - **Email (`/api/quote`)**: trimitere live prin [Resend](https://resend.com) cu fallback sigur (`mailto:`), câmp honeypot invizibil anti-spam, verificare timing și rate limiting per IP.
- **Localizare & Navigare**: hartă Google Maps integrată pe coordonatele exacte ale magazinului + butoane directe Google Maps și Waze.
- **Bară mobilă rapidă** (*Sună*, *WhatsApp*, *Traseu*) care se ascunde automat când tastezi în formular.
- **SEO local & Conformitate**: date structurate JSON-LD (`AutoPartsStore`), `sitemap.xml`, `robots.txt`, pagină `/confidentialitate` și **Vercel Web Analytics** fără cookie-uri.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + `lucide-react`
- **Email API:** Resend (via `/api/quote`)
- **Hosting & Analytics:** Vercel + `@vercel/analytics`

---

## Structura proiectului

```text
src/
├── app/
│   ├── api/quote/route.ts       # Endpoint validare, anti-spam & trimitere email
│   ├── confidentialitate/       # Pagina de politică de confidențialitate (GDPR)
│   ├── layout.tsx               # Fonturi (RO), SEO metadata, JSON-LD, Analytics
│   ├── page.tsx                 # Pagina principală
│   ├── sitemap.ts & robots.ts   # SEO automat
├── components/                  # Header, Hero, Categories, Brands, QuoteForm, About, FAQ, Contact, Footer, MobileActionBar
└── config/
    └── site.ts                  # Sursa unică pentru datele magazinului (telefon, program, adresă, categorii, mărci, FAQ)
public/
└── images/                      # Imagini hero, magazin și categorii
```

---

## Rulare locală

```bash
# 1. Instalare dependențe
npm install

# 2. Configurare variabile de mediu (opțional pentru trimitere live prin Resend)
cp .env.example .env

# 3. Pornire server de dezvoltare
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000) în browser.

### Variabile de mediu (`.env.example`)

| Variabilă | Descriere |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL-ul public al site-ului (ex. `https://www.acolada-tecuci.ro`) |
| `RESEND_API_KEY` | Cheie API Resend pentru trimiterea cererilor pe email *(opțional — fără ea se folosește fallback `mailto:`)* |
| `QUOTE_TO_EMAIL` | Adresa de email care primește cererile de ofertă |
| `QUOTE_FROM_EMAIL` | Expeditorul emailurilor (ex. `Acolada Website <cereri@acolada-tecuci.ro>`) |

---

## Licență

© ACOLADA S.R.L. — Tecuci, Galați, România.
