export interface ProductCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface DaySchedule {
  dayIndex: number; // 0 = Duminică, 1 = Luni, ..., 6 = Sâmbătă
  label: string;
  open?: string; // "HH:MM"
  close?: string; // "HH:MM"
  closed?: boolean;
}

export const siteConfig = {
  name: "Acolada",
  legalName: "ACOLADA S.R.L.",
  company: {
    legalName: "ACOLADA S.R.L.",
    cui: "RO10048707",
    regCom: "J1997001055179",
    foundedYear: 1997,
  },
  tagline: "Piese tractoare, utilaje agricole, anvelope & baterii",
  description:
    "Magazin local în Tecuci (Str. Cuza Vodă nr. 3, Galați) specializat în piese de tractor, piese pentru utilaje agricole, roți și anvelope agricole, baterii, uleiuri, filtre și piese auto uzuale. Ridicare directă din magazin și consultanță rapidă.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.acolada-tecuci.ro",

  contact: {
    phoneRaw: "0728846027",
    phoneDisplay: "0728 846 027",
    whatsappNumber: "40728846027", // Fără "+" și fără "0" inițial
    email: "acolada.tecuci@gmail.com",
  },

  address: {
    street: "Str. Cuza Vodă nr. 3",
    city: "Tecuci",
    county: "Galați",
    country: "România",
    postalCode: "805300",
    full: "Str. Cuza Vodă nr. 3, Tecuci, jud. Galați, România",
    coordinates: {
      lat: 45.8439831,
      lng: 27.4355667,
    },
    mapsQuery: "SC ACOLADA SRL, Strada Cuza Voda 3, Tecuci, Galati, Romania",
    googleMapsUrl: "https://maps.app.goo.gl/m88zs6Bk62rQo49H7",
    wazeUrl: "https://waze.com/ul?ll=45.8439831%2C27.4355667&navigate=yes",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=45.8439831,27.4355667+(SC+ACOLADA+SRL)&hl=ro&z=17&output=embed",
  },

  // Program orientativ — actualizează orele exacte ale magazinului aici
  hoursDisplay: [
    { days: "Luni – Vineri", hours: "08:00 – 17:00" },
    { days: "Sâmbătă", hours: "08:00 – 14:00" },
    { days: "Duminică", hours: "08:00 – 13:00" },
  ],

  schedule: [
    { dayIndex: 0, label: "Duminică", open: "08:00", close: "13:00" },
    { dayIndex: 1, label: "Luni", open: "08:00", close: "17:00" },
    { dayIndex: 2, label: "Marți", open: "08:00", close: "17:00" },
    { dayIndex: 3, label: "Miercuri", open: "08:00", close: "17:00" },
    { dayIndex: 4, label: "Joi", open: "08:00", close: "17:00" },
    { dayIndex: 5, label: "Vineri", open: "08:00", close: "17:00" },
    { dayIndex: 6, label: "Sâmbătă", open: "08:00", close: "14:00" },
  ] as DaySchedule[],

  images: {
    hero: "/images/hero-acolada.jpg",
    about: "/images/about-shop.jpg",
  },

  categories: [
    {
      id: "piese-tractor",
      title: "Piese de Tractor",
      shortTitle: "Piese tractor",
      description:
        "Piese de motor, transmisie, ambreiaje, sisteme hidraulice, pompe, direcție și componente electrice pentru tractoare românești și de import.",
      highlights: [
        "Seturi motor, garnituri, pompe alimentare și injecție",
        "Discuri ambreiaj, plăci presiune, rulmenți, pinioane",
        "Pompe hidraulice, distribuitoare, furtunuri și cuple",
      ],
      image: "/images/cat-piese-tractor.jpg",
      imageAlt: "Piese mecanice pentru tractoare — pinioane, pompă hidraulică și ambreiaj",
    },
    {
      id: "utilaje-agricole",
      title: "Piese Utilaje Agricole",
      shortTitle: "Piese utilaje agricole",
      description:
        "Organe active și piese de schimb pentru pluguri, discuri, semănători, cositori, balotiere, combine și remorci agricole.",
      highlights: [
        "Brăzdare, cormane, talere disc, cuțite cositoare",
        "Cardane, cruci cardanice, lanțuri și curele agricole",
        "Rulmenți, simeringuri, butuci și piese remorcă",
      ],
      image: "/images/cat-utilaje-agricole.jpg",
      imageAlt: "Piese pentru utilaje agricole — talere disc, brăzdare, cardan și curele",
    },
    {
      id: "roti-anvelope",
      title: "Roți & Anvelope Agricole",
      shortTitle: "Roți & anvelope",
      description:
        "Cauciucuri față și spate pentru tractoare, anvelope pentru remorci și utilaje agricole, camere de aer, jante și valve rezistente.",
      highlights: [
        "Anvelope tractor cu profil agricol adânc (față și spate)",
        "Anvelope pentru remorci, combine și utilaje tractate",
        "Camere de aer, jante și accesorii montaj",
      ],
      image: "/images/cat-anvelope-agricole.jpg",
      imageAlt: "Anvelope și roți noi pentru tractor și utilaje agricole",
    },
    {
      id: "baterii",
      title: "Baterii & Acumulatori",
      shortTitle: "Baterii / acumulatori",
      description:
        "Acumulatori de mare putere (Heavy Duty) cu curent mare de pornire pentru tractoare, combine, utilaje grele, dube și autoturisme.",
      highlights: [
        "Baterii de capacitate mare pentru tractoare și utilaje",
        "Acumulatori fiabili pentru autoturisme și utilitare",
        "Borne, cabluri pornire, comutatoare masă și accesorii",
      ],
      image: "/images/cat-baterii.jpg",
      imageAlt: "Baterii auto și acumulatori heavy-duty pentru tractoare",
    },
    {
      id: "uleiuri-filtre",
      title: "Uleiuri, Filtre & Lubrifianți",
      shortTitle: "Uleiuri & filtre",
      description:
        "Uleiuri de motor, transmisie și hidraulice (UTTO, H46, T90), vaselină de presiune ridicată, antigel și filtre pentru utilaje.",
      highlights: [
        "Uleiuri motor diesel, transmisie și sisteme hidraulice",
        "Filtre ulei, motorină, aer și filtre hidraulice",
        "Vaselină agricolă, antigel și lichide de întreținere",
      ],
      image: "/images/cat-uleiuri-filtre.jpg",
      imageAlt: "Uleiuri hidraulice, filtre pentru tractor și vaselină",
    },
    {
      id: "auto-accesorii",
      title: "Piese Auto Uzuale & Accesorii",
      shortTitle: "Piese auto & accesorii",
      description:
        "Consumabile și piese uzuale pentru autoturisme clasice și de zi cu zi, plus curele, coliere, șuruburi, lămpi de lucru și accesorii.",
      highlights: [
        "Curele trapezoidale, furtunuri, coliere și fitinguri",
        "Becuri, lămpi LED de lucru, girofaruri și siguranțe",
        "Consumabile auto uzuale și accesorii pentru atelier",
      ],
      image: "/images/cat-auto-accesorii.jpg",
      imageAlt: "Curele, accesorii auto, lămpi și consumabile de atelier",
    },
  ] as ProductCategory[],

  brands: [
    { name: "UTB / Universal", detail: "U650, U445, U550, U640" },
    { name: "Belarus / MTZ", detail: "MTZ 80, 82, 820, 952" },
    { name: "John Deere", detail: "Tractoare & combine" },
    { name: "Case IH", detail: "Tractoare & utilaje" },
    { name: "New Holland", detail: "Tractoare & combine" },
    { name: "Claas", detail: "Combine & balotiere" },
    { name: "Zetor", detail: "Tractoare agricole" },
    { name: "Massey Ferguson", detail: "Tractoare & utilaje" },
    { name: "Fendt", detail: "Tractoare agricole" },
    { name: "Deutz-Fahr", detail: "Tractoare & combine" },
    { name: "Landini / Same", detail: "Tractoare agricole" },
    { name: "Utilaje & Remorci", detail: "Pluguri, discuri, semănători, RM" },
  ],

  faqs: [
    {
      question: "Ce fac dacă nu știu codul exact al piesei?",
      answer:
        "Nicio problemă — este cea mai frecventă situație la tractoare și utilaje agricole. Ne poți trimite pe WhatsApp o poză clară cu piesa veche (eventual lângă o ruletă) sau cu dimensiunea scrisă pe lateralul anvelopei, ori poți veni direct cu piesa la magazin pe Str. Cuza Vodă nr. 3 și o identificăm împreună.",
    },
    {
      question: "Aveți piesele pe stoc sau se aduc și pe comandă?",
      answer:
        "Avem pe stoc în magazin cele mai căutate piese de tractor, organe active pentru utilaje, anvelope uzuale, baterii, uleiuri și filtre. Pentru repere mai rare sau dimensiuni speciale de cauciucuri, verificăm rapid disponibilitatea și le aducem pe comandă, urmând să le ridici direct din magazin.",
    },
    {
      question: "Cum verific dimensiunea potrivită pentru o anvelopă de tractor sau remorcă?",
      answer:
        "Uită-te pe lateralul anvelopei vechi după codul de dimensiune (de exemplu 14.9-28, 7.50-20, 12.4-24 sau 10.0/75-15.3) și numărul de pliuri (PR). Dacă este șters sau greu de citit, fă-i o poză și trimite-o pe WhatsApp sau treci pe la noi.",
    },
    {
      question: "Trimiteți prin curier sau se ridică direct din magazin?",
      answer:
        "Funcționăm ca magazin fizic local în Tecuci, cu ridicare directă din magazin (Str. Cuza Vodă nr. 3). Avantajul este că poți vedea piesa pe loc, o comparăm cu cea veche și te asiguri că se potrivește înainte să pleci cu ea în câmp sau la atelier.",
    },
    {
      question: "Aveți baterii pentru tractoare și utilaje agricole mari?",
      answer:
        "Da, avem acumulatori de capacitate mare (Heavy Duty) cu curent ridicat de pornire, potriviți pentru tractoare, combine și utilaje grele, dar și baterii pentru autoturisme și autoutilitare. Te ajutăm să alegi amperajul și dimensiunea corectă.",
    },
    {
      question: "Pot suna sau scrie înainte să vin la magazin, ca să nu bat drumul degeaba?",
      answer:
        "Desigur! Chiar îți recomandăm să ne suni sau să ne trimiți cererea de ofertă pe WhatsApp ori prin formular. Îți confirmăm rapid dacă avem piesa pe stoc sau în cât timp o putem aduce și o punem deoparte pentru tine.",
    },
  ],
};

export interface QuoteWhatsAppFields {
  categoryTitle?: string;
  machinery?: string;
  partNeeded?: string;
  partCode?: string;
  notes?: string;
  customerName?: string;
  customerPhone?: string;
}

export function buildQuoteWhatsAppMessage(fields: QuoteWhatsAppFields): string {
  const lines: string[] = [
    "Bună ziua, Acolada! Doresc o ofertă de preț / verificare disponibilitate:",
    "",
  ];

  if (fields.categoryTitle?.trim()) {
    lines.push(`• Categorie: ${fields.categoryTitle.trim()}`);
  }
  if (fields.machinery?.trim()) {
    lines.push(`• Tractor / Utilaj: ${fields.machinery.trim()}`);
  }
  if (fields.partNeeded?.trim()) {
    lines.push(`• Piesă / Dimensiune: ${fields.partNeeded.trim()}`);
  }
  if (fields.partCode?.trim()) {
    lines.push(`• Cod piesă / Serie: ${fields.partCode.trim()}`);
  }
  if (fields.notes?.trim()) {
    lines.push(`• Detalii suplimentare: ${fields.notes.trim()}`);
  }
  if (fields.customerName?.trim()) {
    lines.push(`• Nume: ${fields.customerName.trim()}`);
  }
  if (fields.customerPhone?.trim()) {
    lines.push(`• Telefon: ${fields.customerPhone.trim()}`);
  }

  lines.push(
    "",
    "Pot atașa aici o poză cu piesa veche sau cu dimensiunea de pe anvelopă. Mulțumesc!"
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildTelUrl(): string {
  return `tel:${siteConfig.contact.phoneRaw}`;
}

function getNextOpenScheduleDetail(fromDayIndex: number): string {
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextIdx = (fromDayIndex + offset) % 7;
    const candidate = siteConfig.schedule.find((d) => d.dayIndex === nextIdx);
    if (candidate && !candidate.closed && candidate.open) {
      const whenLabel = offset === 1 ? "mâine" : candidate.label.toLowerCase();
      return `Deschidem ${whenLabel} la ${candidate.open}`;
    }
  }
  return "Verifică programul afișat";
}

export function getShopOpenStatus(now: Date = new Date()): {
  isOpen: boolean;
  label: string;
  detail: string;
} {
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Bucharest",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      hourCycle: "h23",
    });

    const parts = formatter.formatToParts(now);
    const weekdayStr = parts.find((p) => p.type === "weekday")?.value || "Mon";
    const rawHour = Number(parts.find((p) => p.type === "hour")?.value || 0);
    const hour = rawHour === 24 ? 0 : rawHour;
    const minute = Number(parts.find((p) => p.type === "minute")?.value || 0);

    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };

    const dayIndex = dayMap[weekdayStr] ?? 1;
    const today = siteConfig.schedule.find((d) => d.dayIndex === dayIndex);

    if (!today || today.closed || !today.open || !today.close) {
      return {
        isOpen: false,
        label: "Închis acum",
        detail: getNextOpenScheduleDetail(dayIndex),
      };
    }

    const [openH, openM] = today.open.split(":").map(Number);
    const [closeH, closeM] = today.close.split(":").map(Number);
    const currentMins = hour * 60 + minute;
    const openMins = openH * 60 + openM;
    const closeMins = closeH * 60 + closeM;

    if (currentMins >= openMins && currentMins < closeMins) {
      return {
        isOpen: true,
        label: "Deschis acum",
        detail: `Până la ${today.close}`,
      };
    }

    if (currentMins < openMins) {
      return {
        isOpen: false,
        label: "Închis acum",
        detail: `Deschidem azi la ${today.open}`,
      };
    }

    return {
      isOpen: false,
      label: "Închis acum",
      detail: getNextOpenScheduleDetail(dayIndex),
    };
  } catch {
    return {
      isOpen: true,
      label: "L–V 08:00–17:00",
      detail: "S 08:00–14:00 • D 08:00–13:00",
    };
  }
}
