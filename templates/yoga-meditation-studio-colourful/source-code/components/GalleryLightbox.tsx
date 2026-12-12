"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function GalleryLightbox() {
  const photos = siteConfig.gallerySection.photos;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastIndexRef = useRef<number | null>(null);

  const openPhoto = (index: number) => {
    lastIndexRef.current = index;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    const returnIdx = lastIndexRef.current;
    setActiveIndex(null);
    if (returnIdx !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[returnIdx]?.focus();
      });
    }
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="gallery" className="border-b border-border bg-canvas py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-saffron">
            {siteConfig.gallerySection.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {siteConfig.gallerySection.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            {siteConfig.gallerySection.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, idx) => (
            <Reveal key={photo.id} delayMs={idx * 50}>
              <button
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => openPhoto(idx)}
                aria-label={`Open ${photo.title} in full view`}
                className="group relative flex w-full flex-col overflow-hidden rounded-3xl bg-card text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#120E1F]/65 text-[#FAF4EC] opacity-90 backdrop-blur-sm transition-transform group-hover:scale-110">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-saffron">{photo.category}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink">
                    {photo.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{photo.caption}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePhoto.title} photo lightbox`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120E1F]/90 p-4 backdrop-blur-md sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-saffron">{activePhoto.category}</p>
                <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
                  {activePhoto.title}
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium tabular-nums text-muted">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-saffron hover:text-saffron focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#120E1F]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 1200px) 100vw, 1024px"
                className="object-contain"
                priority
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#120E1F]/70 text-[#FAF4EC] backdrop-blur-sm transition-colors hover:bg-saffron hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#120E1F]/70 text-[#FAF4EC] backdrop-blur-sm transition-colors hover:bg-saffron hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-border px-6 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-muted sm:text-base">{activePhoto.caption}</p>
              <p className="shrink-0 text-xs text-muted">
                Use Arrow keys to navigate · Esc to close
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
