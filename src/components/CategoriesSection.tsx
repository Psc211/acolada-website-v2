"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { siteConfig } from "@/config/site";

export interface CategoriesSectionProps {
  onSelectCategory: (categoryId: string) => void;
}

export function CategoriesSection({ onSelectCategory }: CategoriesSectionProps) {
  return (
    <section
      id="categorii"
      className="border-b border-slate-200/70 bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-800/15 bg-forest-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800">
            <Layers className="h-3.5 w-3.5" />
            Categorii de produse
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl lg:text-4xl">
            Piese și consumabile pentru agricultură, atelier și mașină
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Alege categoria care te interesează și cere rapid preț sau verificare de stoc.
            Ridicarea se face direct din magazinul nostru din Tecuci.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.categories.map((cat) => (
            <article
              key={cat.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-forest-700/30 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-900">
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-bold text-forest-950">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {cat.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {cat.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-600/25 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-700 transition hover:bg-amber-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
                  >
                    <span>Cere preț / disponibilitate</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
