"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MoveHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function BeforeAfterAndGallery() {
  const { beforeAfter } = siteConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const currentCase = beforeAfter.cases[activeIndex] ?? beforeAfter.cases[0];
  const gallery = beforeAfter.gallery;

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const showPrevPhoto = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + gallery.length) % gallery.length
    );
  }, [gallery.length]);

  const showNextPhoto = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + 1) % gallery.length
    );
  }, [gallery.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrevPhoto();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNextPhoto();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIdx, closeLightbox, showPrevPhoto, showNextPhoto]);

  const activePhoto =
    lightboxIdx !== null ? gallery[lightboxIdx] ?? gallery[0] : null;

  return (
    <section
      id="transformations"
      className="border-b border-line bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-coral">
                Real Bay Results
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]">
                {beforeAfter.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted lg:col-span-5">
              {beforeAfter.subheading}
            </p>
          </div>
        </Reveal>

        {/* Case Switcher Pills */}
        <div className="mt-10 flex flex-wrap gap-3">
          {beforeAfter.cases.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setSliderPos(50);
                }}
                className={`rounded-2xl border px-5 py-3 text-left transition-all ${
                  isActive
                    ? "border-coral bg-coral text-white shadow-md shadow-coral/20"
                    : "border-line bg-card text-ink hover:border-coral/50"
                }`}
              >
                <span className="block text-xs font-medium opacity-85">
                  {item.vehicleLabel}
                </span>
                <span className="mt-0.5 block font-display text-sm font-semibold sm:text-base">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Split Interactive Comparison Bay */}
        <Reveal className="mt-7">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-card shadow-lg lg:grid-cols-12">
            <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-[#0B0E14] lg:col-span-8">
              <Image
                src={currentCase.afterImage}
                alt={`${currentCase.title} — ${currentCase.afterLabel}`}
                width={1152}
                height={864}
                className="h-full w-full object-cover"
                draggable={false}
              />

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <Image
                  src={currentCase.beforeImage}
                  alt={`${currentCase.title} — ${currentCase.beforeLabel}`}
                  width={1152}
                  height={864}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>

              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/70 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                {currentCase.beforeLabel}
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#12151C] backdrop-blur-md">
                {currentCase.afterLabel}
              </span>

              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-md"
                style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#12151C] shadow-xl ring-4 ring-coral/35">
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label={`Compare before and after photos for ${currentCase.title}`}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            <div className="flex flex-col justify-between border-t border-line p-6 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-coral/12 px-3.5 py-1 text-xs font-semibold text-coral">
                  <Sparkles className="h-3.5 w-3.5" />
                  {currentCase.packageUsed}
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                  {currentCase.title}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-muted">
                  {currentCase.turnaround}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {currentCase.summary}
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="grid grid-cols-3 gap-3 border-t border-line pt-6">
                  {currentCase.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-surface p-3 text-center"
                    >
                      <p className="text-xs font-medium text-muted">{m.label}</p>
                      <p className="mt-1 font-display text-base font-bold text-ink tabular-nums">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-muted">
                  Drag the divider left or right (or use arrow keys) to compare.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Rounded Studio Gallery + Lightbox */}
        <div className="mt-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {beforeAfter.galleryHeading}
              </h3>
              <p className="mt-1.5 text-sm text-muted sm:text-base">
                {beforeAfter.gallerySubheading}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {gallery.map((photo, idx) => {
              const spanClass =
                idx === 0
                  ? "lg:col-span-6"
                  : idx === 1
                  ? "lg:col-span-6"
                  : "lg:col-span-4";
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setLightboxIdx(idx);
                  }}
                  aria-label={`Open studio gallery photo: ${photo.title}`}
                  className={`group relative overflow-hidden rounded-3xl bg-surface text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 ${spanClass}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={1152}
                      height={864}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-85 transition-opacity group-hover:opacity-100"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                    <div>
                      <p className="font-display text-base font-bold leading-snug sm:text-lg">
                        {photo.title}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-white/80">
                        {photo.caption}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-colors group-hover:bg-coral">
                      <Expand className="h-4 w-4 text-white" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Keyboard-Accessible Studio Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0E14]/92 p-4 backdrop-blur-md sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#131822] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-6">
              <div>
                <p className="font-display text-base font-bold sm:text-lg">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-white/70 tabular-nums">
                  Photo {lightboxIdx + 1} of {gallery.length} · Use Arrow keys or Escape
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-coral"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] max-h-[72vh] w-full bg-black">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={1152}
                height={864}
                className="h-full w-full object-contain"
              />

              <button
                type="button"
                onClick={showPrevPhoto}
                aria-label="Previous gallery photo"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-coral sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNextPhoto}
                aria-label="Next gallery photo"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-coral sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="border-t border-white/10 px-5 py-4 sm:px-6">
              <p className="text-sm text-white/85">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
