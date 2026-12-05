import React from "react";
import Image from "next/image";
import { Handshake, PackageCheck, Store, Wrench } from "lucide-react";
import { siteConfig } from "@/config/site";

const aboutPillars = [
  {
    icon: Wrench,
    title: "Comparăm piesa veche la tejghea",
    description:
      "Vino cu piesa demontată sau cu dimensiunea notată și o verificăm pe loc.",
  },
  {
    icon: PackageCheck,
    title: "Stoc local și comenzi rapide",
    description:
      "Ținem pe stoc piesele uzuale în campanie, iar pentru repere speciale comandăm rapid.",
  },
  {
    icon: Store,
    title: "Ridicare directă din magazin",
    description:
      "Fără așteptări după curieri și fără riscul de a comanda piesa greșită online.",
  },
];

export function AboutSection() {
  return (
    <section
      id="despre"
      className="border-b border-slate-200/70 bg-surface-muted py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Imagine magazin curată, fără card suprapus */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200/80 bg-forest-900 shadow-lg">
              <Image
                src={siteConfig.images.about}
                alt="Magazinul de piese agricole și auto Acolada din Tecuci"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Povestea și avantajele */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-800/15 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800">
              <Handshake className="h-3.5 w-3.5" />
              Despre Acolada
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl lg:text-4xl">
              Magazin local de încredere pentru fermieri, mecanici și șoferi
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La <strong>Acolada</strong> știm că atunci când un tractor sau un utilaj se
              oprește în sezon, fiecare oră contează. Suntem o afacere de familie din
              Tecuci unde găsești sfaturi practice, piese corecte și oameni care cunosc
              utilajele agricole.
            </p>

            <ul className="mt-7 space-y-4">
              {aboutPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li key={pillar.title} className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-forest-800 ring-1 ring-slate-200/80">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-forest-950">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
