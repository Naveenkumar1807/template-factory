"use client";

import { useState } from "react";
import { Award } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ScrollReveal } from "@/components/ScrollReveal";

export function ResultsHonours() {
  const { resultsSection } = siteConfig;
  const [selectedYear, setSelectedYear] = useState(
    resultsSection.years[0]?.year ?? "2026"
  );

  const activeData =
    resultsSection.years.find((y) => y.year === selectedYear) ??
    resultsSection.years[0];

  if (!activeData) return null;

  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="border-b border-rule bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {resultsSection.index}
              </p>
              <h2
                id="results-heading"
                className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
              >
                {resultsSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {resultsSection.subtitle}
              </p>
            </div>

            <div
              role="group"
              aria-label="Select exam year"
              className="flex items-center gap-2"
            >
              {resultsSection.years.map((item) => {
                const isActive = item.year === activeData.year;
                return (
                  <button
                    key={item.year}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedYear(item.year)}
                    className={`border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-rule bg-surface text-muted hover:border-ink hover:text-ink"
                    }`}
                  >
                    {item.year} Cohort
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Cohort Audit Ledger */}
          <ScrollReveal className="lg:col-span-4">
            <div className="border border-rule bg-surface p-6">
              <div className="flex items-center justify-between border-b border-rule pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  {activeData.headline}
                </span>
                <Award className="h-4 w-4 text-highlight" aria-hidden="true" />
              </div>

              <dl className="divide-y divide-rule">
                {activeData.ledger.map((metric) => (
                  <div key={metric.label} className="py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-sm font-medium text-ink">
                        {metric.label}
                      </dt>
                      <dd className="font-serif text-2xl font-medium text-ink tabular-nums">
                        {metric.value}
                      </dd>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </dl>

              <p className="mt-4 border-t border-rule pt-4 text-xs leading-relaxed text-muted">
                {resultsSection.disclaimer}
              </p>
            </div>
          </ScrollReveal>

          {/* Right Toppers Honour Roll */}
          <div className="space-y-5 lg:col-span-8">
            {activeData.toppers.map((topper, idx) => (
              <ScrollReveal
                key={topper.id}
                delayMs={idx * 70}
                className="border border-rule bg-surface p-6 transition-colors hover:border-ink/40"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-rule pb-5 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center border border-ink bg-canvas font-serif text-lg font-medium text-ink"
                    >
                      {topper.initials}
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {topper.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs uppercase tracking-wider text-accent">
                        {topper.exam}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {topper.previousSchool} →{" "}
                        <span className="font-medium text-ink">
                          {topper.destination}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <p className="font-serif text-2xl font-medium text-ink tabular-nums">
                      {topper.score}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-medium text-highlight">
                      {topper.rankOrPercentile}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <blockquote className="text-sm italic leading-relaxed text-muted">
                    “{topper.quote}”
                  </blockquote>
                  <span className="shrink-0 border border-rule bg-canvas px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink">
                    {topper.subjectBreakdown}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
