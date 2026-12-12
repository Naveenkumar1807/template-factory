"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSlider() {
  const { testimonials } = siteConfig;
  const [activeIndex, setActiveIndex] = useState(0);

  const items = testimonials.items;
  const current = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="bg-canvas py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold tracking-wide text-accent mb-3">
                {testimonials.eyebrow}
              </p>
              <h2
                id="testimonials-title"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-ink"
              >
                {testimonials.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
                {testimonials.subtitle}
              </p>

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous guest testimonial"
                  className="w-11 h-11 rounded-full bg-surface text-ink flex items-center justify-center hover:bg-accent hover:text-accentInk transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next guest testimonial"
                  className="w-11 h-11 rounded-full bg-surface text-ink flex items-center justify-center hover:bg-accent hover:text-accentInk transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
                <div
                  className="ml-3 flex items-center gap-2"
                  role="tablist"
                  aria-label="Testimonial slides"
                >
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Show testimonial ${idx + 1} from ${item.guestName}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        idx === activeIndex
                          ? "w-7 bg-accent"
                          : "w-2 bg-border hover:bg-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <article
                aria-live="polite"
                className="rounded-3xl bg-surface/80 p-8 sm:p-10 lg:p-12 shadow-sm space-y-6"
              >
                <Quote
                  className="w-9 h-9 text-accent/70"
                  aria-hidden="true"
                />
                <blockquote className="font-display italic text-xl sm:text-2xl lg:text-[1.65rem] leading-relaxed text-ink">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
                <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-xl font-semibold text-ink">
                      {current.guestName}
                    </p>
                    <p className="text-sm text-muted">
                      {current.occasion} · {current.city}
                    </p>
                  </div>
                  <span className="px-4 py-1.5 rounded-full bg-card text-xs font-semibold text-accent shadow-sm">
                    {current.ritual}
                  </span>
                </div>
              </article>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
