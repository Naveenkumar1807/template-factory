"use client";

import React, { useState } from "react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { siteConfig, type OfferTier } from "@/site.config";
import { Reveal } from "./Reveal";
import type { EnquiryContext } from "./WhatsAppModal";

interface PricingAndFestiveOffersProps {
  onSelectOfferPrefill: (offerName: string) => void;
  onOpenEnquiry: (ctx: EnquiryContext) => void;
}

export function PricingAndFestiveOffers({
  onSelectOfferPrefill,
  onOpenEnquiry,
}: PricingAndFestiveOffersProps) {
  const { pricingAndOffers } = siteConfig;
  const [activeTab, setActiveTab] = useState<"bridal" | "everyday">("bridal");

  const visibleTiers = pricingAndOffers.items.filter(
    (item) => item.category === activeTab
  );

  const handlePrefillBooking = (tier: OfferTier) => {
    onSelectOfferPrefill(`${tier.name} (${tier.priceOrBenefit})`);
    const target = document.getElementById("showroom");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="offers"
      className="border-b border-hairline bg-obsidian py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 pb-12 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-brass">
                {pricingAndOffers.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
                {pricingAndOffers.heading}
              </h2>
              <p className="text-base leading-relaxed text-ash sm:text-lg">
                {pricingAndOffers.subcopy}
              </p>
            </div>

            {/* Bridal Trousseau / Everyday Fine Toggle */}
            <div
              role="tablist"
              aria-label="Choose jewellery privilege category"
              className="inline-flex self-start rounded-full border border-hairline bg-onyx p-1.5 lg:self-auto"
            >
              {pricingAndOffers.tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-brass text-brassInk"
                        : "text-ash hover:text-ivory"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {visibleTiers.map((tier, idx) => (
            <Reveal key={tier.id} delayMs={idx * 70}>
              <article
                className={`flex h-full flex-col justify-between rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
                  tier.highlighted
                    ? "border border-brass/70 bg-onyx shadow-xl"
                    : "border border-hairline bg-onyx/75"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl text-ivory">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="shrink-0 rounded-full bg-brass/15 px-3 py-1 text-xs font-semibold text-brass">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 border-b border-hairline pb-5">
                    <p className="font-display text-3xl font-medium text-brass tabular-nums sm:text-4xl">
                      {tier.priceOrBenefit}
                    </p>
                    <p className="mt-1 text-sm text-ash">{tier.priceNote}</p>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-ash">
                    {tier.summary}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {tier.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2.5 text-sm text-ivory sm:text-base"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-brass"
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-3 pt-4">
                  <button
                    type="button"
                    onClick={() => handlePrefillBooking(tier)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:opacity-95 ${
                      tier.highlighted
                        ? "bg-brass text-brassInk"
                        : "border border-brass text-brass hover:bg-brass hover:text-brassInk"
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry({
                        title: tier.name,
                        spec: tier.priceOrBenefit,
                        prefillMessage: tier.whatsappPrompt,
                      })
                    }
                    className="inline-flex w-full items-center justify-center gap-2 py-2 text-sm font-medium text-ash transition-colors hover:text-brass"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Or claim directly on WhatsApp</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
