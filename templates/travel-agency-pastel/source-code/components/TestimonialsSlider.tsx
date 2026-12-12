"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function TestimonialsSlider() {
  const items = siteConfig.testimonialsSection.items;
  const [index, setIndex] = useState(0);
  const current = items[index];

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <section
      id="testimonials"
      className="border-y border-border bg-surface/65 py-24 lg:py-32"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2
                id="testimonials-heading"
                className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
              >
                {siteConfig.testimonialsSection.heading}
              </h2>
              <p className="mt-4 text-base text-muted sm:text-lg">
                {siteConfig.testimonialsSection.subline}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors hover:bg-accent-soft"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors hover:bg-accent-soft"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div
            aria-live="polite"
            className="mt-12 rounded-4xl bg-card p-8 shadow-sm sm:p-12 lg:p-14"
          >
            <Quote className="h-8 w-8 text-accent" aria-hidden="true" />
            <blockquote className="mt-6 font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl lg:text-4xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-lg font-semibold text-ink">
                  {current.author}
                </p>
                <p className="text-sm text-muted">
                  {current.origin} · {current.circuit}
                </p>
              </div>
              <span className="inline-flex w-fit items-center rounded-full bg-accent-soft px-4 py-1.5 text-sm font-medium tabular-nums text-accent">
                {current.rating}
              </span>
            </div>
          </div>

          <div
            className="mt-6 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Select traveller review"
          >
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show review by ${item.author}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-accent"
                    : "w-2.5 bg-border hover:bg-muted"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
