"use client";

import { useState } from "react";
import { siteConfig } from "@/site.config";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MasonryGallery } from "@/components/MasonryGallery";
import { AboutSection } from "@/components/AboutSection";
import { PackagesSection } from "@/components/PackagesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function PortfolioApp() {
  const [selectedPackageId, setSelectedPackageId] = useState(
    siteConfig.packagesSection.tiers[1]?.id ?? ""
  );
  const [selectedShootCategory, setSelectedShootCategory] = useState("");

  return (
    <div className="darkroom-mesh min-h-screen bg-gallery-bg text-gallery-text">
      <CursorSpotlight />
      <Header />
      <main id="main-content">
        <HeroSection />
        <MasonryGallery onSelectShootCategory={setSelectedShootCategory} />
        <AboutSection />
        <PackagesSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />
        <TestimonialsSection />
        <BookingSection
          selectedPackageId={selectedPackageId}
          selectedShootCategory={selectedShootCategory}
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
