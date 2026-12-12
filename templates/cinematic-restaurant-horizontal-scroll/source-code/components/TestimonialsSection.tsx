"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSection() {
  const { testimonials } = siteConfig;
  const items = testimonials.items;
  const [current, setCurrent] = useState(0);

  const active = items[current];

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + items.length) % items.length);
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="testimonials"
      className="border-b border-line bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-ink">
                {testimonials.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
                {testimonials.heading}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous guest review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink transition hover:border-ember focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next guest review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink transition hover:border-ember focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            aria-live="polite"
            className="mt-12 rounded-3xl border border-line bg-card p-8 shadow-sm sm:p-12"
          >
            <Quote className="h-8 w-8 text-ember" aria-hidden="true" />
            <blockquote className="mt-6 font-display text-2xl italic leading-relaxed text-ink sm:text-3xl">
              &ldquo;{active.quote}&rdquo;
            </blockquote>

            <div className="mt-8 flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-base font-semibold text-ink">
                  {active.author}
                </p>
                <p className="text-sm text-muted">{active.context}</p>
              </div>
              <p className="text-sm font-semibold text-ember-ink">
                {active.rating}
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Select testimonial"
            className="mt-6 flex items-center justify-center gap-2"
          >
            {items.map((item, idx) => {
              const selected = idx === current;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show review by ${item.author}`}
                  onClick={() => setCurrent(idx)}
                  className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                    selected ? "w-8 bg-ember" : "w-2.5 bg-line hover:bg-muted"
                  }`}
                />
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
