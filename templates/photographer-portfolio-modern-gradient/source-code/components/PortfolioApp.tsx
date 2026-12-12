"use client";

import { useState } from "react";
import { siteConfig, type GalleryCategory } from "@/site.config";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { FeaturedStories } from "@/components/FeaturedStories";
import { ProcessSection } from "@/components/ProcessSection";
import { MasonryGallery } from "@/components/MasonryGallery";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { PackagesSection } from "@/components/PackagesSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function PortfolioApp() {
  const [selectedPackageId, setSelectedPackageId] = useState(
    siteConfig.packagesSection.tiers[4]?.id ??
      siteConfig.packagesSection.tiers[0]?.id ??
      ""
  );
  const [activeGalleryCategory, setActiveGalleryCategory] =
    useState<GalleryCategory>("All");
  const [selectedShootCategory, setSelectedShootCategory] = useState("");

  return (
    <div className="darkroom-mesh min-h-screen bg-gallery-bg text-gallery-text">
      <CursorSpotlight />
      <Header />
      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <FeaturedStories onSelectStoryCategory={setActiveGalleryCategory} />
        <ProcessSection />
        <MasonryGallery
          activeCategory={activeGalleryCategory}
          onCategoryChange={setActiveGalleryCategory}
          onSelectShootCategory={setSelectedShootCategory}
        />
        <TestimonialsSlider />
        <PackagesSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />
        <FaqAccordion />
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
