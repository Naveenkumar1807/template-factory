import React from "react";
import { ArrowUpRight, Calculator } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSection() {
  return (
    <section
      aria-label="Hero architectural showcase"
      className="relative flex min-h-[78vh] w-full items-end overflow-hidden border-b border-hairline bg-[#0A0D12] sm:min-h-[84vh] lg:min-h-[88vh]"
    >
      {/* Full-width Architectural Photography Stage */}
      <img
        src={siteConfig.hero.heroImage}
        alt={siteConfig.hero.heroImageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Atmospheric Smoked-Basalt Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0A0D12] via-[#0A0D12]/60 to-[#0A0D12]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0A0D12]/80 via-[#0A0D12]/35 to-transparent"
      />

      {/* Clean Typographic Focal Content (Zero stat boxes, zero badges) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#EDF2F7] sm:text-5xl md:text-6xl lg:text-7xl">
            {siteConfig.hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg lg:text-xl">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#mandates"
              className="inline-flex items-center gap-2 rounded-xl bg-copper px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper sm:text-base"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#emi-and-fees"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#11161F]/80 px-6 py-3.5 text-sm font-semibold text-[#EDF2F7] backdrop-blur-md transition-colors hover:border-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-copper sm:text-base"
            >
              <Calculator className="h-4 w-4 text-copper" />
              <span>{siteConfig.hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
