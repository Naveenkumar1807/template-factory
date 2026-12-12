"use client";

import React from "react";
import { siteConfig } from "@/site.config";

export function TrustStrip() {
  return (
    <section
      aria-label="Studio credentials and sangha metrics"
      className="border-b border-border bg-surface/70 py-7 sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
          {siteConfig.trustStrip.items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col border-l-2 border-saffron/45 pl-3.5"
            >
              <span className="font-display text-base font-semibold text-ink sm:text-lg">
                {item.label}
              </span>
              <span className="mt-0.5 text-sm text-muted">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
