import React from "react";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Store,
} from "lucide-react";
import { buildTelUrl, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { OpenStatusBadge } from "./OpenStatusBadge";

export function LocationContactSection() {
  const quickWaUrl = buildWhatsAppUrl(
    "Bună ziua! Vreau să trec pe la magazinul Acolada din Str. Cuza Vodă nr. 3 și aș dori să verific disponibilitatea unei piese."
  );

  return (
    <section id="contact" className="bg-forest-50/70 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-800/15 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800">
            <MapPin className="h-3.5 w-3.5 text-amber-600" />
            Contact &amp; Localizare
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl lg:text-4xl">
            Te așteptăm la magazinul Acolada din Tecuci
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Ridicare directă din magazin — verifici piesa pe loc și primești consultanță
            rapidă înainte de drum.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Card date de contact & program */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <OpenStatusBadge />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-800/15 bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800">
                  <Store className="h-3.5 w-3.5" />
                  Ridicare directă din magazin
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {/* Adresa */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Adresă magazin
                    </p>
                    <p className="mt-0.5 text-base font-bold text-forest-950">
                      Tecuci, Galați, România, Str. Cuza Vodă nr. 3
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Cod poștal {siteConfig.address.postalCode} • Ridicare directă din magazin
                    </p>
                  </div>
                </div>

                {/* Telefon & WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Telefon &amp; WhatsApp
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={buildTelUrl()}
                        className="text-lg font-extrabold text-forest-900 transition hover:text-amber-700"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                      <a
                        href={quickWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-whatsapp px-3 py-1 text-xs font-bold text-white transition hover:bg-whatsapp-dark"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Scrie pe WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-0.5 inline-block text-sm font-semibold text-slate-800 underline decoration-slate-300 underline-offset-2 transition hover:text-forest-800"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                {/* Program de lucru */}
                <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-800">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Program de lucru
                    </p>
                    <dl className="mt-2 space-y-1.5 text-sm">
                      {siteConfig.hoursDisplay.map((row) => (
                        <div
                          key={row.days}
                          className="flex items-center justify-between gap-4"
                        >
                          <dt className="font-medium text-slate-600">{row.days}</dt>
                          <dd className="font-bold text-forest-950">{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Butoane navigare Google Maps + Waze */}
            <div className="mt-7 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-2">
              <a
                href={siteConfig.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest-800 px-4 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-forest-900"
              >
                <MapPin className="h-4 w-4 text-amber-400" />
                <span>Deschide în Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
              <a
                href={siteConfig.address.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm font-bold text-slate-800 shadow-2xs transition hover:border-forest-700/30 hover:bg-forest-50"
              >
                <Navigation className="h-4 w-4 text-amber-600" />
                <span>Deschide în Waze</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </div>

          {/* Hartă Google Maps */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-7">
            <iframe
              src={siteConfig.address.mapsEmbedUrl}
              title="Harta magazinului Acolada — Tecuci, Str. Cuza Vodă nr. 3, Galați"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full border-0 lg:min-h-[460px]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
