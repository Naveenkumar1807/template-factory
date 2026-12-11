import React from "react";
import Image from "next/image";
import { ArrowDownRight, Calendar } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSpread() {
  return (
    <section
      aria-labelledby="hero-headline"
      className="border-b border-border bg-canvas"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-14 lg:py-16">
        {/* Magazine Cover Rule Line (no pill badge above H1) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ink/20 mb-8 lg:mb-12">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-accent">
            {siteConfig.hero.issueMeta}
          </p>
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-muted">
            {siteConfig.brand.city}
          </p>
        </div>

        {/* Asymmetric 8/4 Editorial Cover Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 8-column Typography & Editorial Lead */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between">
            <div>
              <h1
                id="hero-headline"
                className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-semibold leading-[1.06] tracking-tight text-ink"
              >
                {siteConfig.hero.headline}
              </h1>

              <div className="mt-7 max-w-2xl">
                <p className="text-base sm:text-lg leading-relaxed text-muted">
                  {siteConfig.hero.lead}
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-accent text-accentInk text-xs font-mono uppercase tracking-[0.16em] hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>{siteConfig.hero.primaryCta}</span>
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-ink/30 text-ink text-xs font-mono uppercase tracking-[0.16em] hover:border-accent hover:text-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>{siteConfig.hero.secondaryCta}</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Bottom Editorial Atelier Notes (hairline ledger, not stats row) */}
            <div className="mt-12 pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-6">
              {siteConfig.hero.editorialNotes.map((note) => (
                <div key={note.label} className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-secondary">
                    {note.label}
                  </p>
                  <p className="text-sm leading-relaxed text-muted">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 4-column Framed Editorial Arch Plate */}
          <div className="lg:col-span-5 xl:col-span-4">
            <figure className="border border-border bg-surface p-3 sm:p-4">
              <div className="relative overflow-hidden bg-canvas border border-border/70">
                <Image
                  src={siteConfig.hero.image}
                  alt={siteConfig.hero.imageAlt}
                  width={640}
                  height={800}
                  priority
                  className="w-full h-auto block object-cover"
                />
              </div>
              <figcaption className="pt-3 flex items-start justify-between gap-3 text-[11px] font-mono tracking-[0.1em] uppercase text-muted">
                <span>{siteConfig.hero.plateCaption}</span>
                <span className="text-accent shrink-0">01</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
