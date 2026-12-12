import React from "react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  const { process } = siteConfig;

  return (
    <section
      id="process"
      className="border-b border-border bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                {process.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {process.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5">
              {process.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 80}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                <div>
                  <div className="flex items-baseline justify-between border-b border-border pb-4">
                    <span className="font-display text-4xl font-extrabold tracking-tight text-accent tabular-nums">
                      {step.number}
                    </span>
                    <span className="text-sm font-medium text-muted">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
