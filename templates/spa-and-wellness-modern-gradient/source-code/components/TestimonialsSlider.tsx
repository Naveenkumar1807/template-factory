"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function TestimonialsSlider() {
  const { testimonials } = siteConfig;
  const [activeIdx, setActiveIdx] = useState(0);
  const items = testimonials.items;

  if (items.length === 0) return null;

  const activeItem = items[activeIdx] ?? items[0];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      aria-label="Guest testimonials"
      className="border-b hairline bg-[var(--color-bg)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                04 · {testimonials.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl">
                {testimonials.title}
              </h2>
              <p className="mt-2 max-w-lg text-base text-[var(--color-muted)]">
                {testimonials.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <span className="text-xs font-medium text-[var(--color-muted)]">
                0{activeIdx + 1} / 0{items.length}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous guest testimonial"
                className="glass-card inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text)] transition hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next guest testimonial"
                className="glass-card inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text)] transition hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Guest testimonials slider"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              handlePrev();
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              handleNext();
            }
          }}
          className="aurora-canvas mt-10 rounded-[2.25rem] bg-[var(--color-surface)] p-7 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] sm:p-12 lg:p-16"
        >
          <div className="flex items-center gap-1 text-[var(--color-primary)]">
            {Array.from({ length: activeItem.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="h-4 w-4 fill-current"
                aria-hidden="true"
              />
            ))}
            <span className="sr-only">
              {activeItem.rating} out of 5 stars
            </span>
          </div>

          <blockquote className="mt-6 max-w-4xl font-serif text-3xl italic leading-[1.2] text-[var(--color-text)] sm:text-4xl lg:text-[2.85rem]">
            &ldquo;{activeItem.quote}&rdquo;
          </blockquote>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t hairline pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-base font-semibold text-[var(--color-text)]">
                {activeItem.guestName}
              </p>
              <p className="mt-0.5 text-sm text-[var(--color-muted)]">
                {activeItem.treatment} · {activeItem.location}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Read testimonial from ${item.guestName}`}
                  aria-current={activeIdx === idx ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                    activeIdx === idx
                      ? "w-8 bg-[var(--color-primary)]"
                      : "w-2.5 bg-[var(--color-muted)]/30 hover:bg-[var(--color-muted)]/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
