"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { PricingPackage, siteConfig } from "@/site.config";
import { CartItem, formatInr } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

interface PricingSectionProps {
  onSelectPackage: (item: Omit<CartItem, "quantity">) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const { eyebrow, title, subtitle, singleLabel, clubLabel, packages } =
    siteConfig.pricingSection;
  const [billingMode, setBillingMode] = useState<"single" | "club">("single");

  const handleChoose = (pkg: PricingPackage) => {
    const isClub = billingMode === "club";
    onSelectPackage({
      id: `${pkg.id}-${billingMode}`,
      name: isClub ? `${pkg.name} (Monthly Club)` : pkg.name,
      priceInr: isClub ? pkg.clubPriceInr : pkg.singlePriceInr,
      unitLabel: isClub ? pkg.clubUnitLabel : pkg.singleUnitLabel,
    });
  };

  return (
    <section
      id="pricing"
      className="border-t border-border/70 bg-surface/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-jaggery">{eyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {subtitle}
              </p>
            </div>

            <div
              role="group"
              aria-label="Box cadence toggle"
              className="inline-flex self-start rounded-full border border-border bg-card p-1 lg:self-auto"
            >
              <button
                type="button"
                onClick={() => setBillingMode("single")}
                aria-pressed={billingMode === "single"}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  billingMode === "single"
                    ? "gradient-bg-warm text-white shadow-xs"
                    : "text-muted hover:text-ink"
                }`}
              >
                {singleLabel}
              </button>
              <button
                type="button"
                onClick={() => setBillingMode("club")}
                aria-pressed={billingMode === "club"}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  billingMode === "club"
                    ? "gradient-bg-warm text-white shadow-xs"
                    : "text-muted hover:text-ink"
                }`}
              >
                {clubLabel}
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {packages.map((pkg, idx) => {
            const price =
              billingMode === "club" ? pkg.clubPriceInr : pkg.singlePriceInr;
            const unit =
              billingMode === "club" ? pkg.clubUnitLabel : pkg.singleUnitLabel;

            return (
              <Reveal key={pkg.id} delayMs={idx * 80}>
                <article
                  className={`flex h-full flex-col justify-between rounded-[2rem] bg-card p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1 ${
                    pkg.popular ? "ring-2 ring-jaggery" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {pkg.name}
                      </h3>
                      {pkg.popular && (
                        <span className="gradient-bg-warm inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          Popular
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-base leading-relaxed text-muted">
                      {pkg.tagline}
                    </p>

                    <div className="mt-6 border-y border-border/70 py-5">
                      <span className="font-display text-4xl font-semibold text-ink">
                        {formatInr(price)}
                      </span>
                      <span className="ml-2 text-sm text-muted">/ {unit}</span>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {pkg.includes.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink sm:text-base"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-jaggery"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoose(pkg)}
                    className={`mt-8 w-full rounded-full px-6 py-3.5 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery ${
                      pkg.popular
                        ? "gradient-bg-warm text-white shadow-md hover:opacity-95"
                        : "border border-border bg-surface text-ink hover:border-jaggery hover:bg-jaggery/10"
                    }`}
                  >
                    {billingMode === "club"
                      ? "Prefill Monthly Club on WhatsApp"
                      : "Add Box & Prefill Order"}
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
