"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CalendarDays, Check, Compass, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatInr } from "@/lib/theme";
import { Reveal } from "@/components/Reveal";

interface PricingSectionProps {
  onSelectPlan: (label: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [mode, setMode] = useState<"studio" | "retreats">("studio");

  const retreats = siteConfig.pricingSection.retreats;
  const [selectedRetreatId, setSelectedRetreatId] = useState(retreats[0].id);
  const [roomType, setRoomType] = useState<"twin" | "single">("twin");
  const [retreatTab, setRetreatTab] = useState<"flow" | "inclusions">("flow");

  const activeRetreat = retreats.find((r) => r.id === selectedRetreatId) ?? retreats[0];
  const displayPrice =
    roomType === "twin" ? activeRetreat.priceTwinInr : activeRetreat.priceSingleInr;
  const waRetreatMsg = `Namaste Prana Vihara! I would like to enquire about the ${activeRetreat.title} (${activeRetreat.dates}, ${
    roomType === "twin" ? "Twin-Share" : "Private Single"
  } — ${formatInr(displayPrice)}).`;

  return (
    <section id="pricing" className="border-b border-border bg-canvas py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-saffron">
              {siteConfig.pricingSection.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              {siteConfig.pricingSection.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.pricingSection.intro}
            </p>
          </Reveal>

          {/* Studio / Retreat Mode Toggle */}
          <div
            className="inline-flex self-start rounded-full border border-border bg-surface p-1.5"
            role="tablist"
            aria-label="Pricing category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "studio"}
              onClick={() => setMode("studio")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                mode === "studio"
                  ? "bg-saffron text-on-saffron shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              Studio Passes
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "retreats"}
              onClick={() => setMode("retreats")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                mode === "retreats"
                  ? "bg-saffron text-on-saffron shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              Indian Retreats
            </button>
          </div>
        </div>

        {mode === "studio" ? (
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {siteConfig.pricingSection.studioPasses.map((pass) => {
              const selectionLabel = `${pass.name} (${formatInr(pass.priceInr)})`;
              return (
                <div
                  key={pass.id}
                  className={`flex flex-col justify-between rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                    pass.featured
                      ? "border-2 border-saffron bg-surface shadow-md"
                      : "border border-border bg-card shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-saffron">{pass.validity}</span>
                      {pass.badge && (
                        <span className="rounded-full bg-saffron px-3 py-1 text-xs font-semibold text-on-saffron">
                          {pass.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                      {pass.name}
                    </h3>

                    <p className="mt-4 font-display text-4xl font-semibold tabular-nums text-ink">
                      {formatInr(pass.priceInr)}
                    </p>
                    <p className="mt-3 text-base text-muted">{pass.description}</p>

                    <ul className="mt-6 space-y-3 border-t border-border pt-6">
                      {pass.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-sm text-ink/90">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#visit"
                    onClick={() => onSelectPlan(selectionLabel)}
                    className={`mt-8 block rounded-full px-6 py-3.5 text-center text-sm font-semibold transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                      pass.featured
                        ? "bg-saffron text-on-saffron shadow-sm"
                        : "bg-ink text-canvas hover:bg-saffron hover:text-on-saffron"
                    }`}
                  >
                    Select {pass.name}
                  </a>
                </div>
              );
            })}
          </div>
        ) : (
          <div id="retreats" className="mt-10 space-y-6">
            {/* Retreat Selector Pills */}
            <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Retreat destinations">
              {retreats.map((retreat) => {
                const isSelected = retreat.id === activeRetreat.id;
                return (
                  <button
                    key={retreat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedRetreatId(retreat.id)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                      isSelected
                        ? "bg-ink text-canvas shadow-sm"
                        : "border border-border bg-card text-muted hover:text-ink"
                    }`}
                  >
                    {retreat.title.split(" ")[0]} · {retreat.duration.split("·")[0].trim()}
                  </button>
                );
              })}
            </div>

            {/* Featured Retreat Split Spread */}
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative flex flex-col justify-between bg-surface lg:col-span-6">
                  <div className="relative h-72 w-full sm:h-96 lg:h-full lg:min-h-[440px]">
                    <Image
                      src={activeRetreat.image}
                      alt={activeRetreat.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>
                  <div className="border-t border-border bg-card/95 p-5 backdrop-blur-sm lg:absolute lg:bottom-5 lg:left-5 lg:right-5 lg:rounded-2xl lg:border">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                        <MapPin className="h-4 w-4 text-saffron" />
                        {activeRetreat.location}
                      </span>
                      <span className="text-sm font-semibold tabular-nums text-saffron">
                        {activeRetreat.seatsLeft} seats left
                      </span>
                    </div>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-muted">
                      <CalendarDays className="h-4 w-4" />
                      {activeRetreat.dates}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                      {activeRetreat.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted">
                      {activeRetreat.summary}
                    </p>

                    {/* Twin vs Single INR Selector */}
                    <div className="mt-6 rounded-2xl border border-border bg-surface p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex rounded-full border border-border bg-card p-1">
                          <button
                            type="button"
                            onClick={() => setRoomType("twin")}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              roomType === "twin"
                                ? "bg-ink text-canvas"
                                : "text-muted hover:text-ink"
                            }`}
                          >
                            Twin-Share Cottage
                          </button>
                          <button
                            type="button"
                            onClick={() => setRoomType("single")}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              roomType === "single"
                                ? "bg-ink text-canvas"
                                : "text-muted hover:text-ink"
                            }`}
                          >
                            Private Single
                          </button>
                        </div>
                        <div className="text-right">
                          <span className="font-display text-2xl font-bold tabular-nums text-saffron">
                            {formatInr(displayPrice)}
                          </span>
                          <span className="block text-xs text-muted">all-inclusive per guest</span>
                        </div>
                      </div>
                    </div>

                    {/* Flow vs Inclusions Tabs */}
                    <div className="mt-6">
                      <div className="flex border-b border-border">
                        <button
                          type="button"
                          onClick={() => setRetreatTab("flow")}
                          className={`border-b-2 pb-2.5 pr-6 text-sm font-semibold transition-colors ${
                            retreatTab === "flow"
                              ? "border-saffron text-ink"
                              : "border-transparent text-muted hover:text-ink"
                          }`}
                        >
                          Daily Rhythm
                        </button>
                        <button
                          type="button"
                          onClick={() => setRetreatTab("inclusions")}
                          className={`border-b-2 px-6 pb-2.5 text-sm font-semibold transition-colors ${
                            retreatTab === "inclusions"
                              ? "border-saffron text-ink"
                              : "border-transparent text-muted hover:text-ink"
                          }`}
                        >
                          What&apos;s Included
                        </button>
                      </div>

                      {retreatTab === "flow" ? (
                        <ul className="mt-4 space-y-2.5">
                          {activeRetreat.dailyFlow.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
                              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="mt-4 space-y-2.5">
                          {activeRetreat.inclusions.map((inc) => (
                            <li key={inc} className="flex items-start gap-2.5 text-sm text-ink/90">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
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
                        onSelectPlan(
                          `${activeRetreat.title} (${
                            roomType === "twin" ? "Twin-Share" : "Private Single"
                          } · ${formatInr(displayPrice)})`
                        )
                      }
                      className="rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-on-saffron shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    >
                      Request Retreat Brochure
                    </a>
                    <a
                      href={buildWhatsAppUrl(waRetreatMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-saffron"
                    >
                      <MessageCircle className="h-4 w-4 text-saffron" />
                      Hold Seat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
