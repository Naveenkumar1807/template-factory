"use client";

import React, { useState } from "react";
import { ScrollProgressBar } from "./ScrollReveal";
import { Navbar } from "./Navbar";
import { HeroSpread } from "./HeroSpread";
import { FestiveOffers } from "./FestiveOffers";
import { CollectionShowcase } from "./CollectionShowcase";
import { LookbookSection } from "./LookbookSection";
import { CraftChronicle } from "./CraftChronicle";
import { ShowroomFooter } from "./ShowroomFooter";
import { WhatsAppModal, type EnquiryContext } from "./WhatsAppModal";
import { WhatsAppFab } from "./WhatsAppFab";

export function JewelleryStorePage() {
  const [activeEnquiry, setActiveEnquiry] = useState<EnquiryContext | null>(
    null
  );

  return (
    <>
      <ScrollProgressBar />
      <Navbar onOpenEnquiry={setActiveEnquiry} />
      <main id="main-content">
        <HeroSpread onOpenEnquiry={setActiveEnquiry} />
        <FestiveOffers onOpenEnquiry={setActiveEnquiry} />
        <CollectionShowcase onOpenEnquiry={setActiveEnquiry} />
        <LookbookSection onOpenEnquiry={setActiveEnquiry} />
        <CraftChronicle />
      </main>
      <ShowroomFooter onOpenEnquiry={setActiveEnquiry} />
      <WhatsAppFab />
      <WhatsAppModal
        enquiry={activeEnquiry}
        onClose={() => setActiveEnquiry(null)}
      />
    </>
  );
}
