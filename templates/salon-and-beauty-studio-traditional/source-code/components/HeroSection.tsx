import React from "react";
import Image from "next/image";
import { ArrowDownRight, Calendar } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-headline"
      className="relative min-h-[78vh] lg:min-h-[86vh] flex items-end overflow-hidden bg-[#151011]"
    >
      <Image
        src={siteConfig.hero.image}
        alt={siteConfig.hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Warm editorial scrim preserving heritage lighting while ensuring crisp headline contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#151011]/92 via-[#151011]/55 to-[#151011]/20"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          <h1
            id="hero-headline"
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-semibold leading-[1.08] tracking-tight text-[#FBF7F1]"
          >
            {siteConfig.hero.headline}
          </h1>

          <p className="mt-6 text-base sm:text-lg lg:text-xl leading-relaxed text-[#F6EFE6]/88 max-w-2xl">
            {siteConfig.hero.lead}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-accent text-accentInk text-sm font-semibold hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF7F1]"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>{siteConfig.hero.primaryCta}</span>
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#FBF7F1]/12 backdrop-blur-sm border border-[#FBF7F1]/35 text-[#FBF7F1] text-sm font-semibold hover:bg-[#FBF7F1]/22 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF7F1]"
            >
              <span>{siteConfig.hero.secondaryCta}</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
