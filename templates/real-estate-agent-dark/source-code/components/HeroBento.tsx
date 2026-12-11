"use client";

import React, { useState } from "react";
import { ArrowUpRight, Calculator, Compass, MessageCircle } from "lucide-react";
import { PropertyListing, siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatLakhs } from "@/lib/format";
import { BentoTile } from "./BentoTile";

interface HeroBentoProps {
  onSelectMandate: (property: PropertyListing) => void;
  onPrefillEmi: (property: PropertyListing) => void;
}

export function HeroBento({ onSelectMandate, onPrefillEmi }: HeroBentoProps) {
  const [activeMarketIdx, setActiveMarketIdx] = useState(0);
  const featuredMandate =
    siteConfig.properties.find((p) => p.id === siteConfig.hero.featuredMandateId) ??
    siteConfig.properties[0];

  const activeMarket = siteConfig.microMarkets[activeMarketIdx];

  return (
    <section
      aria-label="Featured Real Estate Overview"
      className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pt-8"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Primary Architectural Hero Bento Cell */}
        <BentoTile className="lg:col-span-7 min-h-[430px] sm:min-h-[500px] lg:min-h-[560px]">
          <div className="relative flex h-full flex-col justify-end overflow-hidden">
            <img
              src={siteConfig.hero.heroImage}
              alt={siteConfig.hero.heroImageAlt}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0D12] via-[#0A0D12]/65 to-[#0A0D12]/15"
            />
            <div className="relative z-10 p-6 sm:p-8 lg:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E07A48]">
                {siteConfig.hero.coordinateLine}
              </p>
              <h1 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#EDF2F7] sm:text-4xl lg:text-5xl">
                {siteConfig.hero.headline}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {siteConfig.hero.subheadline}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#mandates"
                  className="inline-flex items-center gap-2 rounded-md bg-copper px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  <span>{siteConfig.hero.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#emi-calculator"
                  className="inline-flex items-center gap-2 rounded-md border border-[#334155] bg-[#11161F]/85 px-5 py-3 text-sm font-semibold text-[#EDF2F7] backdrop-blur-sm transition-colors hover:border-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  <Calculator className="h-4 w-4 text-verdigris" />
                  <span>{siteConfig.hero.secondaryCta}</span>
                </a>
              </div>
            </div>
          </div>
        </BentoTile>

        {/* Right Asymmetric Bento Column */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* Featured Mandate Tile */}
          <BentoTile className="flex-1 p-5 sm:p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-copper">
                    {featuredMandate.badge ?? "Featured Mandate"} · {featuredMandate.mandateCode}
                  </span>
                  <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink">
                    {featuredMandate.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">
                    {featuredMandate.locality} · {featuredMandate.floorLabel}
                  </p>
                </div>
                <span className="shrink-0 rounded border border-hairline bg-elevated px-2.5 py-1 font-mono text-xs font-bold text-ink">
                  {formatLakhs(featuredMandate.priceLakhs)}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-5 sm:items-center">
                <div className="overflow-hidden rounded-lg border border-hairline sm:col-span-2">
                  <img
                    src={featuredMandate.image}
                    alt={featuredMandate.imageAlt}
                    className="h-32 w-full object-cover sm:h-28"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 sm:col-span-3">
                  <div className="rounded-md border border-hairline bg-elevated/70 p-2.5">
                    <span className="block font-mono text-[10px] uppercase text-muted">
                      RERA Carpet
                    </span>
                    <span className="mt-0.5 block font-mono text-sm font-semibold text-ink">
                      {featuredMandate.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft
                    </span>
                  </div>
                  <div className="rounded-md border border-hairline bg-elevated/70 p-2.5">
                    <span className="block font-mono text-[10px] uppercase text-muted">
                      Possession
                    </span>
                    <span className="mt-0.5 block font-mono text-xs font-semibold text-verdigris">
                      {featuredMandate.possession}
                    </span>
                  </div>
                  <div className="col-span-2 flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectMandate(featuredMandate)}
                      className="text-xs font-semibold text-copper underline-offset-4 hover:underline"
                    >
                      View Dossier →
                    </button>
                    <button
                      type="button"
                      onClick={() => onPrefillEmi(featuredMandate)}
                      className="font-mono text-[11px] text-muted transition-colors hover:text-ink"
                    >
                      Model EMI
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </BentoTile>

          {/* Bottom 2-Tile Sub-Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Micro-Market Pulse Switcher */}
            <BentoTile className="p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  Carpet Index
                </span>
                <Compass className="h-4 w-4 text-verdigris" />
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {siteConfig.microMarkets.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMarketIdx(idx)}
                    className={`rounded px-2 py-1 font-mono text-[10px] transition-colors ${
                      idx === activeMarketIdx
                        ? "bg-copper text-white"
                        : "bg-elevated text-muted hover:text-ink"
                    }`}
                  >
                    {m.name.split(",")[0].split("–")[0].trim()}
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <p className="font-mono text-2xl font-bold text-ink">
                  ₹{activeMarket.avgRatePerSqFt.toLocaleString("en-IN")}
                  <span className="text-xs font-normal text-muted"> /sq.ft</span>
                </p>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className="font-mono text-verdigris">{activeMarket.yoyGrowth}</span>
                  <span className="text-muted">{activeMarket.rentalYield}</span>
                </div>
              </div>
            </BentoTile>

            {/* Principal Broker Desk */}
            <BentoTile className="p-5">
              <div className="flex h-full flex-col justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-copper">
                    {siteConfig.hero.deskLabel}
                  </span>
                  <p className="mt-1.5 font-display text-base font-bold text-ink">
                    {siteConfig.brand.principalName}
                  </p>
                  <p className="text-xs text-muted">{siteConfig.brand.principalTitle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {siteConfig.hero.deskNote}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello ${siteConfig.brand.principalName}, I would like to book a private mandate viewing.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-md border border-hairline bg-elevated px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-copper"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="h-3.5 w-3.5 text-copper" />
                    Direct WhatsApp
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
              </div>
            </BentoTile>
          </div>
        </div>
      </div>
    </section>
  );
}
