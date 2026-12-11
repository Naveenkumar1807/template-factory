"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import type { EnquiryContext } from "./WhatsAppModal";

interface HeroSpreadProps {
  onOpenEnquiry: (ctx: EnquiryContext) => void;
}

export function HeroSpread({ onOpenEnquiry }: HeroSpreadProps) {
  const { hero } = siteConfig;

  return (
    <section
      id="top"
      className="relative border-b border-hairline bg-obsidian overflow-hidden"
    >
      {/* Top editorial masthead rule (no pill badges) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-5 pb-4 border-b border-hairline flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-ash">
        <span>{hero.editionStamp}</span>
        <span>{siteConfig.brand.editionLabel}</span>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 5 columns: Magazine typography, editorial thesis, inset secondary plate */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 order-2 lg:order-1">
            <div>
              <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.5rem] leading-[0.95] tracking-[-0.02em] text-ivory">
                <span className="block">{hero.headlineLines[0]}</span>
                <span className="block italic font-normal text-brass">
                  {hero.headlineLines[1]}
                </span>
                <span className="block">{hero.headlineLines[2]}</span>
              </h1>

              <p className="mt-6 text-sm sm:text-base leading-relaxed text-ash max-w-md">
                {hero.leadCopy}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 bg-ivory text-obsidian px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] font-medium hover:bg-brass hover:text-[#0D0B0C] transition-colors"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry({
                      title: `${siteConfig.brand.name} — Archive Enquiry`,
                      prefillMessage: siteConfig.contact.defaultWhatsappMessage,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 border border-brass text-brass px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] hover:bg-brass hover:text-[#0D0B0C] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{hero.secondaryCta.label}</span>
                </button>
              </div>
            </div>

            {/* Asymmetric editorial inset plate + specifications ledger */}
            <div className="pt-6 border-t border-hairline grid grid-cols-12 gap-4 items-end">
              <div className="col-span-5 sm:col-span-4">
                <div className="relative aspect-[3/4] bg-onyx border border-hairline overflow-hidden">
                  <Image
                    src={hero.insetImage}
                    alt={hero.insetImageAlt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 18vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 font-mono text-[10px] tracking-[0.14em] uppercase text-ash">
                  {hero.insetPlateCaption}
                </p>
              </div>

              <dl className="col-span-7 sm:col-span-8 space-y-3 pl-1 sm:pl-3">
                {hero.atelierMeta.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-hairline/70 pb-2.5 flex items-baseline justify-between gap-2"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                      {item.label}
                    </dt>
                    <dd className="font-mono text-xs text-ivory text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right 7 columns: Dominant editorial plate */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <figure className="relative bg-onyx border border-hairline">
              <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={hero.mainImage}
                  alt={hero.mainImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2 bg-onyx">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-brass">
                  {hero.mainPlateCaption}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry({
                      title: "Noorani Syndicate Polki Choker",
                      sku: "TR-PLK-104",
                      spec: "22K Gold · 64.20 g net gold",
                      priceInr: "₹6,85,000",
                    })
                  }
                  className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-ivory hover:text-brass underline underline-offset-4 transition-colors"
                >
                  Enquire This Piece
                </button>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
