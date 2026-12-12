"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig, type PackageMode } from "@/site.config";
import { Reveal } from "@/components/Reveal";
import { useToast } from "@/components/ToastProvider";

interface PackagesSectionProps {
  selectedPackageId: string;
  onSelectPackage: (packageId: string) => void;
}

export function PackagesSection({
  selectedPackageId,
  onSelectPackage,
}: PackagesSectionProps) {
  const { packagesSection } = siteConfig;
  const { showToast } = useToast();
  const [mode, setMode] = useState<PackageMode>("multiday");

  const visibleTiers = packagesSection.tiers.filter((t) => t.mode === mode);

  const handleChoose = (id: string, name: string, priceInr: string) => {
    onSelectPackage(id);
    showToast("Package selected", `${name} (${priceInr}) pre-filled below.`);
    const el = document.getElementById("booking");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="packages" className="py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 border-b border-gallery-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-bold tracking-tight text-gallery-text sm:text-5xl">
                {packagesSection.heading}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-gallery-muted sm:text-lg">
                {packagesSection.subheading}
              </p>
            </div>

            {/* Elopement / Multi-Day Toggle */}
            <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
              <div
                role="tablist"
                aria-label="Commission duration filter"
                className="inline-flex rounded-full border border-gallery-border bg-gallery-surface p-1.5"
              >
                {(["elopement", "multiday"] as PackageMode[]).map((key) => {
                  const isActive = mode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setMode(key)}
                      className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo ${
                        isActive
                          ? "indigo-btn shadow-md"
                          : "text-gallery-muted hover:text-gallery-text"
                      }`}
                    >
                      {packagesSection.modeLabels[key].label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-xs text-gallery-muted">
                {packagesSection.modeLabels[mode].subtitle}
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3-Column Tier Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {visibleTiers.map((tier, idx) => {
            const isSelected = selectedPackageId === tier.id;

            return (
              <Reveal key={tier.id} delayMs={idx * 70} className="flex">
                <div
                  className={`flex w-full flex-col justify-between rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
                    tier.featured
                      ? "indigo-ring-card bg-gallery-elevated shadow-2xl"
                      : "border border-gallery-border bg-gallery-surface/65"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gallery-indigo">
                        {tier.label}
                      </span>
                      {tier.featured && (
                        <span className="indigo-btn rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em]">
                          Recommended
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-gallery-text">
                      {tier.name}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-gallery-muted">
                      {tier.tagline}
                    </p>

                    <div className="mt-6 border-y border-gallery-border py-5">
                      <p className="font-display text-3xl font-extrabold tracking-tight text-gallery-text sm:text-4xl">
                        {tier.priceInr}
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-gallery-muted">
                        {tier.duration} · Delivery in {tier.turnaround}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {tier.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-gallery-text sm:text-base"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-gallery-indigo"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleChoose(tier.id, tier.name, tier.priceInr)
                    }
                    className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo ${
                      tier.featured || isSelected
                        ? "indigo-btn shadow-lg hover:opacity-95"
                        : "border border-gallery-border bg-gallery-elevated text-gallery-text hover:border-gallery-indigo"
                    }`}
                  >
                    <span>
                      {isSelected ? "Selected — Proceed Below" : "Select Package"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Add-ons Strip */}
        <Reveal delayMs={120}>
          <div className="mt-10 rounded-3xl border border-gallery-border bg-gallery-surface/60 p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gallery-border pb-4">
              <p className="font-display text-lg font-bold text-gallery-text">
                Optional Archival Add-Ons
              </p>
              <p className="text-sm text-gallery-muted">
                {packagesSection.currencyNote}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {packagesSection.addons.map((addon) => (
                <div
                  key={addon.name}
                  className="flex flex-col justify-between border-l-2 border-gallery-indigo pl-4"
                >
                  <p className="text-sm leading-snug text-gallery-text">
                    {addon.name}
                  </p>
                  <p className="mt-2 text-sm font-bold text-gallery-indigo">
                    {addon.priceInr}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
