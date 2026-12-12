"use client";

import React, { useCallback, useState } from "react";
import { SmoothScroll } from "./SmoothScroll";
import { ScrollProgressBar } from "./Reveal";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { TrustStrip } from "./TrustStrip";
import { CollectionShowcase } from "./CollectionShowcase";
import { ProcessSection } from "./ProcessSection";
import { LookbookLightbox } from "./LookbookLightbox";
import { TestimonialsSlider } from "./TestimonialsSlider";
import { PricingAndFestiveOffers } from "./PricingAndFestiveOffers";
import { FaqAccordion } from "./FaqAccordion";
import { ShowroomBookingAndMap } from "./ShowroomBookingAndMap";
import { ShowroomFooter } from "./ShowroomFooter";
import { WhatsAppModal, type EnquiryContext } from "./WhatsAppModal";
import { WhatsAppFab } from "./WhatsAppFab";
import { Toast, type ToastMessage } from "./Toast";

export function JewelleryStorePage() {
  const [activeEnquiry, setActiveEnquiry] = useState<EnquiryContext | null>(
    null
  );
  const [prefilledSelection, setPrefilledSelection] = useState("");
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((title: string, description?: string) => {
    const id = Date.now();
    setToast({ id, title, description });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 5500);
  }, []);

  const handleSelectOfferPrefill = useCallback(
    (offerName: string) => {
      setPrefilledSelection(offerName);
      showToast(
        "Privilege selected for viewing",
        `${offerName} has been added to your salon appointment request below.`
      );
    },
    [showToast]
  );

  return (
    <>
      <SmoothScroll />
      <ScrollProgressBar />
      <Navbar onOpenEnquiry={setActiveEnquiry} />
      <main id="main-content">
        <HeroSection onOpenEnquiry={setActiveEnquiry} />
        <TrustStrip />
        <CollectionShowcase onOpenEnquiry={setActiveEnquiry} />
        <ProcessSection />
        <LookbookLightbox onOpenEnquiry={setActiveEnquiry} />
        <TestimonialsSlider />
        <PricingAndFestiveOffers
          onSelectOfferPrefill={handleSelectOfferPrefill}
          onOpenEnquiry={setActiveEnquiry}
        />
        <FaqAccordion />
        <ShowroomBookingAndMap
          prefilledSelection={prefilledSelection}
          onShowToast={showToast}
        />
      </main>
      <ShowroomFooter />
      <WhatsAppFab />
      <WhatsAppModal
        enquiry={activeEnquiry}
        onClose={() => setActiveEnquiry(null)}
      />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
