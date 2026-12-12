"use client";

import React, { useState } from "react";
import { siteConfig, type VehicleCategoryId } from "@/site.config";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { KineticMarquee } from "@/components/KineticMarquee";
import { ServicePackages } from "@/components/ServicePackages";
import { ProcessSection } from "@/components/ProcessSection";
import { BeforeAfterAndGallery } from "@/components/BeforeAfterAndGallery";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { PriceListSection } from "@/components/PriceListSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SlotBookingAndMap } from "@/components/SlotBookingAndMap";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    siteConfig.packages.items[0]?.id ?? "express-foam"
  );
  const [selectedVehicleId, setSelectedVehicleId] =
    useState<VehicleCategoryId>("hatchback");

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <KineticMarquee />
        <ServicePackages
          selectedVehicleId={selectedVehicleId}
          onVehicleChange={(vehicleId) => setSelectedVehicleId(vehicleId)}
          onSelectPackage={(packageId, vehicleId) => {
            setSelectedPackageId(packageId);
            setSelectedVehicleId(vehicleId);
          }}
        />
        <ProcessSection />
        <BeforeAfterAndGallery />
        <TestimonialsSlider />
        <PriceListSection
          selectedVehicleId={selectedVehicleId}
          onSelectVehicle={(vehicleId) => setSelectedVehicleId(vehicleId)}
          onBookWithVehicle={(vehicleId) => setSelectedVehicleId(vehicleId)}
        />
        <FaqAccordion />
        <SlotBookingAndMap
          preselectedPackageId={selectedPackageId}
          preselectedVehicleId={selectedVehicleId}
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
