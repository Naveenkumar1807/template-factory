"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import { BentoTile } from "./BentoTile";
import { Reveal } from "./Reveal";

export function TestimonialsSlider() {
  const items = siteConfig.testimonials.items;
  const [activeIndex, setActiveIndex] = useState(0);

  const current = items[activeIndex];
  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-copper">Client Mandates</p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              {siteConfig.testimonials.heading}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted">
            {siteConfig.testimonials.subheading}
          </p>
        </div>

        <BentoTile className="mt-8 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-copper/15 text-copper">
                  <Quote className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-copper">
                  {current.locality} · {current.mandateType}
                </span>
              </div>

              <blockquote
                aria-live="polite"
                className="mt-6 font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl"
              >
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-hairline pt-6">
                <div>
                  <p className="font-display text-base font-bold text-ink">
                    {current.clientName}
                  </p>
                  <p className="text-sm text-muted">{current.clientRole}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-end">
              <div className="flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show testimonial ${idx + 1} from ${item.clientName}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-8 bg-copper"
                        : "w-2 bg-hairline hover:bg-muted"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="mr-2 text-xs font-semibold text-muted tabular-nums">
                  0{activeIndex + 1} / 0{items.length}
                </span>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-elevated text-ink transition-colors hover:border-copper"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-elevated text-ink transition-colors hover:border-copper"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </BentoTile>
      </Reveal>
    </section>
  );
}
