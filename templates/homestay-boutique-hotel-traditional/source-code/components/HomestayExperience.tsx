"use client";

import { useState } from "react";
import { siteConfig } from "@/site.config";
import { AvailabilityAndMap } from "./AvailabilityAndMap";
import { FaqAccordion } from "./FaqAccordion";
import { Footer } from "./Footer";
import { GalleryLightbox } from "./GalleryLightbox";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { PricingSection } from "./PricingSection";
import { RoomsSection } from "./RoomsSection";
import { SmoothScroll } from "./SmoothScroll";
import { StorySection } from "./StorySection";
import { TestimonialsSlider } from "./TestimonialsSlider";
import { Toast, type ToastState } from "./Toast";
import { TrustStrip } from "./TrustStrip";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function HomestayExperience() {
  const [selectedRoomId, setSelectedRoomId] = useState(
    siteConfig.rooms.items[0].id
  );
  const [preferredStayMode, setPreferredStayMode] = useState<
    "weekday" | "weekend"
  >("weekday");
  const [toast, setToast] = useState<ToastState | null>(null);

  const handleShowToast = (nextToast: ToastState) => {
    setToast(nextToast);
    window.setTimeout(() => {
      setToast((curr) => (curr?.title === nextToast.title ? null : curr));
    }, 6000);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SmoothScroll />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-indigo focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <RoomsSection onSelectRoom={setSelectedRoomId} />
        <StorySection />
        <GalleryLightbox />
        <TestimonialsSlider />
        <PricingSection
          onSelectPackage={(roomId, stayMode) => {
            setSelectedRoomId(roomId);
            setPreferredStayMode(stayMode);
          }}
        />
        <FaqAccordion />
        <AvailabilityAndMap
          selectedRoomId={selectedRoomId}
          onChangeRoomId={setSelectedRoomId}
          preferredStayMode={preferredStayMode}
          onShowToast={handleShowToast}
        />
      </main>

      <Footer />
      <WhatsAppFloat />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
