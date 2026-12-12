"use client";

import React from "react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-border bg-surface py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-saffron">
            {siteConfig.processSection.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {siteConfig.processSection.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            {siteConfig.processSection.intro}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {siteConfig.processSection.steps.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 70}>
              <div className="flex h-full flex-col justify-between rounded-3xl bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron/10 font-display text-xl font-semibold tabular-nums text-saffron">
                    {step.number}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-saffron">{step.subtitle}</p>
                  <p className="mt-3 text-base leading-relaxed text-muted">{step.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
