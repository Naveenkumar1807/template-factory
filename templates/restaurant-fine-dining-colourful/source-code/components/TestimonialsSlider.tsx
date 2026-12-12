"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import Reveal from "./Reveal";

export default function TestimonialsSlider() {
  const { testimonialsSection } = siteConfig;
  const items = testimonialsSection.items;
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const current = items[activeIndex] ?? items[0];

  return (
    <section
      id="testimonials"
      aria-label="Guest and critic reviews"
      className="bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {testimonialsSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {testimonialsSection.subtitle}
              </p>

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous guest review"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-card text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next guest review"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-card text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="ml-2 text-sm font-medium tabular-nums text-muted">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-3xl bg-surface p-8 sm:p-10 lg:p-12">
                <Quote className="h-8 w-8 text-accent" aria-hidden="true" />

                <blockquote className="mt-6 font-display text-2xl font-normal leading-snug text-ink sm:text-3xl">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-8 flex flex-col justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-base font-semibold text-ink">{current.author}</p>
                    <p className="text-sm text-muted">
                      {current.role} · {current.occasion}
                    </p>
                  </div>

                  <div className="flex items-center gap-2" role="tablist" aria-label="Select review">
                    {items.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        aria-label={`Show review by ${item.author}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIndex
                            ? "w-7 bg-accent"
                            : "w-2 bg-hairline hover:bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
