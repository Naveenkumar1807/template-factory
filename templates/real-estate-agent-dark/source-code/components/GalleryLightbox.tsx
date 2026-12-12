"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { BentoTile } from "./BentoTile";
import { Reveal } from "./Reveal";

export function GalleryLightbox() {
  const items = siteConfig.gallery.items;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setActiveIndex(null), []);
  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-copper">Architectural Studies</p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              {siteConfig.gallery.heading}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted">
            {siteConfig.gallery.subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {items.map((item, idx) => {
            const colSpan =
              item.span === "wide" ? "lg:col-span-6" : "lg:col-span-3";

            return (
              <BentoTile key={item.id} className={`${colSpan} p-2.5`}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open full view: ${item.title}`}
                  className="group relative block h-64 w-full overflow-hidden rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-copper sm:h-72"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0D12]/90 via-[#0A0D12]/25 to-transparent"
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#0A0D12]/70 text-white opacity-90 transition-colors group-hover:border-copper">
                    <Expand className="h-4 w-4" />
                  </span>
                  <div className="absolute bottom-3.5 left-4 right-4">
                    <p className="text-xs font-semibold text-[#E07A48]">
                      {item.location}
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold text-[#EDF2F7]">
                      {item.title}
                    </p>
                  </div>
                </button>
              </BentoTile>
            );
          })}
        </div>
      </Reveal>

      {/* Keyboard-Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery lightbox: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-hairline bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-[#0A0D12]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/70 text-white transition-colors hover:border-copper"
              >
                <X className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous gallery image"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-white/20 bg-black/70 text-white transition-colors hover:border-copper"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next gallery image"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-white/20 bg-black/70 text-white transition-colors hover:border-copper"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="text-xs font-semibold text-copper">
                  {activeItem.location}
                </p>
                <h3 className="mt-0.5 font-display text-xl font-bold text-ink">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{activeItem.caption}</p>
              </div>
              <span className="shrink-0 rounded-xl border border-hairline bg-elevated px-3.5 py-1.5 text-xs font-semibold text-ink tabular-nums">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
