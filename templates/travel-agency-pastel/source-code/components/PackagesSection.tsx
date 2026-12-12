"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Users,
  X,
} from "lucide-react";
import { RegionKey, TravelCircuit, siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatInr } from "@/lib/format";
import { Reveal } from "./Reveal";

interface PackagesSectionProps {
  onSelectCircuitForEnquiry: (circuitTitle: string) => void;
}

export function PackagesSection({
  onSelectCircuitForEnquiry,
}: PackagesSectionProps) {
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>("All");
  const [activeCircuit, setActiveCircuit] = useState<TravelCircuit | null>(
    null,
  );
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const circuits =
    selectedRegion === "All"
      ? siteConfig.circuitsSection.items
      : siteConfig.circuitsSection.items.filter(
          (item) => item.region === selectedRegion,
        );

  useEffect(() => {
    if (!activeCircuit) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveCircuit(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCircuit]);

  const scrollSlider = (direction: "prev" | "next") => {
    const el = sliderRef.current;
    if (!el) return;
    const offset = direction === "next" ? 320 : -320;
    el.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section
      id="circuits"
      className="py-24 lg:py-32"
      aria-labelledby="circuits-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="circuits-heading"
                className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
              >
                {siteConfig.circuitsSection.heading}
              </h2>
              <p className="mt-4 text-base text-muted sm:text-lg">
                {siteConfig.circuitsSection.subline}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter circuits by region"
              className="flex flex-wrap gap-2"
            >
              {siteConfig.circuitsSection.regions.map((region) => {
                const isActive = region === selectedRegion;
                return (
                  <button
                    key={region}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedRegion(region)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? "bg-accent text-accent-ink"
                        : "bg-surface text-muted hover:bg-accent-soft hover:text-ink"
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-6 flex items-center justify-end gap-2 md:hidden">
          <button
            type="button"
            onClick={() => scrollSlider("prev")}
            aria-label="Previous circuit"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-ink"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollSlider("next")}
            aria-label="Next circuit"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-ink"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={sliderRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:mt-14 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3"
        >
          {circuits.map((circuit, idx) => (
            <Reveal
              key={circuit.id}
              delayMs={idx * 60}
              className="w-[86%] shrink-0 snap-start sm:w-[70%] md:w-auto"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-3xl bg-surface">
                  <Image
                    src={circuit.image}
                    alt={circuit.imageAlt}
                    fill
                    sizes="(max-width: 768px) 86vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2 text-sm text-muted">
                    <span>{circuit.region}</span>
                    <span className="tabular-nums">{circuit.duration}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
                    {circuit.title}
                  </h3>

                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                    <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{circuit.location}</span>
                  </p>

                  <p className="mt-4 flex-1 text-base leading-relaxed text-muted">
                    {circuit.shortDescription}
                  </p>

                  <div className="mt-6 flex items-end justify-between border-t border-border pt-5">
                    <div>
                      <p className="text-sm text-muted">From</p>
                      <p className="font-display text-xl font-semibold tabular-nums text-ink">
                        {formatInr(circuit.pricePerPersonInr)}
                        <span className="text-sm font-normal text-muted">
                          {" "}
                          / guest
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveCircuit(circuit)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>View Itinerary</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {activeCircuit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="itinerary-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setActiveCircuit(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-card p-6 text-ink shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-accent">
                  {activeCircuit.region} · {activeCircuit.season}
                </p>
                <h3
                  id="itinerary-modal-title"
                  className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  {activeCircuit.title}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {activeCircuit.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCircuit(null)}
                aria-label="Close itinerary modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-accent-soft"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl bg-surface p-4 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-sm">
                <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{activeCircuit.duration}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Users className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{activeCircuit.groupSize}</span>
              </div>
              <div className="font-display text-base font-semibold tabular-nums text-ink sm:text-right">
                {formatInr(activeCircuit.pricePerPersonInr)} / guest
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-base font-semibold">
                  Route Highlights
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {activeCircuit.highlights.map((highlight) => (
                    <li key={highlight} className="leading-relaxed">
                      • {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-display text-base font-semibold">
                  Included in Tariff
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {activeCircuit.inclusions.map((inc) => (
                    <li key={inc} className="leading-relaxed">
                      • {inc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-display text-lg font-semibold">
                Day-by-Day Itinerary
              </h4>
              <ol className="mt-4 space-y-4">
                {activeCircuit.itinerary.map((stop) => (
                  <li
                    key={stop.day}
                    className="rounded-2xl border border-border bg-bg p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-accent">
                        {stop.day} — {stop.title}
                      </span>
                      <span className="text-sm text-muted">
                        {stop.stay} · {stop.meals}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {stop.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-border pt-6">
              <a
                href={buildWhatsAppUrl(
                  `Namaste Vihaan Voyages, I would like the full dossier for ${activeCircuit.title} (${activeCircuit.duration}).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
              >
                <MessageCircle className="h-4 w-4 text-accent" />
                <span>Ask on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  const chosen = activeCircuit.title;
                  setActiveCircuit(null);
                  onSelectCircuitForEnquiry(chosen);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
              >
                <span>Enquire for This Route</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
