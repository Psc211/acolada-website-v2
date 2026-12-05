import React from "react";

interface AcoladaLogoProps {
  variant?: "dark" | "light";
  showSubtitle?: boolean;
  className?: string;
}

export function AcoladaLogo({
  variant = "dark",
  showSubtitle = false,
  className = "",
}: AcoladaLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Emblemă geometrică Acolada: acolade stilizate { } + nucleu mecanic */}
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm ${
          isLight
            ? "bg-white/10 ring-1 ring-white/20"
            : "bg-forest-800 ring-1 ring-forest-900/10"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
        >
          {/* Acoladă stânga { */}
          <path
            d="M14.5 9C11.8 9 11 10.6 11 12.8V16.2C11 18.1 9.8 19.3 8 20C9.8 20.7 11 21.9 11 23.8V27.2C11 29.4 11.8 31 14.5 31"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Acoladă dreapta } */}
          <path
            d="M25.5 9C28.2 9 29 10.6 29 12.8V16.2C29 18.1 30.2 19.3 32 20C30.2 20.7 29 21.9 29 23.8V27.2C29 29.4 28.2 31 25.5 31"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Nucleu tehnic / roată dințată în chihlimbar */}
          <circle cx="20" cy="20" r="4.2" fill="#F59E0B" />
          <circle cx="20" cy="20" r="1.7" fill="#1B4332" />
          <path
            d="M20 13.5V15.3M20 24.7V26.5M14.8 20H16.2M23.8 20H25.2"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-xl font-extrabold tracking-tight ${
            isLight ? "text-white" : "text-forest-900"
          }`}
        >
          ACOLADA
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[11px] font-medium tracking-wide uppercase ${
              isLight ? "text-forest-100/80" : "text-slate-500"
            }`}
          >
            Piese Tractoare &amp; Utilaje • Tecuci
          </span>
        )}
      </div>
    </div>
  );
}
