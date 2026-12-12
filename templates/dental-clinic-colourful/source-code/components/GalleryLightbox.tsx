"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function GalleryLightbox() {
  const items = siteConfig.gallery.items;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, close, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const colSpans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
  ];

  return (
    <section
      id="gallery"
      className="border-y border-border/70 bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.gallery.heading}
              </h2>
            </div>
            <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.gallery.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {items.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={idx * 60}
              className={colSpans[idx] ?? "lg:col-span-6"}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Inspect ${item.title} in full view`}
                className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-card text-left shadow-sm ring-1 ring-border/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                  />
                  <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-canvas/85 text-ink shadow-sm backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                    {item.suiteTag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">
                    {item.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox Dialog */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D131F]/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={close}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-card shadow-2xl ring-1 ring-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-semibold text-accent">
                  {activeItem.suiteTag} · {activeIndex + 1} of {items.length}
                </p>
                <h3 className="font-display text-xl text-ink sm:text-2xl">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={close}
                aria-label="Close gallery lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:bg-accent hover:text-accent-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full bg-surface">
              <Image
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous clinic photo"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-canvas/90 text-ink shadow-md backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-ink sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next clinic photo"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-canvas/90 text-ink shadow-md backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-ink sm:right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <p className="text-base text-muted">{activeItem.caption}</p>
              <span className="shrink-0 text-xs font-medium text-muted">
                Use ← / → keys or Esc to close
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
