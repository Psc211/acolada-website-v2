import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { buildTelUrl, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { OpenStatusBadge } from "./OpenStatusBadge";

export function Hero() {
  const quickWaUrl = buildWhatsAppUrl(
    "Bună ziua! Caut o piesă pentru tractor / utilaj agricol la magazinul Acolada. Vă pot trimite detalii sau o poză?"
  );

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-forest-50/80 via-surface to-surface">
      {/* Accent subtil de fundal */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-amber-100/50 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coloana stângă: Mesaj clar & CTA-uri */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <OpenStatusBadge />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                <MapPin className="h-3.5 w-3.5 text-amber-600" />
                Tecuci, Str. Cuza Vodă nr. 3
              </span>
            </div>

            <h1 className="mt-5 font-heading text-3xl font-extrabold leading-[1.14] tracking-tight text-forest-950 sm:text-4xl lg:text-[2.85rem]">
              Piese de tractor, utilaje agricole, anvelope și baterii —{" "}
              <span className="text-forest-700">direct din magazinul Acolada</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Găsești pe stoc sau la comandă rapidă piese pentru tractoare și utilaje
              agricole, roți și cauciucuri agricole, acumulatori de mare putere, uleiuri,
              filtre și piese auto uzuale. Îți răspundem repede și te ajutăm să alegi exact
              ce se potrivește utilajului tău.
            </p>

            {/* CTA-uri principale */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#cerere-oferta"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              >
                <span>Cere ofertă de piese</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Scrie-ne pe WhatsApp</span>
              </a>
            </div>

            {/* Sfat practic + telefon direct */}
            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-forest-800/10 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-100 text-forest-800">
                  <Camera className="h-4 w-4" />
                </div>
                <div className="text-sm leading-snug text-slate-700">
                  <strong className="font-semibold text-forest-950">
                    Nu știi codul piesei?
                  </strong>{" "}
                  Trimite-ne o poză cu piesa veche sau cu dimensiunea anvelopei pe WhatsApp.
                </div>
              </div>
              <a
                href={buildTelUrl()}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-forest-50 px-3.5 py-2 text-sm font-bold text-forest-900 transition hover:bg-forest-100"
              >
                <Phone className="h-4 w-4 text-forest-700" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>

            {/* Mini puncte de încredere */}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-forest-700" />
                Ridicare directă din Tecuci
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-forest-700" />
                Stoc local &amp; comenzi rapide
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-forest-700" />
                Consultanță la tejghea
              </span>
            </div>
          </div>

          {/* Coloana dreaptă: Imagine principală editorială */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200/80 bg-forest-900 shadow-xl">
                <Image
                  src={siteConfig.images.hero}
                  alt="Piese de tractor, anvelope agricole și baterii disponibile la magazinul Acolada din Tecuci"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/45 via-transparent to-transparent" />

                {/* Etichetă discretă jos peste imagine */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/20 bg-white/92 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-forest-800">
                      Magazin fizic • Tecuci, Galați
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      Str. Cuza Vodă nr. 3 — piese pentru agricultură &amp; auto
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 rounded-lg bg-forest-800 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-forest-900"
                  >
                    <span>Vezi harta</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
