"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CalendarDays, Check, Compass, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { accentStyles, buildWhatsAppUrl, formatInr } from "@/lib/theme";

interface RetreatPackagesProps {
  onSelectRetreat: (label: string) => void;
}

export function RetreatPackages({ onSelectRetreat }: RetreatPackagesProps) {
  const retreats = siteConfig.retreatsSection.retreats;
  const [selectedId, setSelectedId] = useState(retreats[0].id);
  const [roomType, setRoomType] = useState<"twin" | "single">("twin");
  const [activeTab, setActiveTab] = useState<"flow" | "inclusions">("flow");

  const active = retreats.find((r) => r.id === selectedId) ?? retreats[0];
  const styles = accentStyles(active.accent);
  const displayPrice = roomType === "twin" ? active.priceTwinInr : active.priceSingleInr;
  const waMsg = `Namaste Prana Vihara! I would like to enquire about the ${active.title} (${active.dates}, ${
    roomType === "twin" ? "Twin-Share" : "Private Single"
  } — ${formatInr(displayPrice)}).`;

  return (
    <section id="retreats" className="border-b border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-saffron">
              {siteConfig.retreatsSection.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              {siteConfig.retreatsSection.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {siteConfig.retreatsSection.intro}
            </p>
          </div>

          {/* Retreat Selector Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Retreat destinations">
            {retreats.map((retreat) => {
              const rStyle = accentStyles(retreat.accent);
              const isSelected = retreat.id === active.id;
              return (
                <button
                  key={retreat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(retreat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                    isSelected
                      ? `${rStyle.bg} text-white shadow-sm`
                      : "border border-border bg-card text-muted hover:text-ink"
                  }`}
                >
                  {retreat.title.split(" ")[0]} · {retreat.duration.split("·")[0].trim()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Retreat Split Spread */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className={`h-2 w-full ${styles.bg}`} aria-hidden="true" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Artwork + Location Meta */}
            <div className="lg:col-span-6 relative bg-surface flex flex-col justify-between">
              <div className="relative h-72 w-full sm:h-96 lg:h-full lg:min-h-[420px]">
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="border-t border-border bg-card/95 p-5 backdrop-blur-sm lg:absolute lg:bottom-4 lg:left-4 lg:right-4 lg:rounded-2xl lg:border">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
                    <MapPin className={`h-4 w-4 ${styles.text}`} />
                    {active.location}
                  </span>
                  <span className={`font-mono text-xs font-semibold ${styles.text}`}>
                    {active.seatsLeft} seats remaining
                  </span>
                </div>
                <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {active.dates}
                </p>
              </div>
            </div>

            {/* Details, INR Room Toggle, Flow & Inclusions */}
            <div className="p-6 sm:p-8 lg:col-span-6 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{active.summary}</p>

                {/* Twin vs Single INR Selector */}
                <div className="mt-6 rounded-2xl border border-border bg-surface p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex rounded-full border border-border bg-card p-1">
                      <button
                        type="button"
                        onClick={() => setRoomType("twin")}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                          roomType === "twin" ? "bg-ink text-canvas" : "text-muted hover:text-ink"
                        }`}
                      >
                        Twin-Share Cottage
                      </button>
                      <button
                        type="button"
                        onClick={() => setRoomType("single")}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                          roomType === "single" ? "bg-ink text-canvas" : "text-muted hover:text-ink"
                        }`}
                      >
                        Private Single
                      </button>
                    </div>
                    <div className="text-right">
                      <span className={`font-mono text-2xl font-bold ${styles.text}`}>
                        {formatInr(displayPrice)}
                      </span>
                      <span className="block font-mono text-[11px] text-muted">
                        all-inclusive per guest
                      </span>
                    </div>
                  </div>
                </div>

                {/* Flow vs Inclusions Tabs */}
                <div className="mt-6">
                  <div className="flex border-b border-border">
                    <button
                      type="button"
                      onClick={() => setActiveTab("flow")}
                      className={`border-b-2 pb-2.5 pr-5 font-mono text-xs uppercase tracking-wider transition-colors ${
                        activeTab === "flow"
                          ? `border-saffron font-semibold text-ink`
                          : "border-transparent text-muted hover:text-ink"
                      }`}
                    >
                      Daily Rhythm
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("inclusions")}
                      className={`border-b-2 px-5 pb-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                        activeTab === "inclusions"
                          ? `border-saffron font-semibold text-ink`
                          : "border-transparent text-muted hover:text-ink"
                      }`}
                    >
                      What&apos;s Included
                    </button>
                  </div>

                  {activeTab === "flow" ? (
                    <ul className="mt-4 space-y-2.5">
                      {active.dailyFlow.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
                          <Compass className={`mt-0.5 h-4 w-4 shrink-0 ${styles.text}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="mt-4 space-y-2.5">
                      {active.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5 text-sm text-ink/90">
                          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${styles.text}`} />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#visit"
                  onClick={() =>
                    onSelectRetreat(
                      `${active.title} (${roomType === "twin" ? "Twin-Share" : "Private Single"} · ${formatInr(displayPrice)})`
                    )
                  }
                  className={`rounded-full ${styles.bg} px-6 py-3 text-xs font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5`}
                >
                  Request Retreat Brochure
                </a>
                <a
                  href={buildWhatsAppUrl(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-xs font-semibold text-ink transition-colors hover:border-peacock"
                >
                  <MessageCircle className="h-4 w-4 text-peacock" />
                  Hold Seat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
