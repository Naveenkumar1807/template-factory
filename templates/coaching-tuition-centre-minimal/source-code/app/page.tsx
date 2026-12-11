"use client";

import { useCallback, useState } from "react";
import { siteConfig } from "@/site.config";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { HeroBento } from "@/components/HeroBento";
import { CoursesBento } from "@/components/CoursesBento";
import { BatchTimetable } from "@/components/BatchTimetable";
import { ResultsHonours } from "@/components/ResultsHonours";
import { FacultyMethod } from "@/components/FacultyMethod";
import { DemoBookingSection } from "@/components/DemoBookingSection";
import { FaqSection } from "@/components/FaqSection";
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
        <HeroBento />
        <CoursesBento onSelectCourse={handleSelectCourse} />
        <BatchTimetable onSelectBatch={handleSelectBatch} />
        <ResultsHonours />
        <FacultyMethod />
        <DemoBookingSection
          selectedCourseId={selectedCourseId}
          selectedBatchId={selectedBatchId}
          onCourseChange={handleSelectCourse}
          onBatchChange={setSelectedBatchId}
        />
        <FaqSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
