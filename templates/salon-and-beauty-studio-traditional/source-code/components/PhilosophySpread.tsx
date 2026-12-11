import React from "react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function PhilosophySpread() {
  const { philosophy } = siteConfig;

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-title"
      className="border-b border-border bg-surface/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        <Reveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs tracking-[0.2em] text-accent">
              {philosophy.sectionIndex}
            </span>
            <span className="h-[1px] w-10 bg-border" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
              {philosophy.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <h2
                id="philosophy-title"
                className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-ink"
              >
                {philosophy.title}
              </h2>

              <blockquote className="mt-8 pl-5 border-l-2 border-accent">
                <p className="font-display italic text-xl sm:text-2xl leading-snug text-ink">
                  &ldquo;{philosophy.pullQuote}&rdquo;
                </p>
                <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  — {philosophy.pullQuoteAuthor}
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="editorial-dropcap text-base sm:text-lg leading-relaxed text-ink/90">
                {philosophy.dropCapParagraph}
              </p>
              <p className="text-base leading-relaxed text-muted">
                {philosophy.bodyParagraph}
              </p>

              {/* Editorial Craft Ledger */}
              <div className="pt-6 border-t border-border divide-y divide-border">
                {philosophy.pillars.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="py-4 grid grid-cols-12 gap-4 items-baseline"
                  >
                    <span className="col-span-2 sm:col-span-1 font-display italic text-lg text-secondary">
                      {pillar.index}.
                    </span>
                    <div className="col-span-10 sm:col-span-4">
                      <h3 className="font-display text-base font-semibold text-ink">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="col-span-12 sm:col-span-7 text-sm leading-relaxed text-muted">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
