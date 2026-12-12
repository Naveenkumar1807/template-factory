"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface PricingSectionProps {
  onSelectPlan: (treatmentTitle: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billingMode, setBillingMode] = useState<"individual" | "family">(
    "individual"
  );

  const handleSelectPlan = (bookingTarget: string) => {
    onSelectPlan(bookingTarget);
    const el = document.getElementById("appointment");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="pricing"
      className="border-y border-border/70 bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.pricing.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {siteConfig.pricing.subheading}
              </p>
            </div>

            {/* Individual / Family Toggle */}
            <div
              role="group"
              aria-label="Choose individual or family care pricing"
              className="inline-flex rounded-full border border-border bg-card p-1.5 shadow-sm"
            >
              <button
                type="button"
                aria-pressed={billingMode === "individual"}
                onClick={() => setBillingMode("individual")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  billingMode === "individual"
                    ? "bg-accent text-accent-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                {siteConfig.pricing.individualLabel}
              </button>
              <button
                type="button"
                aria-pressed={billingMode === "family"}
                onClick={() => setBillingMode("family")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  billingMode === "family"
                    ? "bg-accent text-accent-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                {siteConfig.pricing.familyLabel}
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {siteConfig.pricing.plans.map((plan, idx) => {
            const tier =
              billingMode === "individual" ? plan.individual : plan.family;

            return (
              <Reveal key={plan.id} delayMs={idx * 70}>
                <article
                  className={`flex h-full flex-col justify-between rounded-3xl p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 sm:p-9 ${
                    plan.featured
                      ? "bg-card ring-2 ring-accent shadow-md"
                      : "bg-card ring-1 ring-border/70"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl text-ink">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                          Most Chosen
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-base leading-relaxed text-muted">
                      {plan.tagline}
                    </p>

                    <div className="mt-7 border-y border-border/70 py-6">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-4xl text-ink sm:text-5xl">
                          {tier.price}
                        </span>
                        <span className="text-sm text-muted">
                          {tier.cadence}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-medium text-accent">
                        {tier.emiNote}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3 text-base text-muted">
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => handleSelectPlan(plan.bookingTarget)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold transition-colors ${
                        plan.featured
                          ? "bg-accent text-accent-ink hover:bg-accent-hover"
                          : "bg-surface text-ink hover:bg-accent hover:text-accent-ink"
                      }`}
                    >
                      Book {plan.name}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
