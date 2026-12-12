"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  X,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";
import type { EnquiryContext } from "./WhatsAppModal";

interface LookbookLightboxProps {
  onOpenEnquiry: (ctx: EnquiryContext) => void;
}

export function LookbookLightbox({ onOpenEnquiry }: LookbookLightboxProps) {
  const { lookbook } = siteConfig;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + lookbook.spreads.length) % lookbook.spreads.length
    );
  }, [lookbook.spreads.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % lookbook.spreads.length
    );
  }, [lookbook.spreads.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeSpread =
    activeIndex !== null ? lookbook.spreads[activeIndex] : null;

  return (
    <section
      id="lookbook"
      className="border-b border-hairline bg-obsidian py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3 pb-12">
            <p className="text-sm font-semibold text-brass">
              {lookbook.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              {lookbook.heading}
            </h2>
            <p className="text-base leading-relaxed text-ash sm:text-lg">
              {lookbook.subcopy}
            </p>
          </div>
        </Reveal>

        <div className="space-y-16 sm:space-y-24">
          {lookbook.spreads.map((spread, index) => {
            const imageFirstOnDesktop = index % 2 === 0;
            const aspectClass =
              spread.orientation === "portrait"
                ? "aspect-[3/4] max-h-[600px]"
                : spread.orientation === "square"
                  ? "aspect-square max-h-[540px]"
                  : "aspect-[16/10]";

            return (
              <Reveal key={spread.id} delayMs={60}>
                <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Editorial Plate with Lightbox trigger */}
                  <div
                    className={`lg:col-span-7 ${
                      imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Inspect ${spread.title} in full-screen lightbox`}
                      className="group relative block w-full overflow-hidden rounded-3xl bg-onyx text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                    >
                      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                        <Image
                          src={spread.image}
                          alt={spread.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                        <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-[#F5EFEA] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                          <Expand className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="absolute bottom-4 left-5 text-sm font-medium text-[#F5EFEA]">
                          {spread.chapterTitle} · View Plate
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Editorial Prose + Piece Breakdown */}
                  <div
                    className={`space-y-6 lg:col-span-5 ${
                      imageFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-brass">
                        {spread.chapterTitle}
                      </p>
                      <h3 className="font-display text-3xl leading-tight text-ivory sm:text-4xl">
                        {spread.title}
                      </h3>
                      <p className="font-display text-lg italic text-ash">
                        {spread.subtitle}
                      </p>
                      <p className="pt-1 text-base leading-relaxed text-ash">
                        {spread.editorialNote}
                      </p>
                    </div>

                    <div className="divide-y divide-hairline border-y border-hairline">
                      {spread.featuredPieces.map((item) => (
                        <div
                          key={item.sku}
                          className="flex items-center justify-between gap-4 py-3.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-base font-medium text-ivory">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-sm text-ash tabular-nums">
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
                            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brass transition-colors hover:text-ivory tabular-nums"
                          >
                            <span>{item.priceInr}</span>
                            <ArrowUpRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenEnquiry({
                            title: `${spread.chapterTitle}: ${spread.title}`,
                            spec: `${spread.featuredPieces.length} pieces from this lookbook spread`,
                            prefillMessage: `Namaste ${siteConfig.brand.name}, I would like styling & availability details for ${spread.chapterTitle} (${spread.title}) from your lookbook.`,
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-full border border-brass px-6 py-3 text-sm font-semibold text-brass transition-colors hover:bg-brass hover:text-brassInk"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Request Full Look Styling</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-3 text-sm font-medium text-ivory transition-colors hover:border-brass hover:text-brass"
                      >
                        <Expand className="h-4 w-4" aria-hidden="true" />
                        <span>Inspect Plate</span>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      {activeSpread && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSpread.title} editorial plate viewer`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-hairline bg-onyx shadow-2xl"
          >
            <div className="relative h-[56vh] max-h-[560px] w-full bg-[#0D0B0C]">
              <Image
                src={activeSpread.image}
                alt={activeSpread.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-[#F5EFEA] transition-colors hover:bg-black/85"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous lookbook spread"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-[#F5EFEA] transition-colors hover:bg-black/85"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next lookbook spread"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-[#F5EFEA] transition-colors hover:bg-black/85"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-brass">
                  {activeSpread.chapterTitle} · {activeIndex + 1} of{" "}
                  {lookbook.spreads.length}
                </p>
                <h4 className="mt-1 font-display text-2xl text-ivory">
                  {activeSpread.title}
                </h4>
                <p className="mt-1 text-sm text-ash">{activeSpread.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const spread = activeSpread;
                  closeLightbox();
                  onOpenEnquiry({
                    title: `${spread.chapterTitle}: ${spread.title}`,
                    spec: `${spread.featuredPieces.length} pieces featured`,
                    prefillMessage: `Namaste ${siteConfig.brand.name}, I would like details on ${spread.title} from your editorial lookbook.`,
                  });
                }}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-semibold text-brassInk transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire This Look</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
