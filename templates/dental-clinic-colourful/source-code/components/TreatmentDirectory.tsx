"use client";

import React, { useState } from "react";
import { ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { siteConfig, TreatmentItem } from "@/site.config";
import { accentBadgeClasses, accentBarClasses } from "@/lib/theme";
import { RevealBlock } from "@/components/ScrollReveal";

interface TreatmentDirectoryProps {
  onSelectTreatment: (treatmentTitle: string) => void;
}

export function TreatmentDirectory({
  onSelectTreatment,
}: TreatmentDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredItems: TreatmentItem[] =
    activeCategory === "All"
      ? siteConfig.treatments.items
      : siteConfig.treatments.items.filter(
          (item) => item.category === activeCategory
        );

  const handleBookTreatment = (title: string) => {
    onSelectTreatment(title);
    const el = document.getElementById("appointment");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="treatments"
      className="border-b border-border bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Editorial Index */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <RevealBlock>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal">
                  Section {siteConfig.treatments.sectionIndex} · Fee Guide
                </span>
                <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
                  {siteConfig.treatments.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {siteConfig.treatments.subheading}
                </p>

                <div
                  role="tablist"
                  aria-label="Filter treatments by specialty"
                  className="mt-7 flex flex-wrap gap-2"
                >
                  {siteConfig.treatments.categories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                      <button
                        key={category}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`rounded-lg border px-3.5 py-2 text-left text-xs font-semibold transition-all ${
                          isActive
                            ? "border-ink bg-ink text-canvas shadow-sm"
                            : "border-border bg-card text-muted hover:border-teal/50 hover:text-ink"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 border border-border bg-card p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Showing{" "}
                    <span className="font-semibold text-ink">
                      {filteredItems.length}
                    </span>{" "}
                    of {siteConfig.treatments.items.length} core procedures
                  </p>
                  <p className="mt-1.5 text-xs text-muted">
                    Select any treatment row to pre-fill the Koramangala booking
                    desk.
                  </p>
                </div>
              </RevealBlock>
            </div>
          </div>

          {/* Numbered Magazine Ledger */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-border border border-border bg-card">
              {filteredItems.map((item, idx) => (
                <RevealBlock key={item.id} delayMs={Math.min(idx * 45, 220)}>
                  <article className="group relative flex flex-col gap-5 p-5 transition-colors hover:bg-surface/55 sm:p-7">
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-1 ${accentBarClasses[item.accent]}`}
                    />

                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-muted">
                            {item.code}
                          </span>
                          <span
                            className={`inline-block border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accentBadgeClasses[item.accent]}`}
                          >
                            {item.category}
                          </span>
                        </div>
                        <h3 className="font-display text-xl text-ink sm:text-2xl">
                          {item.title}
                        </h3>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="font-mono text-base font-semibold text-ink sm:text-lg">
                          {item.priceRange}
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs text-muted">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {item.duration}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-muted">
                      {item.summary}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-4">
                      <div className="space-y-1.5">
                        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
                          <ShieldCheck
                            className="h-3.5 w-3.5 shrink-0 text-teal"
                            aria-hidden="true"
                          />
                          {item.painlessNote}
                        </p>
                        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                          {item.includes.map((inc) => (
                            <li key={inc}>· {inc}</li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleBookTreatment(item.title)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors group-hover:border-teal group-hover:bg-teal group-hover:text-white"
                      >
                        Select for Booking
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
