"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ScrollReveal } from "./ScrollReveal";
import type { EnquiryContext } from "./WhatsAppModal";

interface LookbookSectionProps {
  onOpenEnquiry: (ctx: EnquiryContext) => void;
}

export function LookbookSection({ onOpenEnquiry }: LookbookSectionProps) {
  const { lookbook } = siteConfig;

  return (
    <section
      id="lookbook"
      className="border-b border-hairline bg-onyx py-16 sm:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="max-w-2xl space-y-3 pb-12 border-b border-hairline">
            <div className="flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-brass" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
                {lookbook.sectionLabel}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl leading-[1.04] text-ivory">
              {lookbook.heading}
            </h2>
            <p className="text-sm sm:text-base text-ash leading-relaxed">
              {lookbook.subcopy}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 space-y-16 sm:space-y-24">
          {lookbook.chapters.map((chapter, index) => {
            const imageFirstOnDesktop = index % 2 === 0;
            return (
              <ScrollReveal key={chapter.id} delayMs={60}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Editorial Plate */}
                  <div
                    className={`lg:col-span-7 ${
                      imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <figure className="border border-hairline bg-obsidian">
                      <div
                        className={`relative ${
                          chapter.orientation === "portrait"
                            ? "aspect-[4/5] max-h-[620px]"
                            : "aspect-[16/10]"
                        } w-full overflow-hidden`}
                      >
                        <Image
                          src={chapter.image}
                          alt={chapter.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="px-4 py-3 border-t border-hairline flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ash">
                        <span>{chapter.issueNumber}</span>
                        <span className="text-brass">
                          {chapter.featuredPieces.length} Featured Pieces
                        </span>
                      </figcaption>
                    </figure>
                  </div>

                  {/* Editorial Prose + Piece Breakdown Index */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      imageFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="space-y-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
                        {chapter.issueNumber}
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl leading-tight text-ivory">
                        {chapter.title}
                      </h3>
                      <p className="font-display italic text-lg text-ash">
                        {chapter.subtitle}
                      </p>
                      <p className="text-sm sm:text-base text-ash leading-relaxed pt-1">
                        {chapter.editorialNote}
                      </p>
                    </div>

                    <div className="border-t border-hairline divide-y divide-hairline">
                      {chapter.featuredPieces.map((item) => (
                        <div
                          key={item.sku}
                          className="py-3.5 flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-ivory truncate">
                              {item.name}
                            </p>
                            <p className="font-mono text-[11px] text-ash mt-0.5">
                              {item.sku} · {item.spec}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenEnquiry({
                                title: item.name,
                                sku: item.sku,
                                spec: item.spec,
                                priceInr: item.priceInr,
                              })
                            }
                            className="shrink-0 inline-flex items-center gap-1.5 font-mono text-xs text-brass hover:text-ivory transition-colors"
                          >
                            <span>{item.priceInr}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenEnquiry({
                          title: `${chapter.issueNumber}: ${chapter.title}`,
                          spec: `${chapter.featuredPieces.length} pieces from this lookbook spread`,
                          prefillMessage: `Namaste ${siteConfig.brand.name}, I would like styling & availability details for ${chapter.issueNumber} (${chapter.title}) from your lookbook.`,
                        })
                      }
                      className="inline-flex items-center gap-2 border border-brass text-brass px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] hover:bg-brass hover:text-[#0D0B0C] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Request Full Look Styling</span>
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
