import React from "react";
import { siteConfig } from "@/site.config";

export function TrustStrip() {
  return (
    <section
      aria-label="Studio credentials and metrics"
      className="border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-border sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {siteConfig.trustMetrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`py-6 sm:px-6 lg:py-7 ${
                index === siteConfig.trustMetrics.length - 1
                  ? "col-span-2 sm:col-span-1"
                  : ""
              }`}
            >
              <p className="font-display text-xl font-extrabold tracking-tight text-ink tabular-nums sm:text-2xl">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-muted">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
