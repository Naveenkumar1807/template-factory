"use client";

import React, { useMemo, useState } from "react";
import { Activity, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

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

    const gaugePercent = Math.max(
      2,
      Math.min(98, ((bmiValue - 14) / (38 - 14)) * 100)
    );

    return {
      cm: Math.round(cm),
      kg: Math.round(kg),
      bmiValue,
      healthyMinKg,
      healthyMaxKg,
      rec,
      gaugePercent,
    };
  }, [
    unit,
    heightCm,
    weightKg,
    heightFt,
    heightIn,
    weightLbs,
    bmiConfig.recommendations,
  ]);

  const whatsappBmiUrl = buildWhatsAppUrl(
    `Hi PaceLab Athletic! My BMI check readout is ${metrics.bmiValue} (${metrics.rec.category}, ${metrics.cm}cm / ${metrics.kg}kg). I'd like to book an InBody + movement check-in for "${metrics.rec.targetSplit}".`
  );

  return (
    <section
      id="bmi"
      className="border-b border-border bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                {bmiConfig.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {bmiConfig.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5">
              {bmiConfig.subheading}
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-12">
            {/* Left 5 Columns: Controls */}
            <div className="border-b border-border p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
                <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Activity className="h-4 w-4 text-accent" />
                  Enter Metrics
                </span>

                <div
                  role="group"
                  aria-label="Measurement units"
                  className="inline-flex rounded-lg border border-border bg-surface p-1"
                >
                  <button
                    type="button"
                    aria-pressed={unit === "metric"}
                    onClick={() => setUnit("metric")}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      unit === "metric"
                        ? "bg-ink text-canvas"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    cm / kg
                  </button>
                  <button
                    type="button"
                    aria-pressed={unit === "imperial"}
                    onClick={() => setUnit("imperial")}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      unit === "imperial"
                        ? "bg-ink text-canvas"
                        : "text-muted hover:text-ink"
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
                      <label
                        htmlFor="height-cm"
                        className="text-sm font-semibold text-ink"
                      >
                        Height (cm)
                      </label>
                      <span className="font-display text-lg font-bold text-accent tabular-nums">
                        {heightCm} cm
                      </span>
                    </div>
                    <input
                      id="height-cm"
                      type="range"
                      min={135}
                      max={210}
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      className="mt-3 h-2 w-full cursor-pointer accent-accent"
                    />
                    <div className="mt-2.5 flex items-center justify-between text-xs text-muted tabular-nums">
                      <span>135 cm</span>
                      <input
                        type="number"
                        aria-label="Exact height in centimetres"
                        min={120}
                        max={230}
                        value={heightCm}
                        onChange={(e) => setHeightCm(Number(e.target.value))}
                        className="w-20 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-center text-sm font-semibold text-ink focus:border-accent focus:outline-none"
                      />
                      <span>210 cm</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="weight-kg"
                        className="text-sm font-semibold text-ink"
                      >
                        Weight (kg)
                      </label>
                      <span className="font-display text-lg font-bold text-ink tabular-nums">
                        {weightKg} kg
                      </span>
                    </div>
                    <input
                      id="weight-kg"
                      type="range"
                      min={40}
                      max={150}
                      value={weightKg}
                      onChange={(e) => setWeightKg(Number(e.target.value))}
                      className="mt-3 h-2 w-full cursor-pointer accent-accent"
                    />
                    <div className="mt-2.5 flex items-center justify-between text-xs text-muted tabular-nums">
                      <span>40 kg</span>
                      <input
                        type="number"
                        aria-label="Exact weight in kilograms"
                        min={35}
                        max={200}
                        value={weightKg}
                        onChange={(e) => setWeightKg(Number(e.target.value))}
                        className="w-20 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-center text-sm font-semibold text-ink focus:border-accent focus:outline-none"
                      />
                      <span>150 kg</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="height-ft"
                        className="block text-sm font-semibold text-ink"
                      >
                        Feet
                      </label>
                      <input
                        id="height-ft"
                        type="number"
                        min={4}
                        max={7}
                        value={heightFt}
                        onChange={(e) => setHeightFt(Number(e.target.value))}
                        className="mt-2 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-base font-semibold text-ink tabular-nums focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="height-in"
                        className="block text-sm font-semibold text-ink"
                      >
                        Inches
                      </label>
                      <input
                        id="height-in"
                        type="number"
                        min={0}
                        max={11}
                        value={heightIn}
                        onChange={(e) => setHeightIn(Number(e.target.value))}
                        className="mt-2 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-base font-semibold text-ink tabular-nums focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="weight-lbs"
                      className="block text-sm font-semibold text-ink"
                    >
                      Weight (lbs)
                    </label>
                    <input
                      id="weight-lbs"
                      type="number"
                      min={80}
                      max={400}
                      value={weightLbs}
                      onChange={(e) => setWeightLbs(Number(e.target.value))}
                      className="mt-2 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-base font-semibold text-ink tabular-nums focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <p className="mt-8 border-t border-border pt-4 text-sm leading-relaxed text-muted">
                {bmiConfig.disclaimer}
              </p>
            </div>

            {/* Right 7 Columns: Live Readout + Tonal Gauge + Training Split */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="text-sm font-medium text-muted">
                      Calculated BMI Score
                    </span>
                    <div className="mt-1 flex flex-wrap items-baseline gap-3.5">
                      <span className="font-display text-5xl font-extrabold tracking-tight text-ink tabular-nums sm:text-6xl">
                        {metrics.bmiValue}
                      </span>
                      <span className="rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-accentInk">
                        {metrics.rec.category}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-surface px-4 py-3 text-left sm:text-right">
                    <span className="block text-xs font-medium text-muted">
                      Standard Reference Bracket
                    </span>
                    <span className="mt-0.5 block text-base font-bold text-ink tabular-nums">
                      {metrics.healthyMinKg} kg – {metrics.healthyMaxKg} kg
                    </span>
                  </div>
                </div>

                {/* Unified Vermilion + Neutral Segmented Gauge */}
                <div className="mt-8">
                  <div className="relative h-4 w-full overflow-hidden rounded-full bg-surface">
                    <div className="grid h-full w-full grid-cols-4 gap-0.5">
                      <div className="bg-ink/20" title="Underweight (<18.5)" />
                      <div className="bg-accent/90" title="Optimal (18.5–24.9)" />
                      <div className="bg-accent/55" title="Overweight (25–29.9)" />
                      <div className="bg-ink/45" title="High-Load (30+)" />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute top-0 h-full w-2 -translate-x-1/2 rounded-full bg-ink ring-2 ring-card transition-all duration-200"
                      style={{ left: `${metrics.gaugePercent}%` }}
                    />
                  </div>
                  <div className="mt-2.5 grid grid-cols-4 text-xs font-medium text-muted tabular-nums">
                    <span>&lt; 18.5</span>
                    <span className="text-center">18.5 – 24.9</span>
                    <span className="text-center">25 – 29.9</span>
                    <span className="text-right">30+</span>
                  </div>
                </div>

                {/* Personalized Training Split */}
                <div className="mt-8 rounded-2xl bg-surface p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-ink">
                      {metrics.rec.headline}
                    </h3>
                    <span className="rounded-lg border border-border bg-card px-3 py-1 text-xs font-semibold text-ink">
                      {metrics.rec.targetSplit}
                    </span>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {metrics.rec.advice}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {metrics.rec.recommendedDisciplines.map((d) => (
                      <span
                        key={d}
                        className="rounded-lg bg-ink px-3 py-1 text-xs font-semibold text-canvas"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
                <span className="text-sm text-muted">
                  Pair with our complimentary day-1 InBody composition scan.
                </span>
                <a
                  href={whatsappBmiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accentInk transition-colors hover:bg-accentHover"
                >
                  <span>Send Split to Coach</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
