"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig, type PricingPlan } from "@/site.config";
import { useEnquiry } from "./EnquiryContext";
import { useToast } from "./Toast";
import { Reveal } from "./Reveal";

export function PricingSection() {
  const [billingMode, setBillingMode] = useState<"single" | "weekly">("single");
  const { triggerPrefill } = useEnquiry();
  const { showToast } = useToast();

  const handleSelectPlan = (plan: PricingPlan) => {
    const modeLabel =
      billingMode === "weekly" ? "Weekly Tiffin (5 Days)" : "Single Meal / Box";
    const price =
      billingMode === "weekly" ? plan.weeklyPrice : plan.singlePrice;
    const eventType =
      plan.id === "plan-corporate" || billingMode === "weekly"
        ? siteConfig.enquirySection.eventTypes[1]
        : siteConfig.enquirySection.eventTypes[3];

    triggerPrefill(
      eventType,
      `Interested in ${plan.name} (${modeLabel} at ${siteConfig.cart.currencySymbol}${price}). Please share menu schedule and delivery confirmation.`
    );
    showToast(`Selected ${plan.name} — form prefilled below`, "info");

    const enquiryEl = document.getElementById("enquiry");
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="pricing"
      className="border-b border-hairline bg-surface/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-crimson">
                {siteConfig.pricingSection.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.pricingSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {siteConfig.pricingSection.description}
              </p>
            </div>

            {/* Single Meal / Weekly Tiffin Toggle */}
            <div
              role="group"
              aria-label="Select meal plan frequency"
              className="inline-flex items-center rounded-full border border-hairline bg-card p-1.5 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setBillingMode("single")}
                aria-pressed={billingMode === "single"}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                  billingMode === "single"
                    ? "bg-crimson text-white shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                {siteConfig.pricingSection.singleToggleLabel}
              </button>
              <button
                type="button"
                onClick={() => setBillingMode("weekly")}
                aria-pressed={billingMode === "weekly"}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                  billingMode === "weekly"
                    ? "bg-crimson text-white shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span>{siteConfig.pricingSection.weeklyToggleLabel}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                    billingMode === "weekly"
                      ? "bg-white/20 text-white"
                      : "bg-crimson/10 text-crimson"
                  }`}
                >
                  {siteConfig.pricingSection.weeklyBadgeNote}
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Plans Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {siteConfig.pricingSection.plans.map((plan) => {
            const activePrice =
              billingMode === "weekly" ? plan.weeklyPrice : plan.singlePrice;
            const unitLabel =
              billingMode === "weekly"
                ? plan.weeklyUnitLabel
                : plan.singleUnitLabel;

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-3xl p-8 transition duration-300 hover:-translate-y-1 ${
                  plan.featured
                    ? "border-2 border-crimson bg-card shadow-lg"
                    : "border border-hairline bg-card shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="shrink-0 rounded-full bg-crimson px-3 py-1 text-xs font-semibold text-white">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm font-medium text-crimson">
                    {plan.subtitle}
                  </p>

                  <div className="mt-6 border-y border-hairline py-5">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="font-display text-4xl font-bold text-ink">
                        {siteConfig.cart.currencySymbol}
                        {activePrice.toLocaleString("en-IN")}
                      </span>
                      <span className="text-sm text-muted">{unitLabel}</span>
                    </div>
                    {billingMode === "weekly" && (
                      <p className="mt-1.5 text-xs font-semibold text-leaf">
                        {plan.weeklySavingsNote}
                      </p>
                    )}
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-muted">
                    {plan.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan)}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                    plan.featured
                      ? "bg-crimson text-white hover:bg-copper"
                      : "border border-ink/20 bg-surface text-ink hover:border-crimson hover:bg-crimson hover:text-white"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
