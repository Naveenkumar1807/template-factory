"use client";

import React from "react";
import { ArrowUpRight, TrainFront } from "lucide-react";
import { PropertyCategory, siteConfig } from "@/site.config";
import { BentoTile } from "./BentoTile";

interface NeighbourhoodBentoProps {
  onFilterByMarket: (category: PropertyCategory) => void;
}

export function NeighbourhoodBento({ onFilterByMarket }: NeighbourhoodBentoProps) {
  return (
    <section
      id="micro-markets"
      aria-labelledby="markets-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
            03 · Coastal &amp; Financial Corridors
          </span>
          <h2
            id="markets-heading"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Mumbai &amp; Alibaug Micro-Markets
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted">
          Benchmark carpet rates, gross rental yields, and new Coastal Road, Metro Line 3,
          and Atal Setu infrastructure drivers.
        </p>
      </div>

      {/* Asymmetric 12-Col Bento Grid (7+5, 5+7) */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {siteConfig.microMarkets.map((market, index) => {
          const spanClass =
            index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5";

          return (
            <BentoTile key={market.id} className={`${spanClass} p-6`}>
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-copper">
                      {market.corridor}
                    </span>
                    <span className="rounded border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[11px] text-verdigris">
                      {market.yoyGrowth}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                    {market.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {market.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-2 rounded-md border border-hairline bg-elevated/60 p-3 text-xs text-muted">
                    <TrainFront className="mt-0.5 h-4 w-4 shrink-0 text-verdigris" />
                    <span>{market.connectivity}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                    <div className="flex items-center gap-5">
                      <div>
                        <span className="block font-mono text-[10px] uppercase text-muted">
                          Avg Carpet Rate
                        </span>
                        <span className="font-mono text-base font-bold text-ink">
                          ₹{market.avgRatePerSqFt.toLocaleString("en-IN")}/sq.ft
                        </span>
                      </div>
                      <div>
                        <span className="block font-mono text-[10px] uppercase text-muted">
                          Indicative Yield
                        </span>
                        <span className="font-mono text-sm font-semibold text-ink">
                          {market.rentalYield}
                        </span>
                      </div>
                    </div>

                    <a
                      href="#mandates"
                      onClick={() => onFilterByMarket(market.filterCategory)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-elevated px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-copper"
                    >
                      <span>View {market.filterCategory}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-copper" />
                    </a>
                  </div>
                </div>
              </div>
            </BentoTile>
          );
        })}
      </div>
    </section>
  );
}
