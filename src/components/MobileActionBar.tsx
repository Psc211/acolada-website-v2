"use client";

import React, { useEffect, useState } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { buildTelUrl, buildWhatsAppUrl, siteConfig } from "@/config/site";

function isEditableElement(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return true;
  }
  return (el as HTMLElement).isContentEditable === true;
}

export function MobileActionBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let focusTimeout: ReturnType<typeof setTimeout> | null = null;

    const updateVisibility = () => {
      const inputFocused = isEditableElement(document.activeElement);
      const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
      const keyboardLikelyOpen = window.innerHeight - viewportHeight > 150;
      setHidden(inputFocused || keyboardLikelyOpen);
    };

    const handleFocusIn = () => {
      if (focusTimeout) clearTimeout(focusTimeout);
      updateVisibility();
    };

    const handleFocusOut = () => {
      if (focusTimeout) clearTimeout(focusTimeout);
      // Mică întârziere ca să nu pâlpâie la trecerea directă între câmpuri
      focusTimeout = setTimeout(updateVisibility, 120);
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    window.visualViewport?.addEventListener("resize", updateVisibility);

    return () => {
      if (focusTimeout) clearTimeout(focusTimeout);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
      window.visualViewport?.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const quickWaUrl = buildWhatsAppUrl(
    "Bună ziua! Aș dori să întreb despre o piesă / anvelopă la magazinul Acolada."
  );

  return (
    <div
      aria-hidden={hidden}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(15,41,30,0.08)] backdrop-blur-md transition-all duration-200 ease-out md:hidden ${
        hidden
          ? "pointer-events-none translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={buildTelUrl()}
          tabIndex={hidden ? -1 : 0}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-forest-800 px-3 py-2.5 text-xs font-bold text-white shadow-xs active:scale-[0.98]"
        >
          <Phone className="h-4 w-4" />
          <span>Sună</span>
        </a>
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={hidden ? -1 : 0}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-3 py-2.5 text-xs font-bold text-white shadow-xs active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href={siteConfig.address.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={hidden ? -1 : 0}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 active:scale-[0.98]"
        >
          <MapPin className="h-4 w-4 text-amber-600" />
          <span>Traseu</span>
        </a>
      </div>
    </div>
  );
}
