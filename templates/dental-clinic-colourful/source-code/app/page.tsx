"use client";

import React, { useState } from "react";
import { ScrollProgressRibbon } from "@/components/ScrollReveal";
import { Navbar } from "@/components/Navbar";
import { EditorialHero } from "@/components/EditorialHero";
import { TreatmentDirectory } from "@/components/TreatmentDirectory";
import { ClinicalStandards } from "@/components/ClinicalStandards";
import { DoctorProfiles } from "@/components/DoctorProfiles";
import { CareStoriesAndFaq } from "@/components/CareStoriesAndFaq";
import { AppointmentAndLocation } from "@/components/AppointmentAndLocation";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedTreatment, setSelectedTreatment] = useState("");

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <ScrollProgressRibbon />
      <Navbar />
      <main>
        <EditorialHero />
        <TreatmentDirectory onSelectTreatment={setSelectedTreatment} />
        <ClinicalStandards />
        <DoctorProfiles onSelectDoctor={setSelectedDoctor} />
        <CareStoriesAndFaq />
        <AppointmentAndLocation
          preselectedDoctor={selectedDoctor}
          preselectedTreatment={selectedTreatment}
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
