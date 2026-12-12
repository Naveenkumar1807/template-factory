"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import Reveal from "./Reveal";

export default function ProcessSection() {
  const { processSection } = siteConfig;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;
        const progress = (viewportCenter - (rect.top + rect.height / 2)) / window.innerHeight;
        setParallaxOffset(Math.max(-28, Math.min(28, progress * 28)));
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 grid grid-cols-1 gap-4 lg:mb-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {processSection.title}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-6">
              {processSection.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Parallax Kitchen Feature Frame */}
          <Reveal className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-3xl bg-surface lg:min-h-[540px]">
              <div
                style={{ transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.08)` }}
                className="absolute inset-0 transition-transform duration-150 ease-out motion-reduce:transform-none"
              >
                <Image
                  src={processSection.featureImage}
                  alt={processSection.featureImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  Open Kitchen Rhythm
                </p>
                <p className="mt-1 font-display text-2xl font-semibold">
                  14 Single-Origin Spices Ground Fresh Daily
                </p>
              </div>
            </div>
          </Reveal>

          {/* 4 Numbered Culinary Craft Steps */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {processSection.steps.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 70}>
                <article className="flex h-full flex-col justify-between rounded-3xl bg-surface p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-display text-4xl font-semibold tabular-nums text-accent">
                        {item.step}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {item.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
