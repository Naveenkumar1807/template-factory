"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Calculator,
  Check,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { AdvisoryTier, PropertyListing, siteConfig } from "@/site.config";
import {
  buildWhatsAppUrl,
  calculateEmiBreakdown,
  formatInr,
  formatLakhs,
} from "@/lib/format";
import { BentoTile } from "./BentoTile";
import { Reveal } from "./Reveal";

interface EmiAndAdvisoryPricingProps {
  linkedProperty: PropertyListing | null;
  onClearLinkedProperty: () => void;
  onSelectMandateTier: (tier: AdvisoryTier) => void;
}

export function EmiAndAdvisoryPricing({
  linkedProperty,
  onClearLinkedProperty,
  onSelectMandateTier,
}: EmiAndAdvisoryPricingProps) {
  const cfg = siteConfig.emiConfig;
  const pricingCfg = siteConfig.advisoryPricing;

  const [propertyLakhs, setPropertyLakhs] = useState<number>(cfg.defaultPropertyLakhs);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(cfg.defaultDownPaymentPct);
  const [interestRate, setInterestRate] = useState<number>(cfg.defaultInterestRate);
  const [tenureYears, setTenureYears] = useState<number>(cfg.defaultTenureYears);
  const [womenRebate, setWomenRebate] = useState<boolean>(false);
  const [mandateMode, setMandateMode] = useState<"buy" | "lease">("buy");

  useEffect(() => {
    if (linkedProperty) {
      setPropertyLakhs(linkedProperty.priceLakhs);
    }
  }, [linkedProperty]);

  const {
    downPaymentInr,
    loanPrincipalInr,
    emi,
    totalInterest,
    totalPayable,
    principalPct,
    interestPct,
    stampDutyInr,
    totalUpfrontInr,
  } = useMemo(() => {
    const valInr = propertyLakhs * 100000;
    const dpInr = (valInr * downPaymentPct) / 100;
    const principal = Math.max(0, valInr - dpInr);
    const calc = calculateEmiBreakdown(principal, interestRate, tenureYears);
    const pPct =
      calc.totalPayable > 0 ? Math.round((principal / calc.totalPayable) * 100) : 100;
    const iPct = Math.max(0, 100 - pPct);
    const stampPct = womenRebate
      ? cfg.stampDutyWomenPct
      : cfg.stampDutyStandardPct;
    const stamp = (valInr * stampPct) / 100;
    const upfront = dpInr + stamp + cfg.registrationFeeInr;

    return {
      downPaymentInr: dpInr,
      loanPrincipalInr: principal,
      emi: calc.emi,
      totalInterest: calc.totalInterest,
      totalPayable: calc.totalPayable,
      principalPct: pPct,
      interestPct: iPct,
      stampDutyInr: stamp,
      totalUpfrontInr: upfront,
    };
  }, [
    propertyLakhs,
    downPaymentPct,
    interestRate,
    tenureYears,
    womenRebate,
    cfg.stampDutyStandardPct,
    cfg.stampDutyWomenPct,
    cfg.registrationFeeInr,
  ]);

  const resetDefaults = () => {
    onClearLinkedProperty();
    setPropertyLakhs(cfg.defaultPropertyLakhs);
    setDownPaymentPct(cfg.defaultDownPaymentPct);
    setInterestRate(cfg.defaultInterestRate);
    setTenureYears(cfg.defaultTenureYears);
    setWomenRebate(false);
  };

  const whatsappEmiMessage = [
    `Hello ${siteConfig.brand.principalName}, I modeled an EMI scenario on ${siteConfig.brand.name}:`,
    linkedProperty
      ? `• Mandate: ${linkedProperty.title} (${linkedProperty.mandateCode})`
      : null,
    `• Property Value: ${formatLakhs(propertyLakhs)}`,
    `• Loan Principal (${100 - downPaymentPct}% LTV): ${formatLakhs(loanPrincipalInr / 100000)}`,
    `• Rate & Tenure: ${interestRate.toFixed(2)}% p.a. for ${tenureYears} yrs`,
    `• Estimated EMI: ${formatInr(emi)}/month`,
    `Please advise on bank sanction options.`,
  ]
    .filter(Boolean)
    .join("\n");

  const visibleTiers = pricingCfg.tiers.filter((tier) => tier.mode === mandateMode);

  return (
    <section
      id="emi-and-fees"
      aria-labelledby="emi-heading"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"
    >
      <Reveal>
        {/* Part 1: Interactive Home Loan & Stamp Duty Desk */}
        <div id="emi-calculator">
          <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-copper">
                Financial Modeling Workbench
              </p>
              <h2
                id="emi-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                {cfg.heading}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted">
              {cfg.subheading}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Sliders Cell */}
            <BentoTile className="p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-5">
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-copper" />
                  <span className="text-sm font-semibold text-ink">
                    Loan Parameters (INR)
                  </span>
                </div>

                {linkedProperty ? (
                  <div className="flex items-center gap-2 rounded-xl bg-elevated px-3 py-1.5 text-xs">
                    <span className="font-semibold text-copper">
                      {linkedProperty.mandateCode}
                    </span>
                    <span className="max-w-[180px] truncate text-muted">
                      {linkedProperty.title}
                    </span>
                    <button
                      type="button"
                      onClick={onClearLinkedProperty}
                      aria-label="Clear linked property"
                      className="text-xs text-muted hover:text-ink"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={resetDefaults}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                )}
              </div>

              <div className="mt-6 space-y-6">
                {/* Property Value */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="emi-property-value"
                      className="text-sm font-medium text-muted"
                    >
                      Property Consideration
                    </label>
                    <span className="font-display text-xl font-bold text-ink tabular-nums">
                      {formatLakhs(propertyLakhs)}
                    </span>
                  </div>
                  <input
                    id="emi-property-value"
                    type="range"
                    min={cfg.minPropertyLakhs}
                    max={cfg.maxPropertyLakhs}
                    step={25}
                    value={propertyLakhs}
                    onChange={(e) => setPropertyLakhs(Number(e.target.value))}
                    className="arch-range mt-3"
                  />
                  <div className="mt-2 flex justify-between text-xs text-muted tabular-nums">
                    <span>{formatLakhs(cfg.minPropertyLakhs)}</span>
                    <span>
                      {formatLakhs(
                        Math.round((cfg.minPropertyLakhs + cfg.maxPropertyLakhs) / 2)
                      )}
                    </span>
                    <span>{formatLakhs(cfg.maxPropertyLakhs)}</span>
                  </div>
                </div>

                {/* Down Payment */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="emi-down-payment"
                      className="text-sm font-medium text-muted"
                    >
                      Down Payment ({downPaymentPct}% · LTV {100 - downPaymentPct}%)
                    </label>
                    <span className="font-display text-lg font-bold text-ink tabular-nums">
                      {formatLakhs(downPaymentInr / 100000)}
                    </span>
                  </div>
                  <input
                    id="emi-down-payment"
                    type="range"
                    min={10}
                    max={60}
                    step={5}
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    className="arch-range mt-3"
                  />
                  <div className="mt-2 flex justify-between text-xs text-muted">
                    <span>10% Min</span>
                    <span>20% Standard</span>
                    <span>60% Equity Heavy</span>
                  </div>
                </div>

                {/* Interest Rate + Bank Presets */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="emi-interest-rate"
                      className="text-sm font-medium text-muted"
                    >
                      Home Loan Rate (p.a.)
                    </label>
                    <span className="font-display text-lg font-bold text-copper tabular-nums">
                      {interestRate.toFixed(2)}%
                    </span>
                  </div>
                  <input
                    id="emi-interest-rate"
                    type="range"
                    min={7.25}
                    max={12.0}
                    step={0.05}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="arch-range mt-3"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cfg.bankPresets.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setInterestRate(preset.rate)}
                        className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors tabular-nums ${
                          Math.abs(interestRate - preset.rate) < 0.01
                            ? "border-copper bg-copper/15 text-copper"
                            : "border-hairline bg-elevated text-muted hover:text-ink"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tenure */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="emi-tenure"
                      className="text-sm font-medium text-muted"
                    >
                      Loan Tenure
                    </label>
                    <span className="font-display text-lg font-bold text-ink tabular-nums">
                      {tenureYears} Years ({tenureYears * 12} EMIs)
                    </span>
                  </div>
                  <input
                    id="emi-tenure"
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="arch-range mt-3"
                  />
                </div>
              </div>
            </BentoTile>

            {/* Right Breakdown Output Cell */}
            <BentoTile className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <span className="text-sm font-medium text-muted">
                    Estimated Monthly EMI
                  </span>
                  <p
                    aria-live="polite"
                    className="mt-2 font-display text-4xl font-bold tracking-tight text-ink tabular-nums"
                  >
                    {formatInr(emi)}
                    <span className="text-base font-normal text-muted"> /mo</span>
                  </p>

                  {/* Stacked Ratio Bar: Smoked Slate + Copper */}
                  <div className="mt-6">
                    <div className="flex h-3 w-full overflow-hidden rounded-full bg-elevated">
                      <div
                        style={{ width: `${principalPct}%` }}
                        className="bg-muted/60 transition-all duration-300"
                        title={`Principal ${principalPct}%`}
                      />
                      <div
                        style={{ width: `${interestPct}%` }}
                        className="bg-copper transition-all duration-300"
                        title={`Interest ${interestPct}%`}
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-xs tabular-nums">
                      <span className="flex items-center gap-2 text-ink">
                        <span className="h-2.5 w-2.5 rounded-full bg-muted/70" />
                        Principal ({principalPct}%)
                      </span>
                      <span className="flex items-center gap-2 text-ink">
                        <span className="h-2.5 w-2.5 rounded-full bg-copper" />
                        Interest ({interestPct}%)
                      </span>
                    </div>
                  </div>

                  {/* Financial Ledger Rows */}
                  <dl className="mt-6 space-y-3 border-t border-hairline pt-5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted">Sanctioned Loan Principal</dt>
                      <dd className="font-semibold text-ink tabular-nums">
                        {formatLakhs(loanPrincipalInr / 100000)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">Total Interest Over {tenureYears} Yrs</dt>
                      <dd className="font-semibold text-copper tabular-nums">
                        {formatLakhs(totalInterest / 100000)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-hairline pb-3">
                      <dt className="text-muted">Total Loan Outflow</dt>
                      <dd className="font-semibold text-ink tabular-nums">
                        {formatLakhs(totalPayable / 100000)}
                      </dd>
                    </div>

                    {/* Maharashtra Stamp Duty Estimator */}
                    <div className="pt-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-copper">
                          Maharashtra Stamp Duty &amp; Reg.
                        </span>
                        <button
                          type="button"
                          onClick={() => setWomenRebate((v) => !v)}
                          aria-pressed={womenRebate}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                            womenRebate
                              ? "border-copper bg-copper/15 text-copper"
                              : "border-hairline bg-elevated text-muted hover:text-ink"
                          }`}
                        >
                          {womenRebate
                            ? `Women Buyer (${cfg.stampDutyWomenPct}%)`
                            : `Standard (${cfg.stampDutyStandardPct}%)`}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">
                        Stamp Duty + Reg. ({formatInr(cfg.registrationFeeInr)})
                      </dt>
                      <dd className="font-semibold text-ink tabular-nums">
                        {formatLakhs((stampDutyInr + cfg.registrationFeeInr) / 100000)}
                      </dd>
                    </div>
                    <div className="flex justify-between rounded-xl bg-elevated px-3.5 py-2.5 font-semibold">
                      <dt className="text-ink">Total Upfront Equity Needed</dt>
                      <dd className="text-ink tabular-nums">
                        {formatLakhs(totalUpfrontInr / 100000)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <a
                  href={buildWhatsAppUrl(whatsappEmiMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-copper px-5 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send EMI Brief to Bank Desk</span>
                </a>
              </div>
            </BentoTile>
          </div>
        </div>

        {/* Part 2: Transparent Advisory Fee & Mandate Structures (Buy / Lease Toggle + Prefill) */}
        <div className="mt-20 border-t border-hairline pt-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-copper">Advisory Fee Schedule</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {pricingCfg.heading}
              </h3>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">
                {pricingCfg.subheading}
              </p>
            </div>

            {/* Buy / Lease Toggle */}
            <div
              role="group"
              aria-label="Advisory mandate type"
              className="inline-flex self-start rounded-xl border border-hairline bg-surface p-1 md:self-auto"
            >
              <button
                type="button"
                aria-pressed={mandateMode === "buy"}
                onClick={() => setMandateMode("buy")}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  mandateMode === "buy"
                    ? "bg-copper text-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                Buy Mandate
              </button>
              <button
                type="button"
                aria-pressed={mandateMode === "lease"}
                onClick={() => setMandateMode("lease")}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  mandateMode === "lease"
                    ? "bg-copper text-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                Lease Mandate
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {visibleTiers.map((tier) => (
              <BentoTile
                key={tier.id}
                className={`p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-0.5 ${
                  tier.featured ? "border-copper/60" : ""
                }`}
              >
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-copper">
                        {tier.idealFor}
                      </span>
                      {tier.featured && (
                        <span className="rounded-lg bg-copper/15 px-2.5 py-0.5 text-xs font-semibold text-copper">
                          Most Selected
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 font-display text-xl font-bold text-ink">
                      {tier.name}
                    </h4>

                    <p className="mt-3 font-display text-3xl font-bold text-ink tabular-nums">
                      {tier.feeLabel}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {tier.feeNote}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                      {tier.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-muted"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectMandateTier(tier)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      tier.featured
                        ? "bg-copper text-white hover:opacity-90"
                        : "border border-hairline bg-elevated text-ink hover:border-copper"
                    }`}
                  >
                    <span>Prefill Brief with This Mandate</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </BentoTile>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
