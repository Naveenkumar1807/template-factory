"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { TrustStrip } from "./TrustStrip";
import { PackagesSection } from "./PackagesSection";
import { ProcessSection } from "./ProcessSection";
import { GalleryLightbox } from "./GalleryLightbox";
import { TestimonialsSlider } from "./TestimonialsSlider";
import { PricingSection } from "./PricingSection";
import { FaqAccordion } from "./FaqAccordion";
import { EnquiryAndMap } from "./EnquiryAndMap";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function HomeClient() {
  const [selectedCircuit, setSelectedCircuit] = useState("");
  const [selectedTier, setSelectedTier] = useState("");

  const scrollToEnquiry = () => {
    const target = document.getElementById("enquire");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-bg text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <PackagesSection
          onSelectCircuitForEnquiry={(title) => {
            setSelectedCircuit(title);
            scrollToEnquiry();
          }}
        />
        <ProcessSection />
        <GalleryLightbox />
        <TestimonialsSlider />
        <PricingSection
          onSelectTierForEnquiry={(tierName) => {
            setSelectedTier(tierName);
            scrollToEnquiry();
          }}
        />
        <FaqAccordion />
        <EnquiryAndMap
          prefilledCircuit={selectedCircuit}
          prefilledTier={selectedTier}
        />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
