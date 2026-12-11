"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";
import { accentStyles } from "@/lib/theme";

interface ShalaHeroProps {
  onSelectSession: (label: string) => void;
}

export function ShalaHero({ onSelectSession }: ShalaHeroProps) {
  return (
    <section className="relative min-h-[82vh] w-full overflow-hidden border-b border-border">
      {/* Full-bleed architectural shala panorama */}
      <div className="absolute inset-0">
        <Image
          src={siteConfig.hero.heroImage}
          alt={siteConfig.hero.heroImageAlt}
          fill
          priority
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#120E1F]/95 via-[#120E1F]/55 to-[#120E1F]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#120E1F]/80 via-[#120E1F]/35 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Bottom-anchored editorial typography + inline live sadhana rail */}
      <div className="relative z-10 mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-end px-4 pb-10 pt-24 sm:px-6 lg:px-8 lg:pb-14">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-[#FACC15]">
              {siteConfig.hero.locationLine}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#FAF4EC] sm:text-6xl lg:text-[4.25rem]">
              {siteConfig.hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E5DDF0] sm:text-lg">
              {siteConfig.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#visit"
                onClick={() => onSelectSession("First Courtyard Trial (₹499)")}
                className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                {siteConfig.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF4EC]/35 bg-[#120E1F]/55 px-6 py-3.5 text-sm font-medium text-[#FAF4EC] backdrop-blur-sm transition-colors hover:border-[#FAF4EC] hover:bg-[#120E1F]/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                {siteConfig.hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Right bottom live courtyard batch ledger */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#FAF4EC]/20 bg-[#120E1F]/80 p-5 text-[#FAF4EC] backdrop-blur-md shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#FAF4EC]/15 pb-3">
                <div>
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FB923C]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {siteConfig.hero.liveRibbonTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-[#C7BCD8]">{siteConfig.hero.liveRibbonSubtitle}</p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              </div>

              <div className="mt-3 divide-y divide-[#FAF4EC]/10">
                {siteConfig.hero.liveSlots.map((slot) => {
                  const styles = accentStyles(slot.accent);
                  return (
                    <a
                      key={slot.time + slot.name}
                      href="#visit"
                      onClick={() => onSelectSession(`${slot.time} — ${slot.name}`)}
                      className="group flex items-center justify-between py-2.5 text-left transition-colors hover:text-[#FB923C]"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`h-2 w-2 rounded-full ${styles.dot}`} aria-hidden="true" />
                        <div>
                          <p className="text-sm font-medium text-[#FAF4EC] group-hover:text-[#FACC15]">
                            {slot.name}
                          </p>
                          <p className="text-xs text-[#B6ABC9]">{slot.teacher}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#E5DDF0]">{slot.time}</span>
                        <ArrowDownRight className="h-3.5 w-3.5 text-[#B6ABC9] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
