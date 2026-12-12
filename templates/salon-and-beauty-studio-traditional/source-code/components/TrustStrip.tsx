import React from "react";
import { siteConfig } from "@/site.config";

export function TrustStrip() {
  return (
    <section
      aria-label="Studio Recognition and Standards"
      className="bg-surface/70 border-b border-border/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {siteConfig.trustStrip.items.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium tracking-wide uppercase text-accent">
                {item.label}
              </p>
              <p className="font-display text-base sm:text-lg font-medium text-ink leading-snug">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
