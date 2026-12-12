"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface PricingSectionProps {
  onSelectCourse: (courseId: string) => void;
}

export function PricingSection({ onSelectCourse }: PricingSectionProps) {
  const { pricingSection } = siteConfig;
  const [billingMode, setBillingMode] = useState<"term" | "annual">("annual");

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {pricingSection.eyebrow}
              </p>
              <h2
                id="pricing-heading"
                className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
              >
                {pricingSection.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {pricingSection.subtitle}
              </p>
            </div>

            <div className="flex flex-col items-start gap-2 lg:items-end">
              <div
                role="group"
                aria-label="Select fee payment schedule"
                className="inline-flex rounded-full bg-canvas p-1.5 ring-1 ring-rule/70"
              >
                <button
                  type="button"
                  aria-pressed={billingMode === "term"}
                  onClick={() => setBillingMode("term")}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    billingMode === "term"
                      ? "bg-accent text-accent-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {pricingSection.termToggleLabel}
                </button>
                <button
                  type="button"
                  aria-pressed={billingMode === "annual"}
                  onClick={() => setBillingMode("annual")}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    billingMode === "annual"
                      ? "bg-accent text-accent-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {pricingSection.annualToggleLabel}
                </button>
              </div>
              <span className="text-xs font-medium text-accent">
                {pricingSection.annualBadge}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {pricingSection.tiers.map((tier, idx) => {
            const fee =
              billingMode === "term" ? tier.termFeeInr : tier.annualFeeInr;
            const note =
              billingMode === "term" ? tier.termNote : tier.annualNote;

            return (
              <Reveal
                key={tier.id}
                delayMs={idx * 70}
                className={`flex flex-col justify-between rounded-3xl bg-canvas p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8 ${
                  tier.highlighted
                    ? "ring-2 ring-accent"
                    : "ring-1 ring-rule/60"
                }`}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                    {tier.trackLabel}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-ink">
                    {tier.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{tier.subtitle}</p>

                  <div className="mt-6 border-y border-rule/60 py-6">
                    <p className="font-serif text-4xl font-medium tabular-nums text-ink">
                      {fee}
                    </p>
                    <p className="mt-1.5 text-sm text-muted">{note}</p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-muted">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed text-ink">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#demo-booking"
                  onClick={() => onSelectCourse(tier.courseId)}
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    tier.highlighted
                      ? "bg-accent text-accent-ink hover:opacity-90"
                      : "bg-surface text-ink ring-1 ring-rule/70 hover:bg-accent hover:text-accent-ink hover:ring-accent"
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delayMs={120}>
          <p className="mt-10 text-center text-sm text-muted">
            {pricingSection.scholarshipNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
