"use client";

import React, { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSpread } from "@/components/HeroSpread";
import { PhilosophySpread } from "@/components/PhilosophySpread";
import { ServiceMenu } from "@/components/ServiceMenu";
import { BeforeAfterGallery } from "@/components/BeforeAfterGallery";
import { StylistAtelier } from "@/components/StylistAtelier";
import { BridalPackages } from "@/components/BridalPackages";
import { BookingConcierge } from "@/components/BookingConcierge";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ScrollProgress } from "@/components/ScrollProgress";

export function SalonPageClient() {
  const [selectedService, setSelectedService] = useState("");

  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="main-content">
        <HeroSpread />
        <PhilosophySpread />
        <ServiceMenu onSelectService={setSelectedService} />
        <BeforeAfterGallery onSelectRitual={setSelectedService} />
        <StylistAtelier />
        <BridalPackages onSelectPackage={setSelectedService} />
        <BookingConcierge selectedService={selectedService} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
