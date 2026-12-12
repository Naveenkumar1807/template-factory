"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSlider() {
  const { reviews } = siteConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const total = reviews.items.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const currentReview = reviews.items[activeIndex] ?? reviews.items[0];
  const secondaryReview = reviews.items[(activeIndex + 1) % total];

  return (
    <section
      id="reviews"
      aria-label="Customer testimonials"
      className="border-b border-line bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-coral">Driver Stories</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]">
                {reviews.heading}
              </h2>
              <p className="mt-3 text-base text-muted">{reviews.subheading}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous customer review"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-coral hover:text-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next customer review"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-coral hover:text-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") handlePrev();
            if (e.key === "ArrowRight") handleNext();
          }}
        >
          {[currentReview, secondaryReview].map((rev, slotIdx) => (
            <article
              key={`${rev.id}-${slotIdx}`}
              className={`flex flex-col justify-between rounded-3xl border border-line bg-card p-7 shadow-sm transition-all sm:p-9 ${
                slotIdx === 1 ? "hidden lg:flex" : "flex"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/12 px-3.5 py-1 text-xs font-semibold text-coral">
                    {rev.service}
                  </span>
                  <div
                    className="flex items-center gap-1 text-coral"
                    aria-label={`${rev.rating} out of 5 stars`}
                  >
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-coral text-coral"
                      />
                    ))}
                  </div>
                </div>

                <Quote className="mt-6 h-7 w-7 text-coral/35" aria-hidden="true" />
                <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
                <div>
                  <p className="font-display text-base font-bold text-ink">
                    {rev.ownerName}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{rev.vehicle}</p>
                </div>
                <span className="text-xs font-semibold text-muted tabular-nums">
                  {String(((activeIndex + slotIdx) % total) + 1).padStart(
                    2,
                    "0"
                  )}{" "}
                  / {String(total).padStart(2, "0")}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Dots */}
        <div
          className="mt-8 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Choose testimonial slide"
        >
          {reviews.items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show review by ${item.ownerName}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  active ? "w-8 bg-coral" : "w-2.5 bg-line hover:bg-coral/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
