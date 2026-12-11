"use client";

import React, { useMemo, useState } from "react";
import { Activity, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ACCENT_STYLES } from "@/lib/theme";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type UnitMode = "metric" | "imperial";

export function BmiCalculatorSection() {
  const { bmi: bmiConfig } = siteConfig;

  const [unit, setUnit] = useState<UnitMode>("metric");
  const [heightCm, setHeightCm] = useState<number>(173);
  const [weightKg, setWeightKg] = useState<number>(70);

  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(8);
  const [weightLbs, setWeightLbs] = useState<number>(154);

  const metrics = useMemo(() => {
    const cm =
      unit === "metric"
        ? Math.max(120, Math.min(230, heightCm || 170))
        : Math.max(120, Math.min(230, (heightFt * 12 + heightIn) * 2.54));

    const kg =
      unit === "metric"
        ? Math.max(35, Math.min(200, weightKg || 70))
        : Math.max(35, Math.min(200, (weightLbs || 154) * 0.453592));

    const m = cm / 100;
    const bmiValue = Number((kg / (m * m)).toFixed(1));
    const healthyMinKg = Math.round(18.5 * m * m);
    const healthyMaxKg = Math.round(24.9 * m * m);

    const rec =
      bmiConfig.recommendations.find(
        (r) => bmiValue >= r.minBmi && bmiValue <= r.maxBmi
      ) ?? bmiConfig.recommendations[1];

    // Clamp marker position between 14 and 38 BMI on the visual scale
    const gaugePercent = Math.max(2, Math.min(98, ((bmiValue - 14) / (38 - 14)) * 100));

    return {
      cm: Math.round(cm),
      kg: Math.round(kg),
      bmiValue,
      healthyMinKg,
      healthyMaxKg,
      rec,
      gaugePercent,
    };
  }, [unit, heightCm, weightKg, heightFt, heightIn, weightLbs, bmiConfig.recommendations]);

  const accent = ACCENT_STYLES[metrics.rec.accent];

  const whatsappBmiUrl = buildWhatsAppUrl(
    `Hi PaceLab Athletic! My BMI check readout is ${metrics.bmiValue} (${metrics.rec.category}, ${metrics.cm}cm / ${metrics.kg}kg). I'd like to book an InBody + movement check-in for "${metrics.rec.targetSplit}".`
  );

  return (
    <section id="bmi" className="border-b border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
              {bmiConfig.sectionIndex} / DIAGNOSTIC TOOL
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl">
              {bmiConfig.heading}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted lg:col-span-5">
            {bmiConfig.subheading}
          </p>
        </div>

        {/* Asymmetric 5/7 Calculator Console */}
        <div className="mt-12 grid grid-cols-1 border border-ink bg-card lg:grid-cols-12">
          {/* Left 5 Columns: Controls */}
          <div className="border-b border-ink p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
              <span className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                <Activity className="h-4 w-4 text-vermilion" />
                Enter Metrics
              </span>

              <div role="group" aria-label="Measurement units" className="inline-flex border border-border bg-surface p-0.5">
                <button
                  type="button"
                  aria-pressed={unit === "metric"}
                  onClick={() => setUnit("metric")}
                  className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                    unit === "metric" ? "bg-ink text-canvas" : "text-muted hover:text-ink"
                  }`}
                >
                  cm / kg
                </button>
                <button
                  type="button"
                  aria-pressed={unit === "imperial"}
                  onClick={() => setUnit("imperial")}
                  className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                    unit === "imperial" ? "bg-ink text-canvas" : "text-muted hover:text-ink"
                  }`}
                >
                  ft / lbs
                </button>
              </div>
            </div>

            {unit === "metric" ? (
              <div className="mt-6 space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="height-cm" className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                      Height (cm)
                    </label>
                    <span className="font-mono text-lg font-bold text-vermilion">{heightCm} cm</span>
                  </div>
                  <input
                    id="height-cm"
                    type="range"
                    min={135}
                    max={210}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer accent-vermilion"
                  />
                  <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-muted">
                    <span>135 cm</span>
                    <input
                      type="number"
                      aria-label="Exact height in centimetres"
                      min={120}
                      max={230}
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      className="w-20 border border-border bg-surface px-2 py-1 text-center font-mono text-xs font-bold text-ink"
                    />
                    <span>210 cm</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="weight-kg" className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                      Weight (kg)
                    </label>
                    <span className="font-mono text-lg font-bold text-cobalt">{weightKg} kg</span>
                  </div>
                  <input
                    id="weight-kg"
                    type="range"
                    min={40}
                    max={150}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer accent-cobalt"
                  />
                  <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-muted">
                    <span>40 kg</span>
                    <input
                      type="number"
                      aria-label="Exact weight in kilograms"
                      min={35}
                      max={200}
                      value={weightKg}
                      onChange={(e) => setWeightKg(Number(e.target.value))}
                      className="w-20 border border-border bg-surface px-2 py-1 text-center font-mono text-xs font-bold text-ink"
                    />
                    <span>150 kg</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="height-ft" className="block font-mono text-xs font-bold uppercase tracking-wider text-ink">
                      Feet
                    </label>
                    <input
                      id="height-ft"
                      type="number"
                      min={4}
                      max={7}
                      value={heightFt}
                      onChange={(e) => setHeightFt(Number(e.target.value))}
                      className="mt-2 w-full border border-border bg-surface px-3 py-2.5 font-mono text-sm font-bold text-ink"
                    />
                  </div>
                  <div>
                    <label htmlFor="height-in" className="block font-mono text-xs font-bold uppercase tracking-wider text-ink">
                      Inches
                    </label>
                    <input
                      id="height-in"
                      type="number"
                      min={0}
                      max={11}
                      value={heightIn}
                      onChange={(e) => setHeightIn(Number(e.target.value))}
                      className="mt-2 w-full border border-border bg-surface px-3 py-2.5 font-mono text-sm font-bold text-ink"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="weight-lbs" className="block font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    Weight (lbs)
                  </label>
                  <input
                    id="weight-lbs"
                    type="number"
                    min={80}
                    max={400}
                    value={weightLbs}
                    onChange={(e) => setWeightLbs(Number(e.target.value))}
                    className="mt-2 w-full border border-border bg-surface px-3 py-2.5 font-mono text-sm font-bold text-ink"
                  />
                </div>
              </div>
            )}

            <p className="mt-8 border-t border-border pt-4 text-xs leading-relaxed text-muted">
              {bmiConfig.disclaimer}
            </p>
          </div>

          {/* Right 7 Columns: Live Readout + Colour Segmented Gauge + Split Recommendation */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted">
                    Calculated BMI Score
                  </span>
                  <div className="mt-1 flex items-baseline gap-4">
                    <span className="font-mono text-5xl font-bold tracking-tight text-ink sm:text-6xl">
                      {metrics.bmiValue}
                    </span>
                    <span className={`px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider ${accent.bg} ${accent.textOnBg}`}>
                      {metrics.rec.category}
                    </span>
                  </div>
                </div>

                <div className="border border-border bg-surface px-4 py-3 text-left sm:text-right">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                    Standard Reference Bracket
                  </span>
                  <span className="font-mono text-sm font-bold text-ink">
                    {metrics.healthyMinKg} kg – {metrics.healthyMaxKg} kg
                  </span>
                </div>
              </div>

              {/* Segmented Multi-Colour Gauge */}
              <div className="mt-8">
                <div className="relative h-5 w-full overflow-hidden border border-ink">
                  <div className="grid h-full w-full grid-cols-4">
                    <div className="bg-cobalt" title="Underweight (<18.5)" />
                    <div className="bg-volt" title="Optimal (18.5–24.9)" />
                    <div className="bg-amber" title="Overweight (25–29.9)" />
                    <div className="bg-vermilion" title="High-Load (30+)" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute top-0 h-full w-1.5 -translate-x-1/2 bg-ink ring-2 ring-white"
                    style={{ left: `${metrics.gaugePercent}%` }}
                  />
                </div>
                <div className="mt-2 grid grid-cols-4 font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                  <span>&lt;18.5</span>
                  <span className="text-center">18.5–24.9</span>
                  <span className="text-center">25–29.9</span>
                  <span className="text-right">30+</span>
                </div>
              </div>

              {/* Personalized Training Split */}
              <div className="mt-8 border border-border bg-surface p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-ink">
                    {metrics.rec.headline}
                  </h3>
                  <span className="border border-ink bg-card px-2.5 py-1 font-mono text-xs font-bold text-ink">
                    {metrics.rec.targetSplit}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {metrics.rec.advice}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {metrics.rec.recommendedDisciplines.map((d) => (
                    <span
                      key={d}
                      className="bg-ink px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-canvas"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
              <span className="font-mono text-xs text-muted">
                Pair with our complimentary day-1 InBody composition scan.
              </span>
              <a
                href={whatsappBmiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-vermilion px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-ink hover:text-canvas"
              >
                <span>Send Split to Coach</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
