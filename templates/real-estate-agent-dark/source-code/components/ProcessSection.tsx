import React from "react";
import { siteConfig } from "@/site.config";
import { BentoTile } from "./BentoTile";
import { Reveal } from "./Reveal";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-copper">Acquisition Protocol</p>
            <h2
              id="process-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              {siteConfig.process.heading}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted">
            {siteConfig.process.subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.process.steps.map((item) => (
            <BentoTile
              key={item.step}
              className="p-6 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <span className="font-display text-4xl font-bold text-copper tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="border-t border-hairline pt-4">
                  <span className="block text-xs text-muted">Milestone Deliverable</span>
                  <span className="mt-0.5 block text-sm font-semibold text-ink">
                    {item.deliverable}
                  </span>
                </div>
              </div>
            </BentoTile>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
