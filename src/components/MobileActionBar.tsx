import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { buildTelUrl, buildWhatsAppUrl, siteConfig } from "@/config/site";

export function MobileActionBar() {
  const quickWaUrl = buildWhatsAppUrl(
    "Bună ziua! Aș dori să întreb despre o piesă / anvelopă la magazinul Acolada."
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(15,41,30,0.08)] backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={buildTelUrl()}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-forest-800 px-3 py-2.5 text-xs font-bold text-white shadow-xs active:scale-[0.98]"
        >
          <Phone className="h-4 w-4" />
          <span>Sună</span>
        </a>
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-3 py-2.5 text-xs font-bold text-white shadow-xs active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href={siteConfig.address.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 active:scale-[0.98]"
        >
          <MapPin className="h-4 w-4 text-amber-600" />
          <span>Traseu</span>
        </a>
      </div>
    </div>
  );
}
