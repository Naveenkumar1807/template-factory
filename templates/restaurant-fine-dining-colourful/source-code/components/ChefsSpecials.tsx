"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { DietaryBadge, SpiceMeter } from "./DietaryBadge";
import Reveal from "./Reveal";

export default function ChefsSpecials() {
  const { specialsSection, chefsSpecials } = siteConfig;
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollToSlide = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(chefsSpecials.length - 1, nextIndex));
    setActiveSlide(clamped);
    const container = sliderRef.current;
    if (!container) return;
    const child = container.children[clamped] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    }
  };

  const handleScroll = () => {
    const container = sliderRef.current;
    if (!container) return;
    const width = container.clientWidth;
    if (width <= 0) return;
    const idx = Math.round(container.scrollLeft / (width * 0.85));
    setActiveSlide(Math.max(0, Math.min(chefsSpecials.length - 1, idx)));
  };

  return (
    <section id="specials" className="bg-canvas py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 grid grid-cols-1 gap-4 lg:mb-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {specialsSection.title}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-6">
              {specialsSection.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Mobile Horizontal Slider Controls */}
        <div className="mb-5 flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {chefsSpecials.map((dish, idx) => (
              <span
                key={dish.id}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeSlide ? "w-6 bg-accent" : "w-2 bg-hairline"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous chef special"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-card text-ink transition-colors hover:border-accent disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === chefsSpecials.length - 1}
              aria-label="Next chef special"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-card text-ink transition-colors hover:border-accent disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Snap Slider / Desktop Asymmetric Swiss Showcases */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-1 lg:gap-12 lg:overflow-visible lg:pb-0"
        >
          {chefsSpecials.map((dish, idx) => {
            const imageFirst = idx % 2 === 0;

            return (
              <Reveal key={dish.id} delayMs={idx * 60} className="w-[86vw] shrink-0 snap-start sm:w-[70vw] lg:w-auto">
                <article className="group grid h-full grid-cols-1 items-center gap-6 rounded-3xl bg-surface p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-8">
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl lg:col-span-7 lg:aspect-[16/11] ${
                      imageFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Image
                      src={dish.image}
                      alt={dish.alt}
                      fill
                      sizes="(max-width: 1024px) 86vw, 58vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-between lg:col-span-5 ${
                      imageFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-sm font-medium text-accent">
                          {dish.region}
                        </span>
                        <div className="flex items-center gap-3">
                          <DietaryBadge dietary={dish.dietary} />
                          <SpiceMeter level={dish.spiceLevel} />
                        </div>
                      </div>

                      <h3 className="font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
                        {dish.name}
                      </h3>

                      <p className="mt-3 text-base leading-relaxed text-muted">
                        {dish.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-hairline pt-5">
                      <span className="text-sm font-medium text-muted">
                        {dish.pairing}
                      </span>
                      <span className="font-display text-2xl font-semibold tabular-nums text-ink">
                        ₹{dish.priceInr.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
