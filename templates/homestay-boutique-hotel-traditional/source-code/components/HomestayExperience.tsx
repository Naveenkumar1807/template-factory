"use client";

import { useState } from "react";
import { siteConfig } from "@/site.config";
import { AmenitiesLedger } from "./AmenitiesLedger";
import { AvailabilitySection } from "./AvailabilitySection";
import { Footer } from "./Footer";
import { GalleryMosaic } from "./GalleryMosaic";
import { Header } from "./Header";
import { HeroSplit } from "./HeroSplit";
import { RoomsShowcase } from "./RoomsShowcase";
import { StoryChapters } from "./StoryChapters";
import { WhatsAppFab } from "./WhatsAppFab";

export function HomestayExperience() {
  const [selectedRoomId, setSelectedRoomId] = useState(
    siteConfig.rooms.items[0].id
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-indigo focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSplit />
        <StoryChapters />
        <RoomsShowcase onSelectRoom={setSelectedRoomId} />
        <AmenitiesLedger />
        <GalleryMosaic />
        <AvailabilitySection
          selectedRoomId={selectedRoomId}
          onChangeRoomId={setSelectedRoomId}
        />
      </main>

      <Footer />
      <WhatsAppFab />
    </div>
  );
}
