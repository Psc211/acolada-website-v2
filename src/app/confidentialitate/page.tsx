import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Politică de confidențialitate",
  description: `Informații privind prelucrarea datelor cu caracter personal pentru ${siteConfig.company.legalName}, Tecuci.`,
  alternates: {
    canonical: "/confidentialitate",
  },
};

export default function ConfidentialitatePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 transition hover:text-amber-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Înapoi la pagina principală</span>
        </Link>

        <h1 className="mt-6 font-heading text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">
          Politică de confidențialitate
        </h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
          <section>
            <h2 className="font-heading text-lg font-bold text-forest-950">
              1. Operatorul de date
            </h2>
            <p className="mt-2">
              Acest site este operat de <strong>{siteConfig.company.legalName}</strong>,
              cu sediul social în {siteConfig.address.full}, CUI{" "}
              <strong>{siteConfig.company.cui}</strong>, înregistrată la Registrul
              Comerțului sub nr. <strong>{siteConfig.company.regCom}</strong>.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-forest-950">
              2. Ce date colectăm și de ce
            </h2>
            <p className="mt-2">
              Atunci când completezi formularul „Cerere de ofertă” de pe site, ne
              transmiți voluntar numele, numărul de telefon și detaliile despre piesa sau
              utilajul căutat. Folosim aceste date{" "}
              <strong>exclusiv pentru a verifica disponibilitatea pieselor și a te contacta</strong>{" "}
              cu oferta cerută.
            </p>
            <p className="mt-2">
              Nu trimitem mesaje comerciale nesolicitate (newslettere) și nu vindem sau
              cedăm datele tale către terți.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-forest-950">
              3. Statistici de trafic și cookie-uri
            </h2>
            <p className="mt-2">
              Folosim Vercel Web Analytics pentru a înțelege numărul agregat de vizite pe
              site. Acest serviciu funcționează fără cookie-uri de urmărire și nu stochează
              date personale care să te identifice individual.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-forest-950">
              4. Drepturile tale &amp; Contact
            </h2>
            <p className="mt-2">
              Conform Regulamentului (UE) 2016/679 (GDPR), ai dreptul să soliciți accesul,
              rectificarea sau ștergerea datelor transmise prin formular. Pentru orice
              solicitare, ne poți scrie la{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-forest-800 underline underline-offset-2"
              >
                {siteConfig.contact.email}
              </a>{" "}
              sau ne poți suna la{" "}
              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="font-semibold text-forest-800 underline underline-offset-2"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
