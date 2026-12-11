import React from "react";
import { siteConfig } from "@/site.config";

const ACCENT_DOTS = ["bg-coral", "bg-aqua", "bg-amber", "bg-cobalt"];

export function KineticMarquee() {
  const { items } = siteConfig.marquee;

  return (
    <section
      aria-label="Workshop capabilities ticker"
      className="overflow-hidden border-b border-line bg-[#12151C] py-3 text-white/90"
    >
      <div className="marquee-track flex w-max animate-marquee-left whitespace-nowrap">
        {[...items, ...items].map((item, idx) => (
          <span
            key={`ticker-${idx}`}
            className="mx-5 inline-flex items-center gap-4 text-xs font-medium tracking-wide sm:text-sm"
          >
            <span>{item}</span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                ACCENT_DOTS[idx % ACCENT_DOTS.length]
              }`}
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </section>
  );
}
