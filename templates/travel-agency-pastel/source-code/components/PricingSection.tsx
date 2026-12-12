"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/site.config";
import { formatInr } from "@/lib/format";
import { Reveal } from "./Reveal";

interface PricingSectionProps {
  onSelectTierForEnquiry: (tierName: string) => void;
}

export function PricingSection({
  onSelectTierForEnquiry,
}: PricingSectionProps) {
  const [partyMode, setPartyMode] = useState<"couple" | "group">("couple");

  return (
    <section
      id="pricing"
      className="py-24 lg:py-32"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="pricing-heading"
                className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
              >
                {siteConfig.pricingSection.heading}
              </h2>
              <p className="mt-4 text-base text-muted sm:text-lg">
                {siteConfig.pricingSection.subline}
              </p>
            </div>

            <div
              role="group"
              aria-label="Select traveller party size"
              className="inline-flex w-fit rounded-full border border-border bg-surface p-1"
            >
              <button
                type="button"
                onClick={() => setPartyMode("couple")}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  partyMode === "couple"
                    ? "bg-accent text-accent-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                Couples (2 Guests)
              </button>
              <button
                type="button"
                onClick={() => setPartyMode("group")}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  partyMode === "group"
                    ? "bg-accent text-accent-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                Small Group (4+ Guests)
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {siteConfig.pricingSection.tiers.map((tier, idx) => {
            const price =
              partyMode === "couple" ? tier.couplePriceInr : tier.groupPriceInr;
            const isHighlighted = Boolean("highlighted" in tier && tier.highlighted);
            return (
              <Reveal key={tier.id} delayMs={idx * 75}>
                <div
                  className={`flex h-full flex-col justify-between rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 ${
                    isHighlighted
                      ? "border-2 border-accent bg-card shadow-lg"
                      : "border border-border bg-card shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {tier.name}
                      </h3>
                      {isHighlighted && (
                        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-base text-muted">{tier.subtitle}</p>

                    <div className="mt-8 border-y border-border py-6">
                      <span className="font-display text-4xl font-semibold tabular-nums text-ink">
                        {formatInr(price)}
                      </span>
                      <span className="ml-2 text-sm text-muted">
                        {tier.unitLabel}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-base text-muted"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTierForEnquiry(tier.name)}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isHighlighted
                        ? "bg-accent text-accent-ink"
                        : "bg-surface text-ink hover:bg-accent-soft"
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
