import React from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[76vh] w-full items-end overflow-hidden bg-ink lg:min-h-[84vh]">
      <Image
        src={siteConfig.hero.image}
        alt={siteConfig.hero.imageAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Atmospheric scrim for crisp headline contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D131F]/90 via-[#0D131F]/50 to-[#0D131F]/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <Reveal>
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {siteConfig.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#appointment"
                className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-ink shadow-lg transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
              >
                {siteConfig.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                {siteConfig.hero.secondaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
