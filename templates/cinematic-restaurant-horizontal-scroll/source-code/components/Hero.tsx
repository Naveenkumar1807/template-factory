"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function Hero() {
  const { hero } = siteConfig;
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY * 0.16, 120);
        setParallaxY(y);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const words = hero.headline.split(" ");
  const lastWord = words.pop() ?? "";
  const leadingWords = words.join(" ");

  return (
    <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-[#0B0A09] pb-16 pt-28 sm:min-h-[92vh] sm:pb-24">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
      >
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="animate-hero-zoom object-cover object-center opacity-80"
        />
      </div>

      {/* Warm charcoal & ember gradient scrim for universal readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/55 to-[#0B0A09]/45"
      />
      <div
        aria-hidden="true"
        className="ember-radial pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F0E8]/85 sm:text-sm">
          {hero.locationLabel}
        </p>

        <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-[#F5F0E8] sm:text-7xl lg:text-[6.75rem]">
          {leadingWords}{" "}
          <span className="italic text-ember">{lastWord}</span>
        </h1>

        <div className="mt-8 flex flex-col justify-between gap-8 border-t border-[#F5F0E8]/20 pt-8 lg:flex-row lg:items-end">
          <p className="max-w-xl text-base leading-relaxed text-[#F5F0E8]/85 sm:text-lg">
            {hero.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={hero.ctaHref}
              className="btn-ember group inline-flex items-center gap-3 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember sm:text-sm"
            >
              <span>{hero.ctaLabel}</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B0A09]/15 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={hero.secondaryCtaHref}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#F5F0E8]/30 bg-[#0B0A09]/65 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F0E8] backdrop-blur-md transition-all duration-300 hover:border-ember hover:bg-[#0B0A09]/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember sm:text-sm"
            >
              <span>{hero.secondaryCtaLabel}</span>
              <ArrowDownRight
                className="h-4 w-4 text-ember transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
