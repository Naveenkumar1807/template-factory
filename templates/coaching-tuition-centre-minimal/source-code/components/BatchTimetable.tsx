"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, type BatchShift } from "@/site.config";
import { ScrollReveal } from "@/components/ScrollReveal";

interface BatchTimetableProps {
  onSelectBatch: (courseId: string, batchId: string) => void;
}

export function BatchTimetable({ onSelectBatch }: BatchTimetableProps) {
  const { timetableSection } = siteConfig;
  const [activeShift, setActiveShift] = useState<"All" | BatchShift>("All");

  const filteredBatches =
    activeShift === "All"
      ? timetableSection.batches
      : timetableSection.batches.filter((b) => b.shift === activeShift);

  return (
    <section
      id="timetable"
      aria-labelledby="timetable-heading"
      className="border-b border-rule bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {timetableSection.index}
              </p>
              <h2
                id="timetable-heading"
                className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
              >
                {timetableSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {timetableSection.subtitle}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter batches by shift"
              className="flex flex-wrap gap-2"
            >
              {timetableSection.shifts.map((shift) => {
                const isActive = activeShift === shift.id;
                return (
                  <button
                    key={shift.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveShift(shift.id)}
                    className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-rule bg-canvas text-muted hover:border-ink hover:text-ink"
                    }`}
                  >
                    {shift.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Architectural Classroom Visual */}
          <ScrollReveal className="lg:col-span-4">
            <div className="border border-rule bg-canvas">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                <Image
                  src={timetableSection.classroomImage.src}
                  alt={timetableSection.classroomImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-rule p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {timetableSection.classroomImage.caption}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Morning batches finish before 08:45 AM for Bengaluru school commutes; afternoon batches begin after 04:00 PM with 15-minute study warmups.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Schedule Ledger */}
          <ScrollReveal delayMs={80} className="lg:col-span-8">
            <div className="border border-rule bg-canvas">
              {/* Desktop Table Header */}
              <div className="hidden grid-cols-12 border-b border-rule bg-surface-alt px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted md:grid">
                <div className="col-span-2">Batch</div>
                <div className="col-span-4">Cohort &amp; Days</div>
                <div className="col-span-3">Timing &amp; Wing</div>
                <div className="col-span-3 text-right">Availability</div>
              </div>

              <div className="divide-y divide-rule">
                {filteredBatches.map((batch) => {
                  const lowSeats = batch.seatsRemaining <= 4;
                  return (
                    <div
                      key={batch.id}
                      className="grid grid-cols-1 gap-4 p-5 transition-colors hover:bg-surface/60 md:grid-cols-12 md:items-center"
                    >
                      <div className="md:col-span-2">
                        <span className="inline-block border border-rule bg-surface px-2.5 py-1 font-mono text-xs font-medium text-ink">
                          {batch.batchCode}
                        </span>
                      </div>

                      <div className="md:col-span-4">
                        <p className="font-medium text-ink leading-snug">
                          {batch.courseTitle}
                        </p>
                        <p className="mt-1 font-mono text-xs text-muted">
                          {batch.days}
                        </p>
                        <p className="mt-0.5 text-xs text-muted">
                          Lead: {batch.facultyLead}
                        </p>
                      </div>

                      <div className="md:col-span-3">
                        <p className="font-mono text-xs font-medium text-ink">
                          {batch.timing}
                        </p>
                        <p className="mt-1 text-xs text-muted">{batch.wing}</p>
                      </div>

                      <div className="flex items-center justify-between gap-3 md:col-span-3 md:flex-col md:items-end">
                        <span
                          className={`font-mono text-xs font-medium ${
                            lowSeats ? "text-highlight" : "text-accent"
                          }`}
                        >
                          {batch.seatsRemaining} seats left
                        </span>
                        <a
                          href="#demo-booking"
                          onClick={() => onSelectBatch(batch.courseId, batch.id)}
                          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-ink underline-offset-4 hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <span>Join Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
