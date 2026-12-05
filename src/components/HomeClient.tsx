"use client";

import React, { useRef, useState } from "react";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { TrustStrip } from "./TrustStrip";
import { CategoriesSection } from "./CategoriesSection";
import { BrandsSection } from "./BrandsSection";
import { QuoteFormSection } from "./QuoteFormSection";
import { AboutSection } from "./AboutSection";
import { FaqSection } from "./FaqSection";
import { LocationContactSection } from "./LocationContactSection";
import { Footer } from "./Footer";
import { MobileActionBar } from "./MobileActionBar";

export function HomeClient() {
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const machineryInputRef = useRef<HTMLInputElement>(null);

  function handleSelectCategory(categoryId: string) {
    setSelectedCategoryId(categoryId);
    const quoteSection = document.getElementById("cerere-oferta");
    quoteSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      machineryInputRef.current?.focus({ preventScroll: true });
    }, 450);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <CategoriesSection onSelectCategory={handleSelectCategory} />
        <BrandsSection />
        <QuoteFormSection
          selectedCategoryId={selectedCategoryId}
          onCategoryChange={setSelectedCategoryId}
          machineryInputRef={machineryInputRef}
        />
        <AboutSection />
        <FaqSection />
        <LocationContactSection />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
