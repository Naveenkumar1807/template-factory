"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function TestimonialsSlider() {
  const { testimonials } = siteConfig;
  const [activeIdx, setActiveIdx] = useState(0);
  const total = testimonials.items.length;
  const current = testimonials.items[activeIdx] ?? testimonials.items[0];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-y border-hairline bg-surface/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <h2
                id="testimonials-heading"
                className="font-display text-3xl font-normal leading-tight text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                {testimonials.heading}
              </h2>
              <p className="mt-3 text-base text-muted sm:text-lg">
                {testimonials.intro}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous guest review"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-card text-ink transition-colors hover:border-indigo hover:text-indigo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next guest review"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-card text-ink transition-colors hover:border-indigo hover:text-indigo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          aria-live="polite"
          className="mt-10 rounded-3xl border border-hairline bg-card p-8 sm:p-12"
        >
          <div className="flex items-center gap-1.5 text-indigo">
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            <span className="text-sm font-semibold tabular-nums">
              {current.rating}
            </span>
          </div>

          <blockquote className="mt-6">
            <p className="font-display text-2xl font-normal leading-snug text-ink sm:text-3xl">
              &ldquo;{current.quote}&rdquo;
            </p>
          </blockquote>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-base font-semibold text-ink">
                {current.guestName}
              </p>
              <p className="text-sm text-muted">{current.origin}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-sm font-medium text-indigo">
                {current.suiteStayed}
              </p>
              <p className="text-sm text-muted">{current.staySeason}</p>
            </div>
          </div>
        </div>

        {/* Pagination Dots */}
        <div
          role="tablist"
          aria-label="Choose a guest review"
          className="mt-6 flex items-center justify-center gap-2.5"
        >
          {testimonials.items.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Review by ${item.guestName}`}
                onClick={() => setActiveIdx(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  active
                    ? "w-8 bg-indigo"
                    : "w-2.5 bg-hairline hover:bg-indigo/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
