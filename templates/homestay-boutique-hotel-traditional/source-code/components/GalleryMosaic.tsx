"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig, type GalleryCategory } from "@/site.config";

export function GalleryMosaic() {
  const { gallery } = siteConfig;
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === "All"
      ? gallery.items
      : gallery.items.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const showPrev = useCallback(() => {
    setLightboxIdx((curr) =>
      curr === null
        ? null
        : (curr - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIdx((curr) =>
      curr === null ? null : (curr + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIdx !== null ? visibleItems[lightboxIdx] : undefined;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-hairline bg-canvas"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-8 border-b border-hairline pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
              {gallery.sectionCode}
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 font-display text-3xl font-normal leading-tight text-ink sm:text-4xl"
            >
              {gallery.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {gallery.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="flex flex-wrap gap-2"
          >
            {gallery.categories.map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "border-indigo bg-indigo text-white"
                      : "border-hairline bg-surface/60 text-ink hover:border-brass"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Mosaic Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[260px]">
          {visibleItems.map((item, idx) => {
            const spanClasses =
              selectedCategory === "All"
                ? item.span === "wide"
                  ? "lg:col-span-2"
                  : item.span === "tall"
                  ? "lg:row-span-2"
                  : ""
                : "";

            return (
              <figure
                key={item.id}
                className={`group relative flex min-h-[240px] flex-col overflow-hidden border border-hairline bg-card ${spanClasses}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Inspect ${item.title} in full view`}
                  className="relative flex-1 w-full overflow-hidden text-left"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-hairline bg-canvas/90 text-ink opacity-90 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="border-t border-hairline bg-card px-4 py-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-base text-ink">
                      {item.title}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass">
                      {item.category}
                    </span>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl border border-hairline bg-canvas"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                  {activePhoto.category} · {(lightboxIdx ?? 0) + 1} /{" "}
                  {visibleItems.length}
                </p>
                <h3 className="font-display text-xl text-ink">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="flex h-9 w-9 items-center justify-center border border-hairline text-ink hover:border-sindoor hover:text-sindoor"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-surface">
              <Image
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline px-5 py-4">
              <p className="text-sm text-muted">{activePhoto.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink hover:border-brass"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink hover:border-brass"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
