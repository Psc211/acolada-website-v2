"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, Phone } from "lucide-react";
import { buildTelUrl, siteConfig } from "@/config/site";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="intrebari"
      className="border-b border-slate-200/70 bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-800/15 bg-forest-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800">
            <HelpCircle className="h-3.5 w-3.5" />
            Întrebări frecvente
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl lg:text-4xl">
            Informații utile înainte să vii la magazin
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Răspunsuri rapide despre identificarea pieselor fără cod, comenzi și
            ridicarea din Tecuci.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {siteConfig.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs"
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-bold text-forest-950 transition hover:bg-forest-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest-700 sm:px-6 sm:py-5"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-forest-700 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-forest-800/15 bg-forest-50 p-5 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-medium text-slate-700">
            Mai ai o întrebare despre o piesă, o anvelopă sau o baterie?
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <a
              href="#cerere-oferta"
              className="inline-flex items-center justify-center rounded-xl bg-amber-600 px-4 py-2 text-sm font-bold text-white shadow-2xs transition hover:bg-amber-700"
            >
              Trimite o cerere
            </a>
            <a
              href={buildTelUrl()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-forest-900 shadow-2xs transition hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 text-forest-700" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
