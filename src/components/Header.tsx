"use client";

import React, { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { AcoladaLogo } from "./AcoladaLogo";
import { buildTelUrl, siteConfig } from "@/config/site";

const navLinks = [
  { href: "/#categorii", label: "Categorii" },
  { href: "/#marci", label: "Mărci & Utilaje" },
  { href: "/#cerere-oferta", label: "Cerere ofertă" },
  { href: "/#despre", label: "Despre noi" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="/"
          aria-label="Acolada — Acasă"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
        >
          <AcoladaLogo />
        </a>

        <nav
          className="hidden items-center gap-6 whitespace-nowrap lg:flex xl:gap-7"
          aria-label="Navigare principală"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-slate-700 transition hover:text-forest-800"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildTelUrl()}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-forest-700/30 hover:bg-forest-50 hover:text-forest-900"
          >
            <Phone className="h-4 w-4 text-forest-800" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
          <a
            href="/#cerere-oferta"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-amber-700"
          >
            Cere ofertă
          </a>
        </div>

        {/* Buton meniu mobil / tabletă */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 lg:hidden"
          aria-label={menuOpen ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Meniu mobil / tabletă */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Meniu mobil">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-semibold text-slate-800 transition hover:bg-forest-50 hover:text-forest-900"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <a
              href="/#cerere-oferta"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white shadow-sm"
            >
              Cere ofertă de piese
            </a>
            <a
              href={buildTelUrl()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800"
            >
              <Phone className="h-4 w-4 text-forest-800" />
              Sună: {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
