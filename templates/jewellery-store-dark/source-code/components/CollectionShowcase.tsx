"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { siteConfig, type CollectionPiece } from "@/site.config";
import { ScrollReveal } from "./ScrollReveal";
import type { EnquiryContext } from "./WhatsAppModal";

interface CollectionShowcaseProps {
  onOpenEnquiry: (ctx: EnquiryContext) => void;
}

export function CollectionShowcase({ onOpenEnquiry }: CollectionShowcaseProps) {
  const { collections } = siteConfig;
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? collections.items
      : collections.items.filter((item) => item.category === activeCategory);

  const leadItem: CollectionPiece | undefined =
    filtered.find((item) => item.featured) || filtered[0];
  const restItems = filtered.filter((item) => item.id !== leadItem?.id);

  const triggerEnquiry = (piece: CollectionPiece) => {
    onOpenEnquiry({
      title: piece.name,
      sku: piece.sku,
      spec: `${piece.purity} · ${piece.weightGrams}`,
      priceInr: piece.priceInr,
    });
  };

  return (
    <section
      id="collections"
      className="border-b border-hairline bg-obsidian py-16 sm:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <ScrollReveal>
          {/* Editorial Section Header + Filter Index */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline">
            <div className="max-w-xl space-y-3">
              <div className="flex items-center gap-3">
                <span className="inline-block w-6 h-px bg-brass" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
                  {collections.sectionLabel}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl leading-[1.04] text-ivory">
                {collections.heading}
              </h2>
              <p className="text-sm sm:text-base text-ash leading-relaxed">
                {collections.subcopy}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter jewellery by collection category"
              className="flex flex-wrap gap-2"
            >
              {collections.categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] border transition-colors ${
                      isActive
                        ? "border-brass bg-brass text-[#0D0B0C] font-medium"
                        : "border-hairline bg-onyx text-ash hover:text-ivory hover:border-brass/60"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Lead Asymmetric Editorial Feature Piece */}
        {leadItem && (
          <ScrollReveal delayMs={80}>
            <article className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-onyx">
              <div className="lg:col-span-7 relative bg-obsidian overflow-hidden border-b lg:border-b-0 lg:border-r border-hairline">
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <Image
                    src={leadItem.image}
                    alt={leadItem.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                {leadItem.badge && (
                  <span className="absolute top-4 left-4 bg-obsidian/90 border border-brass/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                    {leadItem.badge}
                  </span>
                )}
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ash">
                    <span>{leadItem.category}</span>
                    <span>{leadItem.sku}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-4xl leading-tight text-ivory">
                    {leadItem.name}
                  </h3>
                  <p className="text-sm sm:text-base text-ash leading-relaxed">
                    {leadItem.description}
                  </p>
                </div>

                <div className="space-y-5 pt-4 border-t border-hairline">
                  <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-ash">
                        Purity & Craft
                      </span>
                      <span className="mt-1 block text-ivory">
                        {leadItem.purity}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-ash">
                        Weight
                      </span>
                      <span className="mt-1 block text-ivory">
                        {leadItem.weightGrams}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-4 pt-2">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                        Estimated Price (Excl. GST)
                      </span>
                      <span className="font-mono text-2xl text-brass font-medium">
                        {leadItem.priceInr}
                      </span>
                      <span className="block text-xs text-ash mt-0.5">
                        {leadItem.makingNote}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => triggerEnquiry(leadItem)}
                      className="inline-flex items-center gap-2 bg-ivory text-obsidian px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-brass hover:text-[#0D0B0C] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Enquire on WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </ScrollReveal>
        )}

        {/* Secondary Editorial Gallery: Staggered 2-col / 3-col magazine plates */}
        {restItems.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {restItems.map((piece, idx) => (
              <ScrollReveal key={piece.id} delayMs={idx * 60}>
                <article className="h-full flex flex-col border border-hairline bg-onyx group">
                  <div className="relative aspect-square overflow-hidden bg-obsidian border-b border-hairline">
                    <Image
                      src={piece.image}
                      alt={piece.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    {piece.badge && (
                      <span className="absolute top-3 left-3 bg-obsidian/90 border border-hairline px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                        {piece.badge}
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                      {piece.sku}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                        <span>{piece.category}</span>
                        <span className="text-ash">{piece.weightGrams}</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl leading-snug text-ivory">
                        {piece.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-ash leading-relaxed">
                        {piece.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-hairline space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono text-xs text-ash">
                          {piece.purity}
                        </span>
                        <span className="font-mono text-lg text-ivory font-medium">
                          {piece.priceInr}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => triggerEnquiry(piece)}
                        className="w-full inline-flex items-center justify-center gap-2 border border-hairline bg-atelier px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory group-hover:border-brass group-hover:text-brass transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Enquire on WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
