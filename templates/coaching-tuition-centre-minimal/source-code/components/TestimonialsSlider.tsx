"use client";

import { useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSlider() {
  const { testimonialsSection } = siteConfig;
  const items = testimonialsSection.items;
  const [activeIndex, setActiveIndex] = useState(0);

  if (items.length === 0) return null;

  const current = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {testimonialsSection.eyebrow}
              </p>
              <h2
                id="testimonials-heading"
                className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
              >
                {testimonialsSection.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {testimonialsSection.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-rule/70 transition-colors hover:bg-surface-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-rule/70 transition-colors hover:bg-surface-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Student and parent testimonials"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="mt-12 rounded-3xl bg-surface p-8 ring-1 ring-rule/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-12 lg:p-14"
          >
            <Quote
              className="h-8 w-8 text-accent/70"
              aria-hidden="true"
            />

            <blockquote
              aria-live="polite"
              className="mt-6 max-w-4xl font-serif text-2xl font-normal leading-relaxed text-ink sm:text-3xl sm:leading-snug"
            >
              “{current.quote}”
            </blockquote>

            <div className="mt-8 flex flex-col justify-between gap-6 border-t border-rule/60 pt-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-base font-semibold text-ink">
                  {current.author}
                </p>
                <p className="mt-0.5 text-sm text-muted">
                  {current.role} · {current.cohort}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Choose testimonial"
                className="flex items-center gap-2"
              >
                {items.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Testimonial ${idx + 1} of ${items.length}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        active
                          ? "w-8 bg-accent"
                          : "w-2.5 bg-rule hover:bg-muted"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
