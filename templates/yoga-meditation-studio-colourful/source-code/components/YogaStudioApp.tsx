"use client";

import React, { useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { StickyPracticeStory } from "@/components/StickyPracticeStory";
import { ClassScheduleSection } from "@/components/ClassScheduleSection";
import { InstructorLineage } from "@/components/InstructorLineage";
import { ProcessSection } from "@/components/ProcessSection";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { VisitAndBookSection } from "@/components/VisitAndBookSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export function YogaStudioApp() {
  const [selectedProgram, setSelectedProgram] = useState("First Courtyard Trial (₹499)");

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SmoothScroll />
      <Navbar />
      <main>
        <HeroSection onSelectSession={setSelectedProgram} />
        <TrustStrip />
        <StickyPracticeStory />
        <ClassScheduleSection onReserveClass={setSelectedProgram} />
        <InstructorLineage onSelectInstructor={setSelectedProgram} />
        <ProcessSection />
        <GalleryLightbox />
        <TestimonialsSlider />
        <PricingSection onSelectPlan={setSelectedProgram} />
        <FaqAccordion />
        <VisitAndBookSection preselectedProgram={selectedProgram} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
