"use client";

import { useCallback, useState } from "react";
import { siteConfig } from "@/site.config";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { CoursesSection } from "@/components/CoursesSection";
import { BatchTimetable } from "@/components/BatchTimetable";
import { ProcessSection } from "@/components/ProcessSection";
import { ResultsAndGallery } from "@/components/ResultsAndGallery";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { DemoBookingAndMap } from "@/components/DemoBookingAndMap";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  const [selectedCourseId, setSelectedCourseId] = useState(
    siteConfig.coursesSection.items[0]?.id ?? "jee-integrated-2yr"
  );
  const [selectedBatchId, setSelectedBatchId] = useState(
    siteConfig.timetableSection.batches[0]?.id ?? "batch-j1-morn"
  );

  const handleSelectCourse = useCallback((courseId: string) => {
    setSelectedCourseId(courseId);
    const firstBatch = siteConfig.timetableSection.batches.find(
      (b) => b.courseId === courseId
    );
    if (firstBatch) {
      setSelectedBatchId(firstBatch.id);
    }
  }, []);

  const handleSelectBatch = useCallback((courseId: string, batchId: string) => {
    setSelectedCourseId(courseId);
    setSelectedBatchId(batchId);
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <CoursesSection onSelectCourse={handleSelectCourse} />
        <BatchTimetable onSelectBatch={handleSelectBatch} />
        <ProcessSection />
        <ResultsAndGallery />
        <TestimonialsSlider />
        <PricingSection onSelectCourse={handleSelectCourse} />
        <FaqAccordion />
        <DemoBookingAndMap
          selectedCourseId={selectedCourseId}
          selectedBatchId={selectedBatchId}
          onCourseChange={handleSelectCourse}
          onBatchChange={setSelectedBatchId}
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
