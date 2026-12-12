"use client";

import React, { useCallback, useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { ServiceMenu } from "@/components/ServiceMenu";
import { ProcessSection } from "@/components/ProcessSection";
import { BeforeAfterAndGallery } from "@/components/BeforeAfterAndGallery";
import { StylistAtelier } from "@/components/StylistAtelier";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { BridalPackages } from "@/components/BridalPackages";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingConcierge } from "@/components/BookingConcierge";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Toast, type ToastState } from "@/components/Toast";

export function SalonPageClient() {
  const [selectedService, setSelectedService] = useState("");
  const [toast, setToast] = useState<ToastState | null>(null);

  const notify = useCallback((title: string, description?: string) => {
    setToast({ id: Date.now(), title, description });
  }, []);

  const handleSelectService = useCallback(
    (serviceName: string) => {
      setSelectedService(serviceName);
      notify("Ritual selected", `${serviceName} pre-filled in your booking brief.`);
    },
    [notify]
  );

  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <ServiceMenu onSelectService={handleSelectService} />
        <ProcessSection />
        <BeforeAfterAndGallery onSelectRitual={handleSelectService} />
        <StylistAtelier />
        <TestimonialsSlider />
        <BridalPackages onSelectPackage={handleSelectService} />
        <FaqAccordion />
        <BookingConcierge selectedService={selectedService} onNotify={notify} />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
