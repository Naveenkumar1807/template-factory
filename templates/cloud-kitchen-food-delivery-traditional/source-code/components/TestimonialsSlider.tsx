"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function TestimonialsSlider() {
  const items = siteConfig.testimonialsSection.items;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const current = items[activeIndex];

  return (
    <section
      id="testimonials"
      className="border-b border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-hairline pb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-crimson">
                {siteConfig.testimonialsSection.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.testimonialsSection.title}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous diner review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition hover:border-crimson hover:text-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next diner review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition hover:border-crimson hover:text-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Interactive Slider Card */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Diner testimonials"
          className="mt-10 rounded-3xl bg-surface p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Quote
                className="h-9 w-9 text-crimson/70"
                aria-hidden="true"
              />
              <blockquote className="mt-5 font-display text-2xl font-medium leading-relaxed text-ink sm:text-3xl">
                “{current.quote}”
              </blockquote>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-hairline pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-crimson text-crimson"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <div>
                <p className="font-display text-xl font-bold text-ink">
                  {current.name}
                </p>
                <p className="mt-0.5 text-sm font-medium text-muted">
                  {current.neighbourhood} · {current.channel}
                </p>
              </div>

              <div className="rounded-xl bg-card px-4 py-3 text-sm">
                <span className="text-muted">Ordered: </span>
                <span className="font-semibold text-ink">
                  {current.dishOrdered}
                </span>
              </div>
            </div>
          </div>

          {/* Slide Dots */}
          <div className="mt-8 flex items-center justify-between border-t border-hairline pt-6">
            <div className="flex items-center gap-2">
              {items.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View review ${idx + 1} by ${item.name}`}
                    aria-current={active ? "true" : undefined}
                    className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                      active ? "w-8 bg-crimson" : "w-2.5 bg-hairline hover:bg-muted"
                    }`}
                  />
                );
              })}
            </div>
            <p className="text-sm font-medium tabular-nums text-muted">
              {activeIndex + 1} / {items.length}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
