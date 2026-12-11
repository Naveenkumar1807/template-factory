"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Calculator, MessageCircle, RotateCcw } from "lucide-react";
import { PropertyListing, siteConfig } from "@/site.config";
import {
  buildWhatsAppUrl,
  calculateEmiBreakdown,
  formatInr,
  formatLakhs,
} from "@/lib/format";
import { BentoTile } from "./BentoTile";

interface EmiCalculatorProps {
  linkedProperty: PropertyListing | null;
  onClearLinkedProperty: () => void;
}

export function EmiCalculator({
  linkedProperty,
  onClearLinkedProperty,
}: EmiCalculatorProps) {
  const cfg = siteConfig.emiConfig;
  const [propertyLakhs, setPropertyLakhs] = useState<number>(cfg.defaultPropertyLakhs);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(cfg.defaultDownPaymentPct);
  const [interestRate, setInterestRate] = useState<number>(cfg.defaultInterestRate);
  const [tenureYears, setTenureYears] = useState<number>(cfg.defaultTenureYears);
  const [womenRebate, setWomenRebate] = useState<boolean>(false);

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
    linkedProperty ? `• Mandate: ${linkedProperty.title} (${linkedProperty.mandateCode})` : null,
    `• Property Value: ${formatLakhs(propertyLakhs)}`,
    `• Loan Principal (${100 - downPaymentPct}% LTV): ${formatLakhs(loanPrincipalInr / 100000)}`,
    `• Rate & Tenure: ${interestRate.toFixed(2)}% p.a. for ${tenureYears} yrs`,
    `• Estimated EMI: ${formatInr(emi)}/month`,
    `Please advise on bank sanction options.`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section
      id="emi-calculator"
      aria-labelledby="emi-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-verdigris">
            02 · Financial Modeling Workbench
          </span>
          <h2
            id="emi-heading"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {cfg.heading}
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted">{cfg.subheading}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Sliders Bento Cell */}
        <BentoTile className="p-6 sm:p-7 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-hairline">
            <div className="flex items-center gap-2">
              <Calculator className="h-4 w-4 text-copper" />
              <span className="font-mono text-xs uppercase tracking-wider text-ink">
                Loan Parameters (INR)
              </span>
            </div>

            {linkedProperty ? (
              <div className="flex items-center gap-2 rounded bg-elevated px-2.5 py-1 text-xs">
                <span className="font-mono text-copper">{linkedProperty.mandateCode}</span>
                <span className="text-muted truncate max-w-[180px]">
                  {linkedProperty.title}
                </span>
                <button
                  type="button"
                  onClick={onClearLinkedProperty}
                  className="font-mono text-[10px] text-muted hover:text-ink"
                >
                  ✕
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={resetDefaults}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-muted hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            )}
          </div>

          <div className="mt-6 space-y-6">
            {/* Property Value */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="emi-property-value"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Property Consideration
                </label>
                <span className="font-mono text-lg font-bold text-ink">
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
              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-muted">
                <span>{formatLakhs(cfg.minPropertyLakhs)}</span>
                <span>{formatLakhs(Math.round((cfg.minPropertyLakhs + cfg.maxPropertyLakhs) / 2))}</span>
                <span>{formatLakhs(cfg.maxPropertyLakhs)}</span>
              </div>
            </div>

            {/* Down Payment */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="emi-down-payment"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Down Payment ({downPaymentPct}% · LTV {100 - downPaymentPct}%)
                </label>
                <span className="font-mono text-base font-bold text-ink">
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
              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-muted">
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
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Home Loan Rate (p.a.)
                </label>
                <span className="font-mono text-base font-bold text-copper">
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
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cfg.bankPresets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setInterestRate(preset.rate)}
                    className={`rounded border px-2.5 py-1 font-mono text-[10px] transition-colors ${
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
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Loan Tenure
                </label>
                <span className="font-mono text-base font-bold text-ink">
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

        {/* Right Breakdown Output Bento Cell */}
        <BentoTile className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-5">
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                Estimated Monthly EMI
              </span>
              <p
                aria-live="polite"
                className="mt-2 font-mono text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                {formatInr(emi)}
                <span className="text-sm font-normal text-muted"> /mo</span>
              </p>

              {/* Stacked Ratio Bar */}
              <div className="mt-5">
                <div className="flex h-3 w-full overflow-hidden rounded-sm bg-elevated">
                  <div
                    style={{ width: `${principalPct}%` }}
                    className="bg-verdigris transition-all duration-300"
                    title={`Principal ${principalPct}%`}
                  />
                  <div
                    style={{ width: `${interestPct}%` }}
                    className="bg-copper transition-all duration-300"
                    title={`Interest ${interestPct}%`}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between font-mono text-[11px]">
                  <span className="flex items-center gap-1.5 text-ink">
                    <span className="h-2.5 w-2.5 rounded-xs bg-verdigris" />
                    Principal ({principalPct}%)
                  </span>
                  <span className="flex items-center gap-1.5 text-ink">
                    <span className="h-2.5 w-2.5 rounded-xs bg-copper" />
                    Interest ({interestPct}%)
                  </span>
                </div>
              </div>

              {/* Financial Ledger Rows */}
              <dl className="mt-6 space-y-2.5 border-t border-hairline pt-4 text-xs">
                <div className="flex justify-between">
                  <dt className="text-muted">Sanctioned Loan Principal</dt>
                  <dd className="font-mono font-semibold text-ink">
                    {formatLakhs(loanPrincipalInr / 100000)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Total Interest Over {tenureYears} Yrs</dt>
                  <dd className="font-mono font-semibold text-copper">
                    {formatLakhs(totalInterest / 100000)}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-hairline pb-2.5">
                  <dt className="text-muted">Total Loan Outflow</dt>
                  <dd className="font-mono font-semibold text-ink">
                    {formatLakhs(totalPayable / 100000)}
                  </dd>
                </div>

                {/* Maharashtra Stamp Duty Estimator */}
                <div className="pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-verdigris">
                      Maharashtra Stamp Duty &amp; Reg.
                    </span>
                    <button
                      type="button"
                      onClick={() => setWomenRebate((v) => !v)}
                      aria-pressed={womenRebate}
                      className={`rounded border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                        womenRebate
                          ? "border-verdigris bg-verdigris/15 text-verdigris"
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
                  <dd className="font-mono font-semibold text-ink">
                    {formatLakhs((stampDutyInr + cfg.registrationFeeInr) / 100000)}
                  </dd>
                </div>
                <div className="flex justify-between rounded-md bg-elevated px-3 py-2 font-semibold">
                  <dt className="text-ink">Total Upfront Equity Needed</dt>
                  <dd className="font-mono text-ink">
                    {formatLakhs(totalUpfrontInr / 100000)}
                  </dd>
                </div>
              </dl>
            </div>

            <a
              href={buildWhatsAppUrl(whatsappEmiMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-copper px-4 py-3 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send EMI Brief to Bank Desk on WhatsApp</span>
            </a>
          </div>
        </BentoTile>
      </div>
    </section>
  );
}
