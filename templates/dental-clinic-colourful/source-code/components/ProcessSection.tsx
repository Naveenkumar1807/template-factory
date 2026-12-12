import React from "react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-y border-border/70 bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
              {siteConfig.process.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.process.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {siteConfig.process.steps.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 70}>
              <div className="flex h-full flex-col justify-between rounded-3xl bg-card p-7 shadow-sm ring-1 ring-border/60">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl text-accent">
                      {item.step}
                    </span>
                    <span className="text-sm font-medium text-muted">
                      {item.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
