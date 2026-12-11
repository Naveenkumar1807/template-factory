"use client";

import React, { useState } from "react";
import { CarFront, ArrowUpRight } from "lucide-react";
import { siteConfig, type VehicleCategoryId } from "@/site.config";

interface PriceListSectionProps {
  onBookWithVehicle: (vehicleId: VehicleCategoryId) => void;
}

export function PriceListSection({ onBookWithVehicle }: PriceListSectionProps) {
  const { priceList, brand } = siteConfig;
  const [selectedVehicle, setSelectedVehicle] =
    useState<VehicleCategoryId>("hatchback");

  const activeCategory =
    priceList.categories.find((c) => c.id === selectedVehicle) ??
    priceList.categories[0];

  return (
    <section
      id="price-list"
      className="border-b border-line bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-coral">
              {priceList.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {priceList.heading}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted sm:text-base lg:col-span-5">
            {priceList.subheading}
          </p>
        </div>

        {/* Interactive Vehicle Segment Selector */}
        <div
          role="tablist"
          aria-label="Vehicle body type price filter"
          className="mt-8 grid grid-cols-2 gap-2.5 rounded-2xl border border-line bg-card p-2 sm:grid-cols-3 lg:grid-cols-5"
        >
          {priceList.categories.map((cat) => {
            const active = cat.id === selectedVehicle;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedVehicle(cat.id)}
                className={`rounded-xl px-3.5 py-3 text-left transition-all ${
                  active
                    ? "bg-cobalt text-white shadow-md shadow-cobalt/20"
                    : "text-ink hover:bg-surface"
                }`}
              >
                <span className="flex items-center gap-1.5 font-display text-sm font-semibold">
                  <CarFront className="h-4 w-4 shrink-0" />
                  {cat.label}
                </span>
                <span
                  className={`mt-1 block text-[11px] ${
                    active ? "text-white/80" : "text-muted"
                  }`}
                >
                  {cat.examples}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean Rate Card Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-card shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface/80 px-6 py-3.5">
            <span className="text-xs font-semibold text-ink sm:text-sm">
              Rates for{" "}
              <span className="text-cobalt">{activeCategory.label}</span>{" "}
              <span className="font-normal text-muted">
                ({activeCategory.examples})
              </span>
            </span>
            <span className="text-xs text-muted">{brand.gstNote}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line text-xs font-semibold text-muted">
                  <th className="px-6 py-3.5">Category</th>
                  <th className="px-6 py-3.5">Service &amp; Scope</th>
                  <th className="px-6 py-3.5">Duration</th>
                  <th className="px-6 py-3.5 text-right">Rate (INR)</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {priceList.rows.map((row) => {
                  const price = row.pricesInr[selectedVehicle];
                  const pillClass =
                    row.category === "Wash & Coat"
                      ? "bg-coral/15 text-coral"
                      : row.category === "Detailing"
                      ? "bg-aqua/15 text-aqua"
                      : "bg-amber/15 text-amber";

                  return (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-surface/50"
                    >
                      <td className="px-6 py-4 align-top">
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ${pillClass}`}
                        >
                          {row.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 align-top">
                        <p className="font-display text-base font-semibold text-ink">
                          {row.service}
                        </p>
                        <p className="mt-0.5 text-xs text-muted">{row.notes}</p>
                      </td>
                      <td className="px-6 py-4 align-top font-mono text-xs font-medium text-muted">
                        {row.duration}
                      </td>
                      <td className="px-6 py-4 text-right align-top font-mono text-base font-semibold text-ink">
                        ₹{price.toLocaleString("en-IN")}
                      </td>
                      <td className="px-6 py-4 text-right align-top">
                        <a
                          href="#booking"
                          onClick={() => onBookWithVehicle(selectedVehicle)}
                          className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-coral hover:bg-coral hover:text-white"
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
      </div>
    </section>
  );
}
