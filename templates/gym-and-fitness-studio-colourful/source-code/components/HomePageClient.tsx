"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DisciplinesSection } from "@/components/DisciplinesSection";
import { TimetableSection } from "@/components/TimetableSection";
import { TrainersSection } from "@/components/TrainersSection";
import { PricingSection } from "@/components/PricingSection";
import { BmiCalculatorSection } from "@/components/BmiCalculatorSection";
import { LocationContactSection } from "@/components/LocationContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export function HomePageClient() {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>("ALL");

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <DisciplinesSection onSelectDiscipline={setSelectedDiscipline} />
        <TimetableSection
          selectedDiscipline={selectedDiscipline}
          onSelectDiscipline={setSelectedDiscipline}
        />
        <TrainersSection />
        <PricingSection />
        <BmiCalculatorSection />
        <LocationContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
