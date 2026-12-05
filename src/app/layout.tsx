import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteConfig } from "@/config/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1B4332",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${siteConfig.name} Tecuci — Piese Tractoare, Utilaje Agricole, Anvelope & Baterii`,
    template: `%s | ${siteConfig.name} Tecuci`,
  },
  description: siteConfig.description,
  keywords: [
    "piese tractor Tecuci",
    "piese utilaje agricole Galati",
    "anvelope tractor Tecuci",
    "roti tractor",
    "cauciucuri agricole",
    "baterii tractor Tecuci",
    "piese U650",
    "piese Belarus",
    "magazin piese agricole Tecuci",
    "Acolada Tecuci",
    "Cuza Voda 3 Tecuci",
  ],
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} — Piese Agricole & Auto Tecuci`,
    title: `${siteConfig.name} Tecuci — Piese Tractoare, Utilaje Agricole, Anvelope & Baterii`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.images.hero,
        width: 1200,
        height: 675,
        alt: "Acolada Tecuci — Piese pentru tractoare, utilaje agricole, anvelope și baterii",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    name: `${siteConfig.name} — Piese Tractoare, Utilaje Agricole & Auto`,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    telephone: siteConfig.contact.phoneRaw,
    email: siteConfig.contact.email,
    image: `${siteConfig.siteUrl}${siteConfig.images.hero}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.county,
      postalCode: siteConfig.address.postalCode,
      addressCountry: "RO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.address.coordinates.lat,
      longitude: siteConfig.address.coordinates.lng,
    },
    hasMap: siteConfig.address.googleMapsUrl,
    areaServed: ["Tecuci", "Galați", "Vrancea", "Vaslui"],
    openingHoursSpecification: siteConfig.schedule
      .filter((day) => !day.closed && day.open && day.close)
      .map((day) => {
        const schemaDays = [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ];
        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: schemaDays[day.dayIndex],
          opens: day.open,
          closes: day.close,
        };
      }),
  };

  return (
    <html lang="ro" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen bg-surface text-slate-800 antialiased pb-20 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
