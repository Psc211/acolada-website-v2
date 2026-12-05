import React from "react";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { OpenStatusBadge } from "./OpenStatusBadge";

export function Hero() {
  const quickWaUrl = buildWhatsAppUrl(
    "Bună ziua! Caut o piesă pentru tractor / utilaj agricol la magazinul Acolada. Vă pot trimite detalii sau o poză?"
  );

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-forest-50/75 via-surface to-surface">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-amber-100/45 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-18 sm:pt-14 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coloana stângă: Mesaj clar & CTA-uri */}
          <div className="lg:col-span-6">
            <OpenStatusBadge />

            <h1 className="mt-5 font-heading text-3xl font-extrabold leading-[1.14] tracking-tight text-forest-950 sm:text-4xl lg:text-[2.85rem]">
              Piese de tractor, utilaje agricole, anvelope și baterii —{" "}
              <span className="text-forest-700">la Acolada Tecuci</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Piese din stoc și la comandă rapidă pentru tractoare, utilaje agricole,
              roți, baterii heavy-duty și consumabile auto. Ne spui ce utilaj ai, iar noi
              te ajutăm să găsești piesa potrivită.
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
          </div>

          {/* Coloana dreaptă: Imagine principală curată */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200/80 bg-forest-900 shadow-xl">
              <Image
                src={siteConfig.images.hero}
                alt="Piese de tractor, anvelope agricole și baterii disponibile la magazinul Acolada din Tecuci"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
