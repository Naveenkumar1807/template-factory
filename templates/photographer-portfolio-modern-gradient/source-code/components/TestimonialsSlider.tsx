"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSlider() {
  const { testimonialsSection } = siteConfig;
  const notes = testimonialsSection.notes;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + notes.length) % notes.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % notes.length);
  };

  const current = notes[activeIndex];

  return (
    <section
      id="notes"
      aria-label="Client and editorial testimonials"
      className="border-y border-gallery-border/70 bg-gallery-surface/40 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-gallery-text sm:text-5xl">
                {testimonialsSection.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gallery-muted sm:text-lg">
                {testimonialsSection.subheading}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gallery-border bg-gallery-elevated text-gallery-text transition hover:border-gallery-indigo focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gallery-border bg-gallery-elevated text-gallery-text transition hover:border-gallery-indigo focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div
            aria-live="polite"
            className="mt-12 rounded-[2rem] border border-gallery-border bg-gallery-elevated/90 p-7 shadow-xl sm:p-12"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4 lg:border-r lg:border-gallery-border lg:pr-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gallery-indigo/12 text-gallery-indigo">
                  <Quote className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-6 font-display text-xl font-bold text-gallery-text">
                  {current.client}
                </p>
                <p className="mt-1 text-sm font-medium text-gallery-indigo">
                  {current.role}
                </p>
                <p className="mt-3 text-sm text-gallery-muted">
                  {current.commission} · {current.city}
                </p>
              </div>

              <blockquote className="lg:col-span-8 lg:pl-4">
                <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-gallery-text sm:text-3xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
              </blockquote>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-gallery-border pt-6">
              <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
                {notes.map((note, idx) => (
                  <button
                    key={note.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`View note from ${note.client}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo ${
                      idx === activeIndex
                        ? "w-8 bg-gallery-indigo"
                        : "w-2.5 bg-gallery-border hover:bg-gallery-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gallery-muted">
                0{activeIndex + 1} / 0{notes.length}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
