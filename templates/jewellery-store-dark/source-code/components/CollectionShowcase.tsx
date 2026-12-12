"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { siteConfig, type CollectionPiece } from "@/site.config";
import { Reveal } from "./Reveal";
import type { EnquiryContext } from "./WhatsAppModal";

interface CollectionShowcaseProps {
  onOpenEnquiry: (ctx: EnquiryContext) => void;
}

export function CollectionShowcase({ onOpenEnquiry }: CollectionShowcaseProps) {
  const { collections } = siteConfig;
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const sliderRef = useRef<HTMLDivElement | null>(null);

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

  const scrollSlider = (direction: "prev" | "next") => {
    const el = sliderRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.85;
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="collections"
      className="border-b border-hairline bg-obsidian py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-brass">
                {collections.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
                {collections.heading}
              </h2>
              <p className="text-base leading-relaxed text-ash sm:text-lg">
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
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-brass font-semibold text-brassInk"
                        : "border border-hairline bg-onyx text-ash hover:border-brass/60 hover:text-ivory"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Lead Asymmetric Editorial Feature */}
        {leadItem && (
          <Reveal delayMs={60}>
            <article className="mt-4 grid grid-cols-1 items-center gap-8 rounded-3xl bg-onyx p-4 sm:p-6 lg:grid-cols-12 lg:gap-12 lg:p-8">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-obsidian lg:col-span-7">
                <Image
                  src={leadItem.image}
                  alt={leadItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-sm text-brass">
                    <span className="font-medium">{leadItem.category}</span>
                    <span className="text-ash">{leadItem.sku}</span>
                  </div>
                  <h3 className="font-display text-3xl leading-tight text-ivory sm:text-4xl">
                    {leadItem.name}
                  </h3>
                  <p className="text-base leading-relaxed text-ash">
                    {leadItem.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-hairline py-4 text-sm tabular-nums">
                  <div>
                    <span className="block text-ash">Purity & Craft</span>
                    <span className="mt-1 block font-medium text-ivory">
                      {leadItem.purity}
                    </span>
                  </div>
                  <div>
                    <span className="block text-ash">Weight</span>
                    <span className="mt-1 block font-medium text-ivory">
                      {leadItem.weightGrams}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="block text-sm text-ash">
                      Estimated Price (Excl. GST)
                    </span>
                    <span className="font-display text-3xl font-medium text-brass tabular-nums">
                      {leadItem.priceInr}
                    </span>
                    <span className="mt-0.5 block text-sm text-ash">
                      {leadItem.makingNote}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => triggerEnquiry(leadItem)}
                    className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-semibold text-brassInk transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Secondary Collection Showcase: Horizontal Snap Slider on Mobile, Grid on Desktop */}
        {restItems.length > 0 && (
          <div className="mt-12">
            <div className="mb-4 flex items-center justify-between md:hidden">
              <span className="text-sm font-medium text-ash">
                Swipe to explore pieces
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollSlider("prev")}
                  aria-label="Scroll collections left"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-onyx text-ivory transition-colors hover:border-brass"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollSlider("next")}
                  aria-label="Scroll collections right"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-onyx text-ivory transition-colors hover:border-brass"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={sliderRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0 lg:grid-cols-3"
            >
              {restItems.map((piece, idx) => (
                <Reveal
                  key={piece.id}
                  delayMs={idx * 60}
                  className="w-[84%] shrink-0 snap-start sm:w-[68%] md:w-auto"
                >
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-onyx transition-transform duration-300 hover:-translate-y-1">
                    <div className="relative aspect-square w-full overflow-hidden bg-obsidian">
                      <Image
                        src={piece.image}
                        alt={piece.imageAlt}
                        fill
                        sizes="(max-width: 768px) 84vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between space-y-5 p-6">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="font-medium text-brass">
                            {piece.category}
                          </span>
                          <span className="text-ash tabular-nums">
                            {piece.weightGrams}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl leading-snug text-ivory">
                          {piece.name}
                        </h3>
                        <p className="text-sm leading-relaxed text-ash sm:text-base">
                          {piece.description}
                        </p>
                      </div>

                      <div className="space-y-4 border-t border-hairline pt-4">
                        <div className="flex items-baseline justify-between gap-2 tabular-nums">
                          <span className="text-sm text-ash">
                            {piece.purity}
                          </span>
                          <span className="font-display text-xl font-medium text-ivory">
                            {piece.priceInr}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => triggerEnquiry(piece)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline bg-atelier px-4 py-3 text-sm font-medium text-ivory transition-colors group-hover:border-brass group-hover:text-brass"
                        >
                          <MessageCircle
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          <span>Enquire on WhatsApp</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
