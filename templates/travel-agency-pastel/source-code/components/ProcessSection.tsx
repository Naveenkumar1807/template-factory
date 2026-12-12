import React from "react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-y border-border bg-surface/65 py-24 lg:py-32"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="process-heading"
              className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
            >
              {siteConfig.processSection.heading}
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              {siteConfig.processSection.subline}
            </p>
          </div>
        </Reveal>

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.processSection.steps.map((step, index) => (
            <Reveal key={step.number} delayMs={index * 75}>
              <li className="flex h-full flex-col justify-between rounded-3xl bg-card p-7 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <span className="font-display text-4xl font-semibold tabular-nums text-accent">
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
