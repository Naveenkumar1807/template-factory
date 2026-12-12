"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/site.config";
import { formatInr } from "@/lib/theme";
import { Reveal } from "@/components/Reveal";

interface BridalPackagesProps {
  onSelectPackage: (packageName: string) => void;
}

export function BridalPackages({ onSelectPackage }: BridalPackagesProps) {
  const { bridalEditions } = siteConfig;
  const [venueMode, setVenueMode] = useState<"studio" | "destination">("studio");

  const handleSelect = (pkgName: string) => {
    const modeLabel =
      venueMode === "destination"
        ? `${pkgName} (Destination)`
        : `${pkgName} (Studio)`;
    onSelectPackage(modeLabel);
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="bridal"
      aria-labelledby="bridal-title"
      className="bg-surface/65 py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-accent mb-3">
                {bridalEditions.eyebrow}
              </p>
              <h2
                id="bridal-title"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-ink"
              >
                {bridalEditions.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
                {bridalEditions.subtitle}
              </p>
            </div>

            {/* Studio vs Destination Toggle */}
            <div
              role="group"
              aria-label="Select bridal venue mode"
              className="inline-flex p-1.5 rounded-full bg-card shadow-sm self-start lg:self-auto"
            >
              <button
                type="button"
                aria-pressed={venueMode === "studio"}
                onClick={() => setVenueMode("studio")}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  venueMode === "studio"
                    ? "bg-accent text-accentInk shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                {bridalEditions.studioLabel}
              </button>
              <button
                type="button"
                aria-pressed={venueMode === "destination"}
                onClick={() => setVenueMode("destination")}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  venueMode === "destination"
                    ? "bg-accent text-accentInk shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                {bridalEditions.destinationLabel}
              </button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {bridalEditions.packages.map((pkg) => {
              const price =
                venueMode === "destination"
                  ? pkg.destinationPriceInr
                  : pkg.studioPriceInr;
              const isHighlighted = Boolean(pkg.highlighted);

              return (
                <article
                  key={pkg.id}
                  className={`rounded-3xl p-8 sm:p-9 flex flex-col justify-between gap-8 transition-transform duration-300 hover:-translate-y-1 ${
                    isHighlighted
                      ? "bg-ink text-canvas shadow-xl"
                      : "bg-card text-ink shadow-sm"
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-semibold uppercase tracking-wide ${
                          isHighlighted ? "text-secondary" : "text-accent"
                        }`}
                      >
                        {pkg.editionTag}
                      </span>
                      {isHighlighted && (
                        <span className="px-3 py-1 rounded-full bg-accent text-accentInk text-xs font-semibold">
                          Signature Choice
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                        {pkg.name}
                      </h3>
                      <p
                        className={`mt-1.5 text-sm font-medium ${
                          isHighlighted ? "text-canvas/75" : "text-muted"
                        }`}
                      >
                        {pkg.sessions}
                      </p>
                    </div>

                    <p className="font-display text-4xl font-semibold tabular-nums">
                      {formatInr(price)}
                    </p>

                    <p
                      className={`text-base leading-relaxed ${
                        isHighlighted ? "text-canvas/85" : "text-muted"
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <ul
                      className={`pt-5 border-t space-y-3 text-sm sm:text-base ${
                        isHighlighted
                          ? "border-canvas/15 text-canvas/90"
                          : "border-border/70 text-ink/90"
                      }`}
                    >
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-1 ${
                              isHighlighted ? "text-secondary" : "text-accent"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelect(pkg.name)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isHighlighted
                        ? "bg-accent text-accentInk hover:opacity-90"
                        : "bg-surface text-ink hover:bg-accent hover:text-accentInk"
                    }`}
                  >
                    <span>Reserve Edition</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>

          {venueMode === "destination" && (
            <p className="mt-6 text-sm text-muted text-center">
              {bridalEditions.destinationNote}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
