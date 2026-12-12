import React from "react";
import { siteConfig } from "@/site.config";

export function KineticMarquee() {
  const { items } = siteConfig.marquee;

  return (
    <section
      aria-label="Workshop capabilities ticker"
      className="overflow-hidden border-b border-line bg-[#0B0E14] py-3.5 text-[#F5F7FA]"
    >
      <div className="marquee-track flex w-max animate-marquee-left whitespace-nowrap">
        {[...items, ...items].map((item, idx) => (
          <span
            key={`ticker-${idx}`}
            className="mx-5 inline-flex items-center gap-4 text-sm font-medium tracking-wide"
          >
            <span>{item}</span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-coral"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </section>
  );
}
