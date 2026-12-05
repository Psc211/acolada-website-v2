import React from "react";
import { PackageCheck, ShieldCheck, Store, Wrench } from "lucide-react";

const highlights = [
  {
    icon: Wrench,
    title: "Specializați pe agricultură",
    description:
      "Piese pentru tractoare, utilaje agricole, roți, anvelope și acumulatori heavy-duty.",
  },
  {
    icon: PackageCheck,
    title: "Piese din stoc & la comandă",
    description:
      "Găsești reperele uzuale pe loc, iar pentru piese speciale verificăm și comandăm rapid.",
  },
  {
    icon: ShieldCheck,
    title: "Identificare corectă din prima",
    description:
      "Vino cu piesa veche la magazin sau trimite o poză pe WhatsApp ca să nu greșești comanda.",
  },
  {
    icon: Store,
    title: "Ridicare directă din magazin",
    description:
      "Te așteptăm în Tecuci, pe Str. Cuza Vodă nr. 3 — vezi și verifici piesa pe loc.",
  },
];

export function TrustStrip() {
  return (
    <section className="border-b border-slate-200/70 bg-white" aria-label="Avantajele Acolada">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-surface p-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold text-forest-950 sm:text-base">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
