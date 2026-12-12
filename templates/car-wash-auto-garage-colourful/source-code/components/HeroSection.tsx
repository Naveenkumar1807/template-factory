import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section className="relative overflow-hidden border-b border-line bg-canvas">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Split-Screen Storytelling Column */}
        <div className="relative z-10 flex flex-col justify-center px-4 py-16 sm:px-8 sm:py-20 lg:col-span-5 lg:py-28 lg:pl-12 lg:pr-10">
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2.5 rounded-full bg-coral px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-coral/25 transition-all hover:-translate-y-0.5 hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
            >
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-coral hover:text-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Right Full-Bleed Atmospheric Bay Stage */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface lg:col-span-7 lg:aspect-auto lg:min-h-[600px]">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={1152}
            height={864}
            priority
            className="h-full w-full object-cover"
          />
          {/* Subtle architectural edge blend on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-canvas to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
