"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";
import { formatInr } from "./whatsapp";

interface PricingSectionProps {
  onSelectPackage: (roomId: string, stayMode: "weekday" | "weekend") => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const { pricing } = siteConfig;
  const [stayMode, setStayMode] = useState<"weekday" | "weekend">("weekday");

  const handleChooseTier = (roomId: string) => {
    onSelectPackage(roomId, stayMode);
    const el = document.getElementById("enquiry");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2
                id="pricing-heading"
                className="font-display text-3xl font-normal leading-tight text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                {pricing.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {pricing.intro}
              </p>
            </div>

            <div className="flex flex-col items-start gap-2.5 lg:items-end">
              <div
                role="group"
                aria-label="Choose stay tariff schedule"
                className="inline-flex rounded-full border border-hairline bg-surface p-1"
              >
                <button
                  type="button"
                  aria-pressed={stayMode === "weekday"}
                  onClick={() => setStayMode("weekday")}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    stayMode === "weekday"
                      ? "bg-indigo text-white"
                      : "text-ink hover:text-indigo"
                  }`}
                >
                  {pricing.weekdayLabel}
                </button>
                <button
                  type="button"
                  aria-pressed={stayMode === "weekend"}
                  onClick={() => setStayMode("weekend")}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    stayMode === "weekend"
                      ? "bg-indigo text-white"
                      : "text-ink hover:text-indigo"
                  }`}
                >
                  {pricing.weekendLabel}
                </button>
              </div>
              <p className="text-sm text-muted">
                {stayMode === "weekday"
                  ? pricing.weekdaySubnote
                  : pricing.weekendSubnote}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {pricing.tiers.map((tier) => {
            const activePrice =
              stayMode === "weekday" ? tier.weekdayInr : tier.weekendRetreatInr;

            return (
              <article
                key={tier.id}
                className={`flex flex-col justify-between rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 sm:p-9 ${
                  tier.highlighted
                    ? "border-indigo bg-surface/80 shadow-md"
                    : "border-hairline bg-card"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-normal text-ink">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="rounded-full bg-indigo px-3 py-1 text-xs font-semibold text-white">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-base text-muted">{tier.subtitle}</p>

                  <div className="mt-6 border-y border-hairline py-5">
                    <p className="font-display text-4xl font-normal tabular-nums text-ink">
                      {formatInr(activePrice)}
                    </p>
                    <p className="mt-1 text-sm text-muted">{tier.unitLabel}</p>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-sm text-ink sm:text-base">
                    {tier.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-3">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-indigo"
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChooseTier(tier.roomId)}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                    tier.highlighted
                      ? "bg-indigo text-white hover:bg-teak"
                      : "border border-hairline bg-surface/75 text-ink hover:border-indigo hover:bg-indigo hover:text-white"
                  }`}
                >
                  {tier.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
