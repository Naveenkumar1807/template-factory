"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSection() {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const handleScroll = () => {
      const y = Math.min(window.scrollY, 640);
      setScrollOffset(y * 0.14);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      aria-label="Hero"
      className="relative isolate flex min-h-[84vh] w-full items-end overflow-hidden bg-[#13151E] py-20 sm:py-28 lg:min-h-[88vh] lg:py-32"
    >
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${scrollOffset}px, 0) scale(1.06)` }}
        className="pointer-events-none absolute inset-0 -z-20 transition-transform duration-150 ease-out"
      >
        <Image
          src={siteConfig.hero.backgroundImage}
          alt={siteConfig.hero.backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#0B0C0F]/90 via-[#0B0C0F]/45 to-[#0B0C0F]/25"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h1 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight text-[#F7F6F2] sm:text-6xl lg:text-7xl">
            {siteConfig.hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#E4E5F7]/90 sm:text-xl">
            {siteConfig.hero.subline}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-full bg-accent-pastel px-7 py-3.5 text-base font-medium text-[#11131A] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-pastel focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C0F]"
            >
              <span>{siteConfig.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex items-center rounded-full border border-[#F7F6F2]/30 bg-[#F7F6F2]/10 px-7 py-3.5 text-base font-medium text-[#F7F6F2] backdrop-blur-sm transition-colors hover:bg-[#F7F6F2]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-pastel"
            >
              {siteConfig.hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
