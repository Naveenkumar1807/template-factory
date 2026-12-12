"use client";

import React, { useState } from "react";
import { ArrowUpRight, CarFront } from "lucide-react";
import { siteConfig, type VehicleCategoryId } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface PriceListSectionProps {
  selectedVehicleId: VehicleCategoryId;
  onSelectVehicle: (vehicleId: VehicleCategoryId) => void;
  onBookWithVehicle: (vehicleId: VehicleCategoryId) => void;
}

export function PriceListSection({
  selectedVehicleId,
  onSelectVehicle,
  onBookWithVehicle,
}: PriceListSectionProps) {
  const { priceList, brand } = siteConfig;
  const [compareHatchSuv, setCompareHatchSuv] = useState<boolean>(false);

  const activeCategory =
    priceList.categories.find((c) => c.id === selectedVehicleId) ??
    priceList.categories[0];

  return (
    <section
      id="price-list"
      className="border-b border-line bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-coral">
                Transparent INR Rate Card
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]">
                {priceList.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted lg:col-span-5">
              {priceList.subheading}
            </p>
          </div>
        </Reveal>

        {/* Quick Hatchback vs SUV Toggle + Full Vehicle Segment Tabs */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Vehicle body type price filter"
            className="grid grid-cols-2 gap-2 rounded-2xl border border-line bg-surface p-2 sm:grid-cols-3 lg:flex lg:flex-wrap"
          >
            {priceList.categories.map((cat) => {
              const active = !compareHatchSuv && cat.id === selectedVehicleId;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setCompareHatchSuv(false);
                    onSelectVehicle(cat.id);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-left transition-all ${
                    active
                      ? "bg-coral text-white shadow-sm"
                      : "text-ink hover:bg-card"
                  }`}
                >
                  <span className="flex items-center gap-1.5 font-display text-sm font-semibold">
                    <CarFront className="h-4 w-4 shrink-0" />
                    {cat.shortLabel}
                  </span>
                  <span
                    className={`mt-0.5 block text-xs ${
                      active ? "text-white/85" : "text-muted"
                    }`}
                  >
                    {cat.examples}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => {
                setCompareHatchSuv(false);
                onSelectVehicle("hatchback");
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                !compareHatchSuv && selectedVehicleId === "hatchback"
                  ? "bg-card text-ink shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              Hatchback
            </button>
            <button
              type="button"
              onClick={() => {
                setCompareHatchSuv(false);
                onSelectVehicle("suv");
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                !compareHatchSuv && selectedVehicleId === "suv"
                  ? "bg-card text-ink shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              SUV / MPV
            </button>
            <button
              type="button"
              onClick={() => setCompareHatchSuv((v) => !v)}
              aria-pressed={compareHatchSuv}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                compareHatchSuv
                  ? "bg-coral text-white shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              Compare Side-by-Side
            </button>
          </div>
        </div>

        {/* Clean Rate Card Table */}
        <Reveal className="mt-7">
          <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface/80 px-6 py-4">
              <span className="text-sm font-semibold text-ink">
                {compareHatchSuv ? (
                  <>
                    Side-by-side comparison:{" "}
                    <span className="text-coral">Hatchback vs Compact SUV</span>
                  </>
                ) : (
                  <>
                    Rates for{" "}
                    <span className="text-coral">{activeCategory.label}</span>{" "}
                    <span className="font-normal text-muted">
                      ({activeCategory.examples})
                    </span>
                  </>
                )}
              </span>
              <span className="text-xs text-muted">{brand.gstNote}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-line text-xs font-semibold text-muted">
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Service &amp; Scope</th>
                    <th className="px-6 py-4">Duration</th>
                    {compareHatchSuv ? (
                      <>
                        <th className="px-6 py-4 text-right">Hatchback</th>
                        <th className="px-6 py-4 text-right">SUV / MPV</th>
                      </>
                    ) : (
                      <th className="px-6 py-4 text-right">Rate (INR)</th>
                    )}
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {priceList.rows.map((row) => {
                    const price = row.pricesInr[selectedVehicleId];
                    return (
                      <tr
                        key={row.id}
                        className="transition-colors hover:bg-surface/50"
                      >
                        <td className="px-6 py-5 align-top">
                          <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink/85">
                            {row.category}
                          </span>
                        </td>
                        <td className="px-6 py-5 align-top">
                          <p className="font-display text-base font-semibold text-ink">
                            {row.service}
                          </p>
                          <p className="mt-1 text-xs text-muted">{row.notes}</p>
                        </td>
                        <td className="px-6 py-5 align-top text-sm font-medium text-muted tabular-nums">
                          {row.duration}
                        </td>
                        {compareHatchSuv ? (
                          <>
                            <td className="px-6 py-5 text-right align-top font-display text-base font-bold text-ink tabular-nums">
                              ₹{row.pricesInr.hatchback.toLocaleString("en-IN")}
                            </td>
                            <td className="px-6 py-5 text-right align-top font-display text-base font-bold text-coral tabular-nums">
                              ₹{row.pricesInr.suv.toLocaleString("en-IN")}
                            </td>
                          </>
                        ) : (
                          <td className="px-6 py-5 text-right align-top font-display text-lg font-bold text-ink tabular-nums">
                            ₹{price.toLocaleString("en-IN")}
                          </td>
                        )}
                        <td className="px-6 py-5 text-right align-top">
                          <a
                            href="#booking"
                            onClick={() =>
                              onBookWithVehicle(
                                compareHatchSuv ? "suv" : selectedVehicleId
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-coral hover:bg-coral hover:text-white"
                          >
                            Book
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
