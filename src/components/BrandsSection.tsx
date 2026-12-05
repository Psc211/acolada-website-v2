import React from "react";
import { ArrowRight, MessageCircle, Tractor } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function BrandsSection() {
  const unlistedBrandWaUrl = buildWhatsAppUrl(
    "Bună ziua! Caut o piesă pentru un tractor / utilaj care nu apare în listă. Mă puteți ajuta cu o verificare?"
  );

  return (
    <section
      id="marci"
      className="border-b border-slate-200/70 bg-forest-50/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-800/15 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800">
              <Tractor className="h-3.5 w-3.5" />
              Mărci &amp; Utilaje acoperite
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl lg:text-4xl">
              De la UTB U650 și Belarus până la tractoare și combine de import
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Acoperim atât tractoarele clasice românești și est-europene, cât și
              utilaje moderne, remorci, pluguri, discuri, semănători și cositori.
            </p>
          </div>
          <p className="text-sm font-medium text-slate-600">
            Repere uzuale pe stoc + comenzi rapide pentru piese specifice
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {siteConfig.brands.map((brand) => (
            <div
              key={brand.name}
              className="rounded-2xl border border-forest-800/10 bg-white p-4 shadow-xs transition hover:border-forest-700/30 sm:p-5"
            >
              <h3 className="font-heading text-base font-bold text-forest-950 sm:text-lg">
                {brand.name}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{brand.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-forest-800/15 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="font-heading text-base font-bold text-forest-950">
              Nu vezi marca sau modelul utilajului tău în listă?
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Spune-ne ce utilaj ai sau trimite-ne o poză cu piesa veche ori dimensiunea —
              verificăm rapid la furnizori.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <a
              href="#cerere-oferta"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-amber-700"
            >
              <span>Întreabă în formular</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={unlistedBrandWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-whatsapp-dark"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
