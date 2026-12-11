"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ScrollReveal } from "./ScrollReveal";
import type { EnquiryContext } from "./WhatsAppModal";

interface FestiveOffersProps {
  onOpenEnquiry: (ctx: EnquiryContext) => void;
}

export function FestiveOffers({ onOpenEnquiry }: FestiveOffersProps) {
  const { festiveOffers } = siteConfig;

  return (
    <section
      id="festive-offers"
      className="border-b border-hairline bg-onyx py-16 sm:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Editorial left index column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-block w-6 h-px bg-garnet" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
                  {festiveOffers.sectionLabel}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] text-ivory">
                {festiveOffers.heading}
              </h2>
              <p className="text-sm sm:text-base text-ash leading-relaxed">
                {festiveOffers.subcopy}
              </p>
              <div className="pt-2">
                <div className="border-l-2 border-garnet pl-4 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory">
                  {festiveOffers.bannerHighlight}
                </div>
              </div>
            </div>

            {/* Broadsheet Privilege Ledger (list layout, not identical grid) */}
            <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
              {festiveOffers.items.map((offer) => (
                <article
                  key={offer.id}
                  className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start group"
                >
                  <div className="md:col-span-3 space-y-1">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-garnet font-medium">
                      {offer.code}
                    </span>
                    <span className="block font-mono text-xs text-ash">
                      {offer.validity}
                    </span>
                  </div>

                  <div className="md:col-span-6 space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl text-ivory leading-snug">
                      {offer.title}
                    </h3>
                    <p className="text-sm text-brass font-medium">
                      {offer.benefit}
                    </p>
                    <p className="text-xs sm:text-sm text-ash leading-relaxed">
                      {offer.terms}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:text-right flex md:justify-end items-center pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenEnquiry({
                          title: offer.title,
                          spec: offer.benefit,
                          prefillMessage: offer.whatsappPrompt,
                        })
                      }
                      className="inline-flex items-center gap-1.5 border border-hairline px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory group-hover:border-brass group-hover:text-brass transition-colors"
                    >
                      <span>Claim Offer</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
