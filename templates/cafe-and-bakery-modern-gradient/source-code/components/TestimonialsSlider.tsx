"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSlider() {
  const { eyebrow, title, subtitle, items } = siteConfig.testimonialsSection;
  const [active, setActive] = useState(0);

  const prev = () =>
    setActive((curr) => (curr - 1 + items.length) % items.length);
  const next = () => setActive((curr) => (curr + 1) % items.length);

  const current = items[active];

  return (
    <section
      id="reviews"
      className="border-t border-border/70 bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-jaggery">{eyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {subtitle}
              </p>

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous guest review"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors hover:border-jaggery focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next guest review"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors hover:border-jaggery focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="ml-2 flex items-center gap-2" role="tablist" aria-label="Choose review">
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === active}
                      aria-label={`Review from ${item.guestName}`}
                      onClick={() => setActive(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === active
                          ? "w-8 bg-jaggery"
                          : "w-2.5 bg-border hover:bg-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <article
                aria-live="polite"
                className="relative overflow-hidden rounded-[2rem] bg-surface/80 p-8 shadow-sm sm:p-10 lg:p-12"
              >
                <Quote
                  className="h-9 w-9 text-jaggery/45"
                  aria-hidden="true"
                />

                <div className="mt-4 flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-jaggery text-jaggery"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 font-display text-2xl font-medium leading-snug text-ink sm:text-[1.75rem]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-8 flex flex-col justify-between gap-2 border-t border-border/80 pt-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-base font-bold text-ink">
                      {current.guestName}
                    </p>
                    <p className="text-sm text-muted">
                      {current.neighbourhood}
                    </p>
                  </div>
                  <span className="self-start rounded-full bg-card px-4 py-1.5 text-xs font-semibold text-jaggery sm:self-auto">
                    Regular Order: {current.favouriteOrder}
                  </span>
                </div>
              </article>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
