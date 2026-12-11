"use client";

import React, { useState } from "react";
import { PropertyCategory, PropertyListing } from "@/site.config";
import { Navbar } from "./Navbar";
import { HeroBento } from "./HeroBento";
import { PropertyShowcase } from "./PropertyShowcase";
import { PropertyDossierModal } from "./PropertyDossierModal";
import { EmiCalculator } from "./EmiCalculator";
import { NeighbourhoodBento } from "./NeighbourhoodBento";
import { AdvisoryCovenant } from "./AdvisoryCovenant";
import { EnquiryFooter } from "./EnquiryFooter";
import { WhatsAppFab } from "./WhatsAppFab";

export function RealEstatePage() {
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory>("All");
  const [activeDossier, setActiveDossier] = useState<PropertyListing | null>(null);
  const [emiProperty, setEmiProperty] = useState<PropertyListing | null>(null);
  const [enquiryProperty, setEnquiryProperty] = useState<PropertyListing | null>(null);

  const handlePrefillEmi = (property: PropertyListing) => {
    setEmiProperty(property);
    const el = document.getElementById("emi-calculator");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleRequestTour = (property: PropertyListing) => {
    setEnquiryProperty(property);
    const el = document.getElementById("enquiry");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main id="main-content">
        <HeroBento
          onSelectMandate={setActiveDossier}
          onPrefillEmi={handlePrefillEmi}
        />
        <PropertyShowcase
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onSelectMandate={setActiveDossier}
          onPrefillEmi={handlePrefillEmi}
          onRequestTour={handleRequestTour}
        />
        <EmiCalculator
          linkedProperty={emiProperty}
          onClearLinkedProperty={() => setEmiProperty(null)}
        />
        <NeighbourhoodBento onFilterByMarket={setSelectedCategory} />
        <AdvisoryCovenant />
      </main>
      <EnquiryFooter
        selectedProperty={enquiryProperty}
        onClearProperty={() => setEnquiryProperty(null)}
      />
      <WhatsAppFab />
      <PropertyDossierModal
        property={activeDossier}
        onClose={() => setActiveDossier(null)}
        onPrefillEmi={handlePrefillEmi}
        onRequestTour={handleRequestTour}
      />
    </div>
  );
}
