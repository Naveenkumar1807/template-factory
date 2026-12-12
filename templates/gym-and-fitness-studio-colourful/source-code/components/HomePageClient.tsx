"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { DisciplinesAndTimetable } from "@/components/DisciplinesAndTimetable";
import { ProcessSection } from "@/components/ProcessSection";
import { GalleryAndTrainers } from "@/components/GalleryAndTrainers";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { PricingSection } from "@/components/PricingSection";
import { BmiCalculatorSection } from "@/components/BmiCalculatorSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LocationContactSection } from "@/components/LocationContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ToastProvider } from "@/components/Toast";

export function HomePageClient() {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>("ALL");

  return (
    <ToastProvider>
      <SmoothScroll />
      <div className="min-h-screen bg-canvas text-ink">
        <Navbar />
        <main>
          <HeroSection />
          <TrustStrip />
          <DisciplinesAndTimetable
            selectedDiscipline={selectedDiscipline}
            onSelectDiscipline={setSelectedDiscipline}
          />
          <ProcessSection />
          <GalleryAndTrainers />
          <TestimonialsSlider />
          <PricingSection />
          <BmiCalculatorSection />
          <FaqAccordion />
          <LocationContactSection />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </ToastProvider>
  );
}
