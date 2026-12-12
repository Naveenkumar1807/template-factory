"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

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
      id="testimonials"
      aria-label="Patron testimonials"
      className="border-b border-hairline bg-onyx py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-brass">
                {testimonials.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
                {testimonials.heading}
              </h2>
              <p className="text-base leading-relaxed text-ash sm:text-lg">
                {testimonials.subcopy}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-obsidian text-ivory transition-colors hover:border-brass hover:text-brass"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-obsidian text-ivory transition-colors hover:border-brass hover:text-brass"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="rounded-3xl bg-obsidian p-8 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <Quote
                className="h-8 w-8 text-brass/80"
                aria-hidden="true"
              />

              <blockquote className="mt-6 font-display text-2xl italic leading-relaxed text-ivory sm:text-3xl lg:text-4xl">
                “{current.quote}”
              </blockquote>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-base font-semibold text-ivory">
                    {current.clientName}
                  </p>
                  <p className="mt-0.5 text-sm text-ash">
                    {current.city} · {current.commissionedPiece}
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Choose patron testimonial"
                  className="flex items-center gap-2"
                >
                  {items.map((item, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`Testimonial from ${item.clientName}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          isSelected
                            ? "w-8 bg-brass"
                            : "w-2.5 bg-hairline hover:bg-ash"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
