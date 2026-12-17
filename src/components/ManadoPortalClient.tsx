"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { SpotlightSearch } from "./SpotlightSearch";
import { HeroSection } from "./HeroSection";
import { ServicesSection } from "./ServicesSection";
import { SmartCitySection } from "./SmartCitySection";
import { TourismSection } from "./TourismSection";
import { TransparencySection } from "./TransparencySection";
import { NewsSection } from "./NewsSection";
import { LaporSection } from "./LaporSection";
import { Footer } from "./Footer";
import type { NewsArticle, PublicService } from "@/data/manado";

export function ManadoPortalClient() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [lang, setLang] = useState<"id" | "en" | "zh">("id");
  const [selectedService, setSelectedService] = useState<PublicService | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        lang={lang}
        onChangeLang={setLang}
      />

      <SpotlightSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectService={(svc) => setSelectedService(svc)}
        onSelectArticle={(art) => setSelectedArticle(art)}
      />

      <main className="flex-1">
        <HeroSection lang={lang} onSelectService={(svc) => setSelectedService(svc)} />
        <ServicesSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
        <SmartCitySection />
        <TourismSection lang={lang} />
        <TransparencySection />
        <NewsSection
          selectedArticle={selectedArticle}
          onSelectArticle={setSelectedArticle}
        />
        <LaporSection />
      </main>

      <Footer />
    </>
  );
}
