"use client";

import { useState } from "react";
import { ArrowDownRight, Check } from "lucide-react";
import { siteConfig, type PricingPackage } from "@/site.config";
import Reveal from "./Reveal";

export interface ReservationPrefill {
  dietary: string;
  seatingZone: string;
  partySize: string;
  notes: string;
}

interface PricingSectionProps {
  onSelectPackage: (prefill: ReservationPrefill) => void;
}

export default function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const { pricingSection } = siteConfig;
  const [mode, setMode] = useState<"veg" | "coastal">("coastal");

  const handleChoose = (pkg: PricingPackage) => {
    const dietaryLabel =
      mode === "veg" ? "Strictly Vegetarian" : pkg.prefillDietary;
    const modeLabel =
      mode === "veg"
        ? pricingSection.toggleOptions.vegLabel
        : pricingSection.toggleOptions.coastalLabel;

    onSelectPackage({
      dietary: dietaryLabel,
      seatingZone: pkg.prefillZone,
      partySize: pkg.prefillPartySize,
      notes: `${pkg.prefillNote} (${modeLabel})`,
    });

    const reserveEl = document.getElementById("reserve");
    reserveEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {pricingSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                {pricingSection.subtitle}
              </p>
            </div>

            {/* Vegetarian / Coastal Feast Toggle */}
            <div
              role="tablist"
              aria-label="Choose tasting menu style"
              className="inline-flex rounded-full border border-hairline bg-card p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "veg"}
                onClick={() => setMode("veg")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  mode === "veg"
                    ? "bg-ink text-canvas"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-veg" aria-hidden="true" />
                <span>{pricingSection.toggleOptions.vegLabel}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "coastal"}
                onClick={() => setMode("coastal")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  mode === "coastal"
                    ? "bg-accent text-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    mode === "coastal" ? "bg-white" : "bg-accent"
                  }`}
                  aria-hidden="true"
                />
                <span>{pricingSection.toggleOptions.coastalLabel}</span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricingSection.packages.map((pkg, idx) => {
            const price = mode === "veg" ? pkg.vegPriceInr : pkg.coastalPriceInr;
            const summary = mode === "veg" ? pkg.vegSummary : pkg.coastalSummary;

            return (
              <Reveal key={pkg.id} delayMs={idx * 70}>
                <article
                  className={`flex h-full flex-col justify-between rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
                    pkg.recommended
                      ? "border-2 border-accent bg-card shadow-lg"
                      : "border border-hairline bg-card"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {pkg.name}
                      </h3>
                      {pkg.recommended && (
                        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                          Signature
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm text-muted">{pkg.subtitle}</p>

                    <div className="mt-6 flex items-baseline gap-2 border-b border-hairline pb-6">
                      <span className="font-display text-4xl font-semibold tabular-nums text-ink">
                        ₹{price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-sm text-muted">{pkg.priceUnit}</span>
                    </div>

                    <p className="mt-5 text-base leading-relaxed text-muted">{summary}</p>

                    <ul className="mt-6 space-y-3">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-ink">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoose(pkg)}
                    className={`mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
                      pkg.recommended
                        ? "bg-accent text-white hover:bg-accent-hover"
                        : "border border-hairline bg-surface text-ink hover:border-accent hover:text-accent"
                    }`}
                  >
                    <span>Reserve This Experience</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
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
