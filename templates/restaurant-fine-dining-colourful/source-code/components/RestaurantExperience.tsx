"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import TrustStrip from "./TrustStrip";
import ChefsSpecials from "./ChefsSpecials";
import MenuSection from "./MenuSection";
import ProcessSection from "./ProcessSection";
import GalleryLightbox from "./GalleryLightbox";
import TestimonialsSlider from "./TestimonialsSlider";
import PricingSection, { type ReservationPrefill } from "./PricingSection";
import FaqAccordion from "./FaqAccordion";
import ReservationAndMap from "./ReservationAndMap";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import SmoothScroll from "./SmoothScroll";
import { ToastProvider } from "./Toast";

export default function RestaurantExperience() {
  const [reservationPrefill, setReservationPrefill] = useState<ReservationPrefill | null>(
    null
  );

  const handleSelectTastingFromMenu = () => {
    setReservationPrefill({
      dietary: "Mixed (Veg & Non-Veg)",
      seatingZone: "Chef's Hearth Counter",
      partySize: "2 Guests",
      notes: "Booking 7-Course Chef's Counter Tasting",
    });
  };

  return (
    <ToastProvider>
      <SmoothScroll />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden">
        <Navbar />
        <main id="main-content" className="flex-1">
          <HeroSection />
          <TrustStrip />
          <ChefsSpecials />
          <MenuSection onSelectTasting={handleSelectTastingFromMenu} />
          <ProcessSection />
          <GalleryLightbox />
          <TestimonialsSlider />
          <PricingSection onSelectPackage={setReservationPrefill} />
          <FaqAccordion />
          <ReservationAndMap prefill={reservationPrefill} />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </ToastProvider>
  );
}
