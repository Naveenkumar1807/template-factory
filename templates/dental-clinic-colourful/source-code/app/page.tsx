"use client";

import React, { useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgressBar } from "@/components/Reveal";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { TreatmentDirectory } from "@/components/TreatmentDirectory";
import { ProcessSection } from "@/components/ProcessSection";
import { DoctorProfiles } from "@/components/DoctorProfiles";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { AppointmentAndLocation } from "@/components/AppointmentAndLocation";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedTreatment, setSelectedTreatment] = useState("");

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SmoothScroll />
      <ScrollProgressBar />
      <Navbar />
      <main>
        <HeroSection />
        <TrustStrip />
        <TreatmentDirectory onSelectTreatment={setSelectedTreatment} />
        <ProcessSection />
        <DoctorProfiles onSelectDoctor={setSelectedDoctor} />
        <GalleryLightbox />
        <TestimonialsSlider />
        <PricingSection onSelectPlan={setSelectedTreatment} />
        <FaqAccordion />
        <AppointmentAndLocation
          preselectedDoctor={selectedDoctor}
          preselectedTreatment={selectedTreatment}
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
