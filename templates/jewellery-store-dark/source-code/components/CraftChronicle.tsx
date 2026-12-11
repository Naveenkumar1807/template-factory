"use client";

import React from "react";
import { siteConfig } from "@/site.config";
import { ScrollReveal } from "./ScrollReveal";

export function CraftChronicle() {
  const { craft } = siteConfig;

  return (
    <section
      id="craft"
      className="border-b border-hairline bg-obsidian py-16 sm:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-hairline">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="inline-block w-6 h-px bg-brass" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
                  {craft.sectionLabel}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl leading-[1.05] text-ivory">
                {craft.heading}
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-sm sm:text-base text-ash leading-relaxed max-w-2xl">
                {craft.subcopy}
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-hairline divide-y sm:divide-y-0 sm:divide-x divide-hairline">
          {craft.pillars.map((pillar, idx) => (
            <ScrollReveal key={pillar.number} delayMs={idx * 70}>
              <div className="py-8 sm:px-6 first:pl-0 last:pr-0 flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <span className="block font-display text-4xl text-brass/85">
                    {pillar.number}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-ash leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
                <div className="pt-4 border-t border-hairline/70 font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
                  {pillar.standard}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
