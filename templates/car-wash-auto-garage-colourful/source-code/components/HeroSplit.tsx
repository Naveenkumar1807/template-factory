import React from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { siteConfig } from "@/site.config";

const DOT_COLORS = ["bg-coral", "bg-cobalt", "bg-aqua"];

export function HeroSplit() {
  const { hero } = siteConfig;

  return (
    <section className="relative overflow-hidden border-b border-line bg-canvas">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left Asymmetric Storytelling Column (5/12) */}
        <div className="flex flex-col justify-center px-4 py-12 sm:px-8 lg:col-span-5 lg:py-20 lg:pr-10">
          <p className="flex items-center gap-2 text-sm font-semibold text-coral">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{hero.locationLine}</span>
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            {hero.headline}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-muted sm:text-[17px]">
            {hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-coral/25 transition-all hover:-translate-y-0.5 hover:opacity-95"
            >
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-line pt-6 text-xs font-medium text-muted sm:text-sm">
            {hero.trustPoints.map((point, idx) => (
              <li key={point} className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    DOT_COLORS[idx % DOT_COLORS.length]
                  }`}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Full-Bleed Wash Bay Panel (7/12, flush architectural edge) */}
        <div className="relative min-h-[320px] bg-surface sm:min-h-[440px] lg:col-span-7 lg:min-h-[560px]">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={1280}
            height={960}
            priority
            className="h-full w-full object-cover"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent" />

          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between sm:bottom-7 sm:left-7">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-black/65 px-4 py-2 text-xs font-medium text-white backdrop-blur-md sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-aqua" aria-hidden="true" />
              {hero.image.captionText}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
