"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, type BatchShift } from "@/site.config";
import { Reveal } from "@/components/Reveal";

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
      className="bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {timetableSection.eyebrow}
              </p>
              <h2
                id="timetable-heading"
                className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
              >
                {timetableSection.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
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
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? "bg-accent text-accent-ink"
                        : "bg-canvas text-muted ring-1 ring-rule/70 hover:text-ink"
                    }`}
                  >
                    {shift.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-12 overflow-hidden rounded-3xl bg-canvas ring-1 ring-rule/60">
            {/* Desktop Table Header */}
            <div className="hidden grid-cols-12 border-b border-rule/60 bg-surface-alt/60 px-6 py-4 text-xs font-semibold uppercase tracking-[0.1em] text-muted md:grid">
              <div className="col-span-2">Batch</div>
              <div className="col-span-4">Cohort &amp; Days</div>
              <div className="col-span-3">Timing &amp; Wing</div>
              <div className="col-span-3 text-right">Availability</div>
            </div>

            <div className="divide-y divide-rule/60">
              {filteredBatches.map((batch) => {
                const lowSeats = batch.seatsRemaining <= 4;
                return (
                  <div
                    key={batch.id}
                    className="grid grid-cols-1 gap-4 px-6 py-6 transition-colors hover:bg-surface/40 md:grid-cols-12 md:items-center"
                  >
                    <div className="flex items-center gap-2.5 md:col-span-2 md:flex-col md:items-start md:gap-1.5">
                      <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-semibold tabular-nums text-ink ring-1 ring-rule/60">
                        {batch.batchCode}
                      </span>
                      <span className="text-xs text-muted">
                        {batch.scheduleType}
                      </span>
                    </div>

                    <div className="md:col-span-4">
                      <p className="text-base font-medium leading-snug text-ink">
                        {batch.courseTitle}
                      </p>
                      <p className="mt-1 text-sm text-muted">{batch.days}</p>
                      <p className="mt-0.5 text-sm text-muted">
                        Mentor: {batch.facultyLead}
                      </p>
                    </div>

                    <div className="md:col-span-3">
                      <p className="text-sm font-semibold tabular-nums text-ink">
                        {batch.timing}
                      </p>
                      <p className="mt-1 text-sm text-muted">{batch.wing}</p>
                    </div>

                    <div className="flex items-center justify-between gap-3 md:col-span-3 md:flex-col md:items-end">
                      <span
                        className={`text-sm font-medium tabular-nums ${
                          lowSeats ? "text-accent" : "text-muted"
                        }`}
                      >
                        {batch.seatsRemaining} seats left
                      </span>
                      <a
                        href="#demo-booking"
                        onClick={() => onSelectBatch(batch.courseId, batch.id)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-sm font-medium text-ink ring-1 ring-rule/70 transition-colors hover:bg-accent hover:text-accent-ink hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <span>Join Demo</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
