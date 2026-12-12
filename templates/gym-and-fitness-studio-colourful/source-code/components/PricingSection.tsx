"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { siteConfig, type PricingTier } from "@/site.config";
import { buildWhatsAppUrl, formatINR } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

type BillingCycle = "monthly" | "quarterly" | "annual";

const BILLING_LABELS: Record<
  BillingCycle,
  { label: string; badge?: string; months: number }
> = {
  monthly: { label: "Monthly", months: 1 },
  quarterly: { label: "Quarterly", badge: "Save 10%", months: 3 },
  annual: { label: "Annual", badge: "Save 20%", months: 12 },
};

export function PricingSection() {
  const { pricing } = siteConfig;
  const [cycle, setCycle] = useState<BillingCycle>("quarterly");

  const getPrice = (tier: PricingTier) => {
    if (cycle === "monthly") return tier.monthlyInr;
    if (cycle === "quarterly") return tier.quarterlyInr;
    return tier.annualInr;
  };

  const getPerMonth = (tier: PricingTier) =>
    Math.round(getPrice(tier) / BILLING_LABELS[cycle].months);

  const buildTierLink = (tier: PricingTier) => {
    const price = formatINR(getPrice(tier));
    return buildWhatsAppUrl(
      `Hi PaceLab Athletic! I'm interested in the ${tier.name} (${BILLING_LABELS[cycle].label} plan — ${price}). Please share onboarding steps.`
    );
  };

  return (
    <section
      id="pricing"
      className="border-b border-border bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Billing Toggle */}
        <Reveal>
          <div className="grid grid-cols-1 gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                {pricing.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {pricing.heading}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {pricing.subheading}
              </p>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div
                role="group"
                aria-label="Select billing cycle"
                className="inline-flex w-full rounded-xl border border-border bg-surface p-1.5 sm:w-auto"
              >
                {(Object.keys(BILLING_LABELS) as BillingCycle[]).map((key) => {
                  const active = cycle === key;
                  const info = BILLING_LABELS[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCycle(key)}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:flex-initial ${
                        active
                          ? "bg-ink text-canvas"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      <span>{info.label}</span>
                      {info.badge && (
                        <span
                          className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                            active
                              ? "bg-accent text-accentInk"
                              : "bg-card text-accent"
                          }`}
                        >
                          {info.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3-Column Membership Tiers */}
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-stretch">
          {pricing.tiers.map((tier, idx) => {
            const total = getPrice(tier);
            const perMonth = getPerMonth(tier);

            return (
              <Reveal key={tier.id} delayMs={idx * 80} className="flex">
                <article
                  className={`flex w-full flex-col justify-between rounded-3xl bg-card p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
                    tier.popular
                      ? "border-2 border-accent shadow-lg lg:-translate-y-2"
                      : "border border-border"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {tier.code}
                      </span>
                      {tier.popular && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accentInk">
                          <Sparkles className="h-3.5 w-3.5" />
                          Most Popular
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink">
                      {tier.name}
                    </h3>
                    <p className="mt-2 text-base text-muted">{tier.tagline}</p>

                    <div className="mt-6 border-y border-border py-6">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-4xl font-extrabold tracking-tight text-ink tabular-nums">
                          {formatINR(total)}
                        </span>
                        <span className="text-sm text-muted">
                          / {BILLING_LABELS[cycle].label}
                        </span>
                      </div>
                      {cycle !== "monthly" ? (
                        <p className="mt-2 text-sm font-semibold text-accent tabular-nums">
                          Effective {formatINR(perMonth)} / month (incl. GST)
                        </p>
                      ) : (
                        <p className="mt-2 text-sm text-muted">
                          All taxes included · zero lock-in
                        </p>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {tier.perks.map((perk) => (
                        <li
                          key={perk}
                          className="flex items-start gap-3 text-base leading-snug text-ink"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              tier.popular
                                ? "bg-accent text-accentInk"
                                : "bg-surface text-accent"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <a
                      href={buildTierLink(tier)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-colors ${
                        tier.popular
                          ? "bg-accent text-accentInk hover:bg-accentHover"
                          : "border border-ink/25 bg-surface text-ink hover:border-ink hover:bg-ink hover:text-canvas"
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Student & Duo Callout */}
        <Reveal className="mt-10">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-accent/35 bg-surface px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <p className="text-base font-medium text-ink">
              {pricing.studentDuoNote}
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hi PaceLab Athletic! I'd like details on the Student / Duo 15% pass."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent hover:text-accentInk"
            >
              <span>Verify Eligibility</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
