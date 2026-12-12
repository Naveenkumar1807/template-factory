"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSlider() {
  const stories = siteConfig.testimonials.items;
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length);
  };

  const activeStory = stories[currentIndex];

  return (
    <section
      id="stories"
      className="bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.testimonials.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {siteConfig.testimonials.subheading}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous patient story"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next patient story"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {activeStory && (
          <Reveal delayMs={80}>
            <div
              aria-live="polite"
              className="mt-12 rounded-3xl bg-surface p-8 ring-1 ring-border/70 sm:p-12 lg:p-14"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <Quote className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-card px-3.5 py-1 text-xs font-semibold text-accent ring-1 ring-border/60">
                      {activeStory.treatment}
                    </span>
                  </div>

                  <blockquote className="mt-6 font-display text-2xl leading-snug text-ink sm:text-3xl lg:text-[2.1rem]">
                    &ldquo;{activeStory.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="flex flex-col justify-between gap-6 border-t border-border/70 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <div>
                    <p className="font-display text-2xl text-ink">
                      {activeStory.patientName}
                    </p>
                    <p className="mt-1 text-base font-medium text-muted">
                      {activeStory.neighbourhood}
                    </p>
                    <p className="mt-3 text-sm text-accent">
                      {activeStory.visitContext}
                    </p>
                  </div>

                  <div
                    className="flex items-center gap-2"
                    role="tablist"
                    aria-label="Select patient testimonial"
                  >
                    {stories.map((story, idx) => {
                      const isActive = idx === currentIndex;
                      return (
                        <button
                          key={story.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`View story from ${story.patientName}`}
                          onClick={() => setCurrentIndex(idx)}
                          className={`h-2.5 rounded-full transition-all ${
                            isActive
                              ? "w-8 bg-accent"
                              : "w-2.5 bg-border hover:bg-muted"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
