"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { formatInr } from "@/lib/theme";
import { Reveal } from "@/components/Reveal";

interface BridalPackagesProps {
  onSelectPackage: (packageName: string) => void;
}

export function BridalPackages({ onSelectPackage }: BridalPackagesProps) {
  const { bridalEditions } = siteConfig;

  const handleSelect = (pkgName: string) => {
    onSelectPackage(pkgName);
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="bridal"
      aria-labelledby="bridal-title"
      className="border-b border-border bg-plum text-[#FFFBF7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        <Reveal>
          <div className="flex items-center gap-4 mb-5">
            <span className="font-mono text-xs tracking-[0.2em] text-[#E6A84C]">
              {bridalEditions.sectionIndex}
            </span>
            <span className="h-[1px] w-10 bg-white/25" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/75">
              {bridalEditions.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 border-b border-white/20">
            <div className="lg:col-span-6">
              <h2
                id="bridal-title"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#FFFBF7]"
              >
                {bridalEditions.title}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {bridalEditions.subtitle}
              </p>
            </div>
          </div>

          {/* 3-Column Editorial Trousseau Ledger */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 border border-white/20 divide-y lg:divide-y-0 lg:divide-x divide-white/20">
            {bridalEditions.packages.map((pkg, idx) => (
              <article
                key={pkg.id}
                className={`p-6 sm:p-8 flex flex-col justify-between gap-8 ${
                  idx === 2 ? "bg-black/20" : "bg-transparent"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#E6A84C]">
                      {pkg.editionTag}
                    </span>
                    <span className="font-mono text-xs text-white/70">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#FFFBF7]">
                      {pkg.name}
                    </h3>
                    <p className="mt-2 font-mono text-xs tracking-wider uppercase text-white/70">
                      {pkg.sessions}
                    </p>
                  </div>

                  <p className="font-mono text-3xl font-semibold tabular-nums text-[#E6A84C]">
                    {formatInr(pkg.priceInr)}
                  </p>

                  <p className="text-sm leading-relaxed text-white/80">
                    {pkg.description}
                  </p>

                  <ul className="pt-4 border-t border-white/15 space-y-2.5 text-sm text-white/90">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-[#E6A84C] pt-0.5"
                        >
                          —
                        </span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelect(pkg.name)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#E6A84C] text-[#FFFBF7] hover:bg-[#E6A84C] hover:text-[#211816] font-mono text-xs uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6A84C]"
                >
                  <span>Reserve Edition</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
