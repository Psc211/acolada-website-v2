"use client";

import React, { useEffect, useState } from "react";
import { Mail, MapPin, MessageCircle, Navigation, Phone, Store } from "lucide-react";
import { buildTelUrl, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { AcoladaLogo } from "./AcoladaLogo";

const quickLinks = [
  { href: "#categorii", label: "Categorii de produse" },
  { href: "#marci", label: "Mărci & Utilaje" },
  { href: "#cerere-oferta", label: "Cerere ofertă" },
  { href: "#despre", label: "Despre Acolada" },
  { href: "#intrebari", label: "Întrebări frecvente" },
  { href: "#contact", label: "Contact & Hartă" },
];

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const quickWaUrl = buildWhatsAppUrl(
    "Bună ziua, Acolada! Aș dori să întreb despre disponibilitatea unei piese."
  );

  return (
    <footer className="bg-forest-950 text-forest-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <AcoladaLogo variant="light" showSubtitle />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-forest-100/80">
              Magazin local specializat în piese pentru tractoare, utilaje agricole, roți
              și anvelope agricole, baterii heavy-duty, uleiuri, filtre și piese auto
              uzuale.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
              <Store className="h-3.5 w-3.5" />
              <span>Ridicare directă din magazin</span>
            </div>
          </div>

          {/* Navigare rapidă */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Secțiuni rapide
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-forest-100/80 transition hover:text-amber-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact magazin
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-forest-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>Tecuci, Galați, România, Str. Cuza Vodă nr. 3</span>
              </li>
              <li>
                <a
                  href={buildTelUrl()}
                  className="inline-flex items-center gap-2.5 font-semibold text-white transition hover:text-amber-300"
                >
                  <Phone className="h-4 w-4 text-amber-400" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-forest-100/85 transition hover:text-amber-300"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>WhatsApp: {siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 text-forest-100/85 transition hover:text-amber-300"
                >
                  <Mail className="h-4 w-4 text-amber-400" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Program & Traseu */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Program
            </h2>
            <ul className="mt-4 space-y-1.5 text-sm text-forest-100/80">
              {siteConfig.hoursDisplay.map((row) => (
                <li key={row.days}>
                  <span className="block text-xs text-forest-100/60">{row.days}</span>
                  <span className="font-semibold text-white">{row.hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-2 text-xs font-semibold">
              <a
                href={siteConfig.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-300 transition hover:text-amber-200"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Google Maps</span>
              </a>
              <a
                href={siteConfig.address.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-300 transition hover:text-amber-200"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Waze</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-forest-100/65 sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name} Tecuci. Toate drepturile
            rezervate.
          </p>
          <p>
            Magazin fizic în Tecuci, Galați • Str. Cuza Vodă nr. 3 • Ridicare directă din
            magazin
          </p>
        </div>
      </div>
    </footer>
  );
}
