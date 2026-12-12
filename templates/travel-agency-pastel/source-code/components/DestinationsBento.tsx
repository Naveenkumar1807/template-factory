"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Compass, MapPin, Mountain, Sparkles } from "lucide-react";
import { siteConfig, type DestinationItem } from "@/site.config";
import { formatInr, getPastelToneClasses } from "@/lib/format";

interface DestinationsBentoProps {
  onExplorePackage: (packageId: string) => void;
  onEnquireDestination: (destinationName: string) => void;
}

export function DestinationsBento({
  onExplorePackage,
  onEnquireDestination,
}: DestinationsBentoProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [activeCard, setActiveCard] = useState<DestinationItem | null>(null);

  const filtered = useMemo(() => {
    if (selectedRegion === "All") return siteConfig.destinations;
    return siteConfig.destinations.filter((d) => d.region === selectedRegion);
  }, [selectedRegion]);

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      {/* Header + Region Filter */}
      <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {siteConfig.destinationsSection.kicker}
          </p>
          <h2
            id="destinations-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {siteConfig.destinationsSection.title}
          </h2>
          <p className="mt-2.5 text-base text-muted">
            {siteConfig.destinationsSection.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter destinations by region"
          className="flex flex-wrap gap-2"
        >
          {siteConfig.destinationsSection.regions.map((region) => {
            const active = selectedRegion === region;
            return (
              <button
                key={region}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedRegion(region)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-border bg-card text-ink hover:bg-surface"
                }`}
              >
                {region}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Bento Mosaic */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((dest, index) => {
          const isWide = dest.featured && selectedRegion === "All" && (index === 0 || index === 3);
          const toneClasses = getPastelToneClasses(dest.tone);

          return (
            <article
              key={dest.id}
              className={`bento-card flex flex-col justify-between overflow-hidden bg-card ${
                isWide ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              {/* Visual Postcard Strip */}
              <div className={`relative p-4 pb-0 ${toneClasses.surface}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono text-[11px] uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {dest.state}
                  </span>
                  <span>
                    {dest.bestSeason} · {dest.durationLabel}
                  </span>
                </div>

                <div
                  className={`overflow-hidden rounded-t-2xl border border-b-0 border-border/70 bg-card/70 ${
                    isWide ? "h-56 sm:h-64" : "h-48"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dest.image}
                    alt={dest.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Postcard Content */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {dest.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-accent">{dest.tagline}</p>
                    </div>
                    <span className="shrink-0 rounded-2xl border border-border bg-surface px-3 py-1.5 text-right">
                      <span className="block font-mono text-[10px] uppercase text-muted">
                        From
                      </span>
                      <span className="font-mono text-sm font-semibold text-ink">
                        {formatInr(dest.startingPriceInr)}
                      </span>
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted">{dest.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-bg px-3 py-1 font-mono text-[11px] text-muted">
                      <Mountain className="h-3 w-3 text-accent" aria-hidden="true" />
                      {dest.elevationOrClimate}
                    </span>
                    {dest.highlights.slice(0, isWide ? 3 : 2).map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-bg px-3 py-1 text-xs text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveCard(dest)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted underline-offset-4 hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Quick Postcard Notes</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href="#packages"
                      onClick={() => onExplorePackage(dest.linkedPackageId)}
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Itinerary</span>
                    </a>
                    <a
                      href="#enquire"
                      onClick={() => onEnquireDestination(dest.name)}
                      className="inline-flex items-center gap-1 rounded-full bg-accent px-3.5 py-2 text-xs font-medium text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Accessible Quick Postcard Modal */}
      {activeCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-dest-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
          onClick={() => setActiveCard(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  {activeCard.region} · {activeCard.state}
                </p>
                <h3
                  id="modal-dest-title"
                  className="mt-1 font-display text-2xl font-semibold text-ink"
                >
                  {activeCard.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCard(null)}
                className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Close
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">{activeCard.description}</p>

            <div className="mt-5 rounded-2xl border border-border bg-surface p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Handpicked Experiences
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-ink">
                {activeCard.highlights.map((hl) => (
                  <li key={hl} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="block font-mono text-[10px] uppercase text-muted">
                  Starting Fare ({activeCard.durationLabel})
                </span>
                <span className="font-mono text-lg font-semibold text-ink">
                  {formatInr(activeCard.startingPriceInr)}
                </span>
              </div>
              <div className="flex gap-2">
                <a
                  href="#packages"
                  onClick={() => {
                    onExplorePackage(activeCard.linkedPackageId);
                    setActiveCard(null);
                  }}
                  className="rounded-full border border-border bg-surface px-4 py-2.5 text-xs font-medium text-ink hover:bg-accent-soft"
                >
                  Open Full Itinerary
                </a>
                <a
                  href="#enquire"
                  onClick={() => {
                    onEnquireDestination(activeCard.name);
                    setActiveCard(null);
                  }}
                  className="rounded-full bg-accent px-4 py-2.5 text-xs font-medium text-accent-ink hover:opacity-90"
                >
                  Request Custom Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
