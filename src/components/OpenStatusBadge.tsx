"use client";

import React, { useEffect, useState } from "react";
import { getShopOpenStatus, siteConfig } from "@/config/site";

export function OpenStatusBadge({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<{
    isOpen: boolean;
    label: string;
    detail: string;
  } | null>(null);

  useEffect(() => {
    setStatus(getShopOpenStatus(new Date()));
  }, []);

  if (!status) {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full border border-forest-800/15 bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800 ${className}`}
      >
        <span className="h-2 w-2 rounded-full bg-forest-600" />
        {siteConfig.hoursDisplay
          .map((row) => `${row.days}: ${row.hours}`)
          .join(" • ")}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
        status.isOpen
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-amber-200 bg-amber-50 text-amber-800"
      } ${className}`}
    >
      <span className="relative flex h-2 w-2">
        {status.isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            status.isOpen ? "bg-emerald-500" : "bg-amber-500"
          }`}
        />
      </span>
      <span>{status.label}</span>
      <span className="text-slate-400">•</span>
      <span className="font-medium opacity-90">{status.detail}</span>
    </span>
  );
}
