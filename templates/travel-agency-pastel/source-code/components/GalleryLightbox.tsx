"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function GalleryLightbox() {
  const items = siteConfig.gallerySection.items;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % items.length,
        );
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, items.length]);

  return (
    <section
      id="gallery"
      className="py-24 lg:py-32"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="gallery-heading"
              className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
            >
              {siteConfig.gallerySection.heading}
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              {siteConfig.gallerySection.subline}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-12">
          {items.map((item, idx) => {
            const colSpan =
              idx === 0 || idx === 3
                ? "md:col-span-7"
                : idx === 1 || idx === 2
                  ? "md:col-span-5"
                  : "md:col-span-6";
            return (
              <Reveal key={item.id} delayMs={idx * 60} className={colSpan}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Open lightbox for ${item.title}`}
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-card text-left shadow-sm transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 55vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-bg/85 text-ink backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-sm text-accent">{item.region}</p>
                      <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-base text-muted">{item.caption}</p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-card text-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-surface">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-bg/90 text-ink shadow-md transition-colors hover:bg-accent hover:text-accent-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="text-sm font-medium text-accent">
                  {activeItem.region}
                </p>
                <h3
                  id="lightbox-title"
                  className="mt-1 font-display text-2xl font-semibold"
                >
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-base text-muted">{activeItem.note}</p>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + items.length) % items.length,
                    )
                  }
                  aria-label="Previous study"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-accent-soft"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-sm tabular-nums text-muted">
                  {selectedIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % items.length)
                  }
                  aria-label="Next study"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-accent-soft"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
