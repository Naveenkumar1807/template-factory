"use client";

import React, { useState } from "react";
import { siteConfig } from "@/site.config";
import { Header } from "@/components/Header";
import { HeroBento } from "@/components/HeroBento";
import { DestinationsBento } from "@/components/DestinationsBento";
import { PackagesItinerary } from "@/components/PackagesItinerary";
import { TravelStylesStrip } from "@/components/TravelStylesStrip";
import { StoriesAndEnquiry } from "@/components/StoriesAndEnquiry";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export function HomeClient() {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(siteConfig.packages[0].id);
  const [prefilledDestination, setPrefilledDestination] = useState<string>(
    siteConfig.destinations[0].name
  );

  return (
    <div className="min-h-screen bg-bg text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-accent-ink"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <HeroBento onSelectPackage={setSelectedPackageId} />

        <DestinationsBento
          onExplorePackage={setSelectedPackageId}
          onEnquireDestination={setPrefilledDestination}
        />

        <PackagesItinerary
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
          onEnquirePackage={setPrefilledDestination}
        />

        <TravelStylesStrip />

        <StoriesAndEnquiry prefilledDestination={prefilledDestination} />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
