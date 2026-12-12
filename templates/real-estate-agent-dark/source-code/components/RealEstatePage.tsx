"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AdvisoryTier,
  PropertyCategory,
  PropertyListing,
} from "@/site.config";
import { SmoothScroll } from "./SmoothScroll";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { TrustStrip } from "./TrustStrip";
import { PropertyShowcase } from "./PropertyShowcase";
import { ProcessSection } from "./ProcessSection";
import { GalleryLightbox } from "./GalleryLightbox";
import { TestimonialsSlider } from "./TestimonialsSlider";
import { EmiAndAdvisoryPricing } from "./EmiAndAdvisoryPricing";
import { FaqAccordion } from "./FaqAccordion";
import { EnquiryAndMap } from "./EnquiryAndMap";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";
import { PropertyDossierModal } from "./PropertyDossierModal";
import { Toast, ToastState } from "./Toast";

export function RealEstatePage() {
  const [selectedCategory, setSelectedCategory] =
    useState<PropertyCategory>("All");
  const [activeDossier, setActiveDossier] = useState<PropertyListing | null>(
    null
  );
  const [emiProperty, setEmiProperty] = useState<PropertyListing | null>(null);
  const [enquiryProperty, setEnquiryProperty] =
    useState<PropertyListing | null>(null);
  const [selectedMandateTier, setSelectedMandateTier] =
    useState<AdvisoryTier | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((title: string, description?: string) => {
    setToast({ id: Date.now(), title, description });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const handlePrefillEmi = (property: PropertyListing) => {
    setEmiProperty(property);
    scrollToSection("emi-calculator");
    showToast(
      `EMI Desk Updated (${property.mandateCode})`,
      `Property consideration pre-filled with ${property.title}.`
    );
  };

  const handleRequestTour = (property: PropertyListing) => {
    setEnquiryProperty(property);
    scrollToSection("enquiry");
    showToast(
      `Viewing Brief Prefilled (${property.mandateCode})`,
      `Complete your contact details below to confirm your tour.`
    );
  };

  const handleSelectMandateTier = (tier: AdvisoryTier) => {
    setSelectedMandateTier(tier);
    scrollToSection("enquiry");
    showToast(
      `Advisory Mandate Selected`,
      `${tier.name} (${tier.feeLabel}) pre-filled in your brief.`
    );
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SmoothScroll />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <PropertyShowcase
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onSelectMandate={setActiveDossier}
          onPrefillEmi={handlePrefillEmi}
          onRequestTour={handleRequestTour}
        />
        <ProcessSection />
        <GalleryLightbox />
        <TestimonialsSlider />
        <EmiAndAdvisoryPricing
          linkedProperty={emiProperty}
          onClearLinkedProperty={() => setEmiProperty(null)}
          onSelectMandateTier={handleSelectMandateTier}
        />
        <FaqAccordion />
        <EnquiryAndMap
          selectedProperty={enquiryProperty}
          selectedMandateTier={selectedMandateTier}
          onClearProperty={() => setEnquiryProperty(null)}
          onClearMandateTier={() => setSelectedMandateTier(null)}
          onNotify={showToast}
        />
      </main>
      <Footer />
      <WhatsAppFab />
      <PropertyDossierModal
        property={activeDossier}
        onClose={() => setActiveDossier(null)}
        onPrefillEmi={handlePrefillEmi}
        onRequestTour={handleRequestTour}
      />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
