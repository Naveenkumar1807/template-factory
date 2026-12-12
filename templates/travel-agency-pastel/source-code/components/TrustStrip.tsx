import React from "react";
import { siteConfig } from "@/site.config";

export function TrustStrip() {
  return (
    <section
      aria-label="Trust and metrics"
      className="border-b border-border bg-surface/65 py-10"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {siteConfig.trustStrip.partners.map((partner) => (
            <span
              key={partner}
              className="font-display text-sm font-medium tracking-tight text-muted sm:text-base"
            >
              {partner}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6 sm:flex sm:flex-wrap sm:items-center sm:gap-10">
          {siteConfig.trustStrip.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-display text-xl font-semibold tabular-nums text-ink sm:text-2xl">
                {metric.value}
              </span>
              <span className="text-sm text-muted">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
