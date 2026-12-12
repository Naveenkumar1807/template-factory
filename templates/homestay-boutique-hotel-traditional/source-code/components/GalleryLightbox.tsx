"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig, type GalleryCategory } from "@/site.config";
import { Reveal } from "./Reveal";

export function GalleryLightbox() {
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIdx !== null ? visibleItems[lightboxIdx] : undefined;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2
                id="gallery-heading"
                className="font-display text-3xl font-normal leading-tight text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                {gallery.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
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
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-indigo text-white"
                        : "border border-hairline bg-surface/70 text-ink hover:border-indigo hover:text-indigo"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Rounded Photography Mosaic */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[280px]">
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
                className={`group relative min-h-[260px] overflow-hidden rounded-3xl bg-surface ${spanClasses}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Inspect ${item.title} in full screen`}
                  className="relative h-full w-full text-left"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                  />
                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-canvas/90 text-ink shadow-sm transition-transform group-hover:scale-105">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="font-display text-xl font-normal">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-white/85">
                      {item.category}
                    </p>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-hairline bg-canvas shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
              <div>
                <p className="text-sm font-medium text-indigo">
                  {activePhoto.category} · {(lightboxIdx ?? 0) + 1} of{" "}
                  {visibleItems.length}
                </p>
                <h3 className="font-display text-2xl font-normal text-ink">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors hover:border-indigo hover:text-indigo"
              >
                <X className="h-5 w-5" />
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

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline px-6 py-4">
              <p className="text-base text-muted">{activePhoto.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors hover:border-indigo hover:text-indigo"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors hover:border-indigo hover:text-indigo"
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
