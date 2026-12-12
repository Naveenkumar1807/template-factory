"use client";

import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section
      aria-label="Academy Overview"
      className="relative flex min-h-[76vh] items-center overflow-hidden bg-canvas lg:min-h-[84vh]"
    >
      {/* Full-width atmospheric studio stage */}
      <div className="absolute inset-0">
        <Image
          src={hero.studioImage.src}
          alt={hero.studioImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/90 to-canvas/45 lg:bg-gradient-to-r lg:from-canvas lg:via-canvas/90 lg:to-canvas/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas to-transparent"
        />
      </div>

      {/* Editorial typography stage */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <Reveal className="max-w-2xl">
          <h1 className="font-serif text-4xl font-medium tracking-tight text-ink sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
            {hero.headline}
            <span className="mt-1.5 block font-normal italic text-accent">
              {hero.headlineAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-xl">
            {hero.subheadline}
          </p>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-4 text-sm font-medium text-accent-ink shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-surface/90 px-7 py-4 text-sm font-medium text-ink ring-1 ring-rule/80 backdrop-blur-sm transition-colors hover:bg-surface-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{hero.secondaryCta.label}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
