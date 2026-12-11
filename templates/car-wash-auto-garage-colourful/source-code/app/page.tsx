"use client";

import React, { useState } from "react";
import { siteConfig, type VehicleCategoryId } from "@/site.config";
import { Navbar } from "@/components/Navbar";
import { HeroSplit } from "@/components/HeroSplit";
import { KineticMarquee } from "@/components/KineticMarquee";
import { BeforeAfterBay } from "@/components/BeforeAfterBay";
import { ServicePackages } from "@/components/ServicePackages";
import { PriceListSection } from "@/components/PriceListSection";
import { SlotBookingDesk } from "@/components/SlotBookingDesk";
import { GarageLocationFaq } from "@/components/GarageLocationFaq";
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
        <HeroSplit />
        <KineticMarquee />
        <BeforeAfterBay />
        <ServicePackages onSelectPackage={(id) => setSelectedPackageId(id)} />
        <PriceListSection onBookWithVehicle={(v) => setSelectedVehicleId(v)} />
        <SlotBookingDesk
          preselectedPackageId={selectedPackageId}
          preselectedVehicleId={selectedVehicleId}
        />
        <GarageLocationFaq />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
