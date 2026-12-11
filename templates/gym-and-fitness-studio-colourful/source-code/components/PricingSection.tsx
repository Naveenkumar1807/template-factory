"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { siteConfig, type PricingTier } from "@/site.config";
import { ACCENT_STYLES } from "@/lib/theme";
import { buildWhatsAppUrl, formatINR } from "@/lib/whatsapp";

type BillingCycle = "monthly" | "quarterly" | "annual";

const BILLING_LABELS: Record<BillingCycle, { label: string; badge?: string; months: number }> = {
  monthly: { label: "Monthly", months: 1 },
  quarterly: { label: "Quarterly", badge: "SAVE 10%", months: 3 },
  annual: { label: "Annual", badge: "SAVE 20%", months: 12 },
};

export function PricingSection() {
  const { pricing } = siteConfig;
  const [cycle, setCycle] = useState<BillingCycle>("quarterly");

  const getPrice = (tier: PricingTier) => {
    if (cycle === "monthly") return tier.monthlyInr;
    if (cycle === "quarterly") return tier.quarterlyInr;
    return tier.annualInr;
  };

  const getPerMonth = (tier: PricingTier) => {
    return Math.round(getPrice(tier) / BILLING_LABELS[cycle].months);
  };

  const buildTierLink = (tier: PricingTier) => {
    const price = formatINR(getPrice(tier));
    return buildWhatsAppUrl(
      `Hi PaceLab Athletic! I'm interested in the ${tier.name} (${BILLING_LABELS[cycle].label} plan — ${price}). Please share onboarding steps.`
    );
  };

  return (
    <section id="pricing" className="border-b border-border bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Billing Toggle */}
        <div className="grid grid-cols-1 gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-vermilion">
              {pricing.sectionIndex} / MEMBERSHIPS IN INR
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl">
              {pricing.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              {pricing.subheading}
            </p>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div
              role="group"
              aria-label="Select billing cycle"
              className="inline-flex w-full border border-ink bg-card p-1 sm:w-auto"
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
                    className={`flex flex-1 items-center justify-center gap-1.5 px-3.5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors sm:flex-initial ${
                      active ? "bg-ink text-canvas" : "text-muted hover:text-ink"
                    }`}
                  >
                    <span>{info.label}</span>
                    {info.badge && (
                      <span className="bg-volt px-1.5 py-0.5 text-[9px] font-bold text-voltInk">
                        {info.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-Column Swiss Pricing Blocks */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {pricing.tiers.map((tier) => {
            const accent = ACCENT_STYLES[tier.accent];
            const total = getPrice(tier);
            const perMonth = getPerMonth(tier);

            return (
              <article
                key={tier.id}
                className={`relative flex flex-col justify-between border bg-card transition-transform duration-200 ${
                  tier.popular
                    ? "border-2 border-ink shadow-[6px_6px_0px_0px_var(--color-vermilion)] lg:-translate-y-2"
                    : "border-border"
                }`}
              >
                <div>
                  <div className={`flex items-center justify-between px-6 py-3 ${accent.bg} ${accent.textOnBg}`}>
                    <span className="font-mono text-xs font-bold uppercase tracking-widest">
                      {tier.code}
                    </span>
                    {tier.popular && (
                      <span className="inline-flex items-center gap-1 bg-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-canvas">
                        <Sparkles className="h-3 w-3" />
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="p-6 sm:p-8">
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                      {tier.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{tier.tagline}</p>

                    <div className="mt-6 border-y border-border py-5">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-4xl font-bold tracking-tight text-ink">
                          {formatINR(total)}
                        </span>
                        <span className="font-mono text-xs uppercase text-muted">
                          / {BILLING_LABELS[cycle].label}
                        </span>
                      </div>
                      {cycle !== "monthly" && (
                        <p className="mt-1.5 font-mono text-xs font-bold text-vermilion">
                          Effective {formatINR(perMonth)} / month (incl. GST)
                        </p>
                      )}
                      {cycle === "monthly" && (
                        <p className="mt-1.5 font-mono text-xs text-muted">
                          All taxes included · zero lock-in
                        </p>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-3 text-sm text-ink">
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center ${accent.bg} ${accent.textOnBg}`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-0 sm:px-8 sm:pb-8">
                  <a
                    href={buildTierLink(tier)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex w-full items-center justify-center gap-2 px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                      tier.popular
                        ? "bg-vermilion text-white hover:bg-ink hover:text-canvas"
                        : "border border-ink bg-surface text-ink hover:bg-ink hover:text-canvas"
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Student & Duo Callout Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-ink bg-volt px-6 py-4 text-voltInk sm:flex-row sm:items-center">
          <p className="font-mono text-xs font-bold uppercase tracking-wider sm:text-sm">
            {pricing.studentDuoNote}
          </p>
          <a
            href={buildWhatsAppUrl(
              "Hi PaceLab Athletic! I'd like details on the Student / Duo 15% pass."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 bg-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-canvas"
          >
            <span>Verify Eligibility</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
