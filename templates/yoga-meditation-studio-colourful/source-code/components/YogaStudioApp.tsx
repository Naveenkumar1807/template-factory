"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ShalaHero } from "@/components/ShalaHero";
import { StickyPracticeStory } from "@/components/StickyPracticeStory";
import { ClassScheduleSection } from "@/components/ClassScheduleSection";
import { InstructorLineage } from "@/components/InstructorLineage";
import { RetreatPackages } from "@/components/RetreatPackages";
import { SanghaTestimonials } from "@/components/SanghaTestimonials";
import { VisitAndBookSection } from "@/components/VisitAndBookSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export function YogaStudioApp() {
  const [selectedProgram, setSelectedProgram] = useState("First Courtyard Trial (₹499)");

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main>
        <ShalaHero onSelectSession={setSelectedProgram} />
        <StickyPracticeStory />
        <ClassScheduleSection onReserveClass={setSelectedProgram} />
        <InstructorLineage onSelectInstructor={setSelectedProgram} />
        <RetreatPackages onSelectRetreat={setSelectedProgram} />
        <SanghaTestimonials />
        <VisitAndBookSection preselectedProgram={selectedProgram} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
