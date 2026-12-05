"use client";

import React, { useEffect, useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildTelUrl, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { AcoladaLogo } from "./AcoladaLogo";

const quickLinks = [
  { href: "/#categorii", label: "Categorii" },
  { href: "/#marci", label: "Mărci & Utilaje" },
  { href: "/#cerere-oferta", label: "Cerere ofertă" },
  { href: "/#despre", label: "Despre noi" },
  { href: "/#intrebari", label: "Întrebări frecvente" },
  { href: "/#contact", label: "Contact" },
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
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <AcoladaLogo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-forest-100/75">
              Piese pentru tractoare, utilaje agricole, anvelope, baterii și
              consumabile auto în Tecuci.
            </p>
          </div>

          {/* Navigare rapidă */}
          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-white/90">
              Secțiuni
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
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

          {/* Contact scurt */}
          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-white/90">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-forest-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{siteConfig.address.full}</span>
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
                  <span>WhatsApp</span>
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
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-forest-100/65 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              © {year} {siteConfig.company.legalName} • CUI {siteConfig.company.cui} •
              Reg. Com. {siteConfig.company.regCom}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/confidentialitate"
              className="transition hover:text-amber-300"
            >
              Politică de confidențialitate
            </a>
            <a
              href="https://anpc.ro/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-amber-300"
            >
              ANPC
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
