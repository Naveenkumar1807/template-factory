import React from "react";
import { Award, CarFront, Droplets, Star } from "lucide-react";
import { siteConfig } from "@/site.config";

const TRUST_ICONS = [Award, Star, CarFront, Droplets];

export function TrustStrip() {
  const { trustStrip } = siteConfig;

  return (
    <section
      aria-label="Studio credentials and guarantees"
      className="border-b border-line bg-surface"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {trustStrip.map((item, idx) => {
            const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
            return (
              <div
                key={item.label}
                className="flex items-center gap-4 py-6 sm:px-5 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-coral/10 text-coral">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold tracking-tight text-ink tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-sm font-medium text-ink/85">{item.label}</p>
                  <p className="text-xs text-muted">{item.sublabel}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
