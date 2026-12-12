"use client";

import React, { useState } from "react";
import {
  BedDouble,
  Calendar,
  Check,
  ChevronDown,
  MessageCircle,
  Minus,
  Route,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatInr, getPastelToneClasses } from "@/lib/format";

interface PackagesItineraryProps {
  selectedPackageId: string;
  onSelectPackage: (packageId: string) => void;
  onEnquirePackage: (packageName: string) => void;
}

export function PackagesItinerary({
  selectedPackageId,
  onSelectPackage,
  onEnquirePackage,
}: PackagesItineraryProps) {
  const [detailTab, setDetailTab] = useState<"inclusions" | "exclusions" | "stays">("inclusions");
  const [expandedDay, setExpandedDay] = useState<number>(1);

  const activePkg =
    siteConfig.packages.find((p) => p.id === selectedPackageId) ?? siteConfig.packages[0];
  const toneCls = getPastelToneClasses(activePkg.tone);

  const handlePackageSwitch = (id: string) => {
    onSelectPackage(id);
    setExpandedDay(1);
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hi ${siteConfig.brand.name}! Could you share dates and availability for the "${activePkg.name}" (${activePkg.code}) package?`
  );

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      {/* Section Title */}
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {siteConfig.packagesSection.kicker}
        </p>
        <h2
          id="packages-heading"
          className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          {siteConfig.packagesSection.title}
        </h2>
        <p className="mt-2.5 text-base text-muted">{siteConfig.packagesSection.subtitle}</p>
      </div>

      {/* Package Selector Tabs */}
      <div
        role="tablist"
        aria-label="Choose tour package"
        className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {siteConfig.packages.map((pkg) => {
          const isSelected = pkg.id === activePkg.id;
          return (
            <button
              key={pkg.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handlePackageSwitch(pkg.id)}
              className={`rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isSelected
                  ? "border-accent bg-accent-soft shadow-sm"
                  : "border-border bg-card hover:bg-surface"
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                <span>{pkg.code}</span>
                <span>{pkg.duration}</span>
              </div>
              <p className="mt-1.5 font-display text-base font-semibold text-ink">{pkg.name}</p>
              <p className="mt-2 font-mono text-sm font-semibold text-accent">
                {formatInr(pkg.pricePerPersonInr)}{" "}
                <span className="text-[11px] font-normal text-muted">/ person</span>
              </p>
            </button>
          );
        })}
      </div>

      {/* Signature Sticky Storytelling Split */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Sticky Left Package Dossier (5 cols) */}
        <aside className="bento-card overflow-hidden bg-card lg:sticky lg:top-24 lg:col-span-5">
          <div className={`p-5 ${toneCls.surface}`}>
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
              <span>{activePkg.code}</span>
              <span>{activePkg.pace}</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold">{activePkg.name}</h3>
            <p className="mt-1 text-xs opacity-85">{activePkg.destination}</p>

            {/* Waypoint Route Ribbon */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-2xl bg-card/75 px-3 py-2.5 text-ink">
              <Route className="mr-1 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
              {activePkg.waypoints.map((wp, idx) => (
                <React.Fragment key={wp}>
                  <span className="font-mono text-[11px] font-medium">{wp}</span>
                  {idx < activePkg.waypoints.length - 1 && (
                    <span className="text-xs text-muted" aria-hidden="true">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-muted">{activePkg.summary}</p>

            {/* Key Specs */}
            <div className="mt-5 grid grid-cols-3 gap-2.5 rounded-2xl border border-border bg-bg p-3.5">
              <div>
                <span className="flex items-center gap-1 font-mono text-[10px] uppercase text-muted">
                  <Calendar className="h-3 w-3 text-accent" aria-hidden="true" />
                  Season
                </span>
                <span className="mt-1 block text-xs font-medium text-ink">
                  {activePkg.bestMonths}
                </span>
              </div>
              <div>
                <span className="flex items-center gap-1 font-mono text-[10px] uppercase text-muted">
                  <Users className="h-3 w-3 text-accent" aria-hidden="true" />
                  Batch
                </span>
                <span className="mt-1 block text-xs font-medium text-ink">
                  {activePkg.groupSize}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase text-muted">Fare</span>
                <span className="mt-1 block font-mono text-sm font-semibold text-accent">
                  {formatInr(activePkg.pricePerPersonInr)}
                </span>
              </div>
            </div>

            {/* Inclusions / Exclusions / Stay Tabs */}
            <div className="mt-5">
              <div className="flex gap-1.5 rounded-full border border-border bg-surface p-1">
                {(
                  [
                    { key: "inclusions", label: "Included" },
                    { key: "exclusions", label: "Excluded" },
                    { key: "stays", label: "Stay Style" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setDetailTab(tab.key)}
                    className={`flex-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      detailTab === tab.key
                        ? "bg-card text-ink shadow-sm"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-4 min-h-[130px] text-sm">
                {detailTab === "inclusions" && (
                  <ul className="space-y-2 text-ink">
                    {activePkg.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-pastel-mint-ink"
                          aria-hidden="true"
                        />
                        <span className="text-xs leading-relaxed text-muted">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {detailTab === "exclusions" && (
                  <ul className="space-y-2 text-ink">
                    {activePkg.exclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Minus
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span className="text-xs leading-relaxed text-muted">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {detailTab === "stays" && (
                  <div className="rounded-2xl border border-border bg-bg p-4">
                    <div className="flex items-center gap-2 font-medium text-ink">
                      <BedDouble className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span className="text-xs uppercase tracking-wider font-mono">
                        Handpicked Stays
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{activePkg.stayNote}</p>
                  </div>
                )}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-xs font-medium text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Itinerary Quote</span>
              </a>
              <a
                href="#enquire"
                onClick={() => onEnquirePackage(activePkg.name)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-4 py-3 text-xs font-medium text-ink transition-colors hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Customise Dates</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>

        {/* Right Scrollable Day-by-Day Storytelling Timeline (7 cols) */}
        <div className="space-y-3.5 lg:col-span-7">
          {activePkg.itinerary.map((dayItem) => {
            const isOpen = expandedDay === dayItem.day;
            return (
              <div
                key={dayItem.day}
                className={`bento-card overflow-hidden bg-card transition-colors ${
                  isOpen ? "border-accent/60" : ""
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedDay(isOpen ? 0 : dayItem.day)}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-2xl border border-border font-mono ${
                        isOpen ? "bg-accent text-accent-ink" : "bg-surface text-ink"
                      }`}
                    >
                      <span className="text-[9px] uppercase leading-none opacity-80">Day</span>
                      <span className="text-sm font-semibold leading-tight">
                        {String(dayItem.day).padStart(2, "0")}
                      </span>
                    </span>

                    <div>
                      <h4 className="font-display text-lg font-semibold text-ink sm:text-xl">
                        {dayItem.title}
                      </h4>
                      <p className="mt-1 font-mono text-xs text-muted">{dayItem.route}</p>
                    </div>
                  </div>

                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-muted transition-transform ${
                      isOpen ? "rotate-180 text-accent" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-border bg-bg/60 px-5 py-4 sm:pl-20">
                    <p className="text-sm leading-relaxed text-ink">{dayItem.summary}</p>

                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <div className="rounded-xl border border-border bg-card px-3.5 py-2.5">
                        <span className="block font-mono text-[10px] uppercase text-muted">
                          Stay
                        </span>
                        <span className="mt-0.5 block text-xs font-medium text-ink">
                          {dayItem.stay}
                        </span>
                      </div>
                      <div className="rounded-xl border border-border bg-card px-3.5 py-2.5">
                        <span className="block font-mono text-[10px] uppercase text-muted">
                          Table & Meals
                        </span>
                        <span className="mt-0.5 block text-xs font-medium text-ink">
                          {dayItem.meals}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {dayItem.highlights.map((hl) => (
                        <span
                          key={hl}
                          className={`rounded-full border px-3 py-1 text-xs font-medium ${toneCls.pill}`}
                        >
                          {hl}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
