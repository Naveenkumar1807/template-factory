"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";

interface HeroSectionProps {
  onSelectSession: (label: string) => void;
}

export function HeroSection({ onSelectSession }: HeroSectionProps) {
  return (
    <section className="relative min-h-[86vh] w-full overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <Image
          src={siteConfig.hero.heroImage}
          alt={siteConfig.hero.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#120E1F]/90 via-[#120E1F]/45 to-[#120E1F]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#120E1F]/75 via-[#120E1F]/30 to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-20 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#FAF4EC] sm:text-6xl lg:text-[4.5rem]">
            {siteConfig.hero.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EBE3F5] sm:text-xl">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#visit"
              onClick={() => onSelectSession("First Courtyard Trial (₹499)")}
              className="inline-flex items-center gap-2 rounded-full bg-saffron px-7 py-3.5 text-sm font-semibold text-on-saffron shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {siteConfig.hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#schedule"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF4EC]/40 bg-[#120E1F]/50 px-7 py-3.5 text-sm font-medium text-[#FAF4EC] backdrop-blur-sm transition-colors hover:border-[#FAF4EC] hover:bg-[#120E1F]/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {siteConfig.hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
