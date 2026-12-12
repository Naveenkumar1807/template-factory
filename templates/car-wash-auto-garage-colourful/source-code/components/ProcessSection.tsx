import React from "react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  const { process } = siteConfig;

  return (
    <section
      id="process"
      className="border-b border-line bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-coral">How Our Bays Work</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]">
                {process.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted lg:col-span-5">
              {process.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 75}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-5">
                    <span className="font-display text-4xl font-extrabold tracking-tight text-coral tabular-nums">
                      {step.number}
                    </span>
                    <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-ink">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {step.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-line pt-4 text-xs font-semibold text-ink/80">
                  {step.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
