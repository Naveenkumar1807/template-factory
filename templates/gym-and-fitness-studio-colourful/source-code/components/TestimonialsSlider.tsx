"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSlider() {
  const { testimonials } = siteConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const items = testimonials.items;
  const current = items[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="stories"
      className="border-b border-border bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                {testimonials.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {testimonials.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5">
              {testimonials.subheading}
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-12">
            {/* Quote Panel */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-8 lg:p-12">
              <div>
                <Quote className="h-9 w-9 text-accent" aria-hidden="true" />
                <blockquote className="mt-6 font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                <div className="flex items-center gap-2" role="tablist" aria-label="Select member story">
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Story by ${item.name}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        idx === activeIndex
                          ? "w-8 bg-accent"
                          : "w-2.5 bg-border hover:bg-muted"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous member story"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next member story"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Member Profile & Measurable Result */}
            <div className="flex flex-col justify-between border-t border-border bg-surface p-7 sm:p-10 lg:col-span-4 lg:border-l lg:border-t-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {current.program}
                </p>
                <p className="mt-3 font-display text-2xl font-extrabold text-ink">
                  {current.name}
                </p>
                <p className="mt-1 text-sm text-muted">{current.role}</p>
              </div>

              <div className="mt-8 rounded-2xl border border-border bg-card p-5">
                <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  Verified Milestone
                </span>
                <p className="mt-1.5 font-display text-xl font-bold text-ink tabular-nums">
                  {current.result}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
