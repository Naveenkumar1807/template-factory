"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Expand,
  X,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface BeforeAfterAndGalleryProps {
  onSelectRitual: (ritualName: string) => void;
}

export function BeforeAfterAndGallery({
  onSelectRitual,
}: BeforeAfterAndGalleryProps) {
  const { beforeAfter } = siteConfig;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [splitPercent, setSplitPercent] = useState(52);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeCase = beforeAfter.cases[selectedIndex] ?? beforeAfter.cases[0];
  const usesTonalComparison = activeCase.beforeImage === activeCase.afterImage;

  const handleBookSimilar = () => {
    onSelectRitual(activeCase.title);
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrevGallery = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + beforeAfter.gallery.length) % beforeAfter.gallery.length
    );
  }, [beforeAfter.gallery.length]);

  const showNextGallery = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % beforeAfter.gallery.length
    );
  }, [beforeAfter.gallery.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrevGallery();
      if (e.key === "ArrowRight") showNextGallery();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrevGallery, showNextGallery]);

  const activeGalleryItem =
    lightboxIndex !== null ? beforeAfter.gallery[lightboxIndex] : null;

  return (
    <section
      id="transformations"
      aria-labelledby="transformations-title"
      className="bg-canvas py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-accent mb-3">
              {beforeAfter.eyebrow}
            </p>
            <h2
              id="transformations-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-ink"
            >
              {beforeAfter.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
              {beforeAfter.subtitle}
            </p>
          </div>

          {/* Interactive Before & After Comparison Stage */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-card p-3 sm:p-4 shadow-sm">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden select-none bg-surface">
                  {/* After Image */}
                  <Image
                    src={activeCase.afterImage}
                    alt={activeCase.afterAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                    draggable={false}
                  />

                  {/* Before Image (Clipped by splitPercent) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                  >
                    <Image
                      src={activeCase.beforeImage}
                      alt={activeCase.beforeAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className={`object-cover ${
                        usesTonalComparison
                          ? "grayscale-[72%] contrast-[0.9] brightness-[0.93]"
                          : ""
                      }`}
                      draggable={false}
                    />
                  </div>

                  {/* Comparison Divider */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 w-0.5 bg-[#FBF7F1] shadow-[0_0_10px_rgba(0,0,0,0.45)] pointer-events-none"
                    style={{ left: `${splitPercent}%` }}
                  >
                    <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card text-accent flex items-center justify-center shadow-lg">
                      <ArrowLeftRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Corner Labels */}
                  <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-canvas/90 backdrop-blur-sm text-xs font-medium text-ink pointer-events-none">
                    {activeCase.beforeLabel}
                  </span>
                  <span className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-accent text-accentInk text-xs font-medium pointer-events-none">
                    {activeCase.afterLabel}
                  </span>

                  {/* Accessible Full-Area Range Slider */}
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={splitPercent}
                    onChange={(e) => setSplitPercent(Number(e.target.value))}
                    aria-label={`Before and after comparison slider for ${activeCase.title}`}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                  />
                </div>

                <div className="pt-3 px-2 flex items-center justify-between gap-4 text-xs font-medium text-muted">
                  <span>{activeCase.beforeLabel}</span>
                  <span className="text-ink">
                    Drag or use arrow keys ({splitPercent}%)
                  </span>
                  <span>{activeCase.afterLabel}</span>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Case Switcher & Notes */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-3">
                {beforeAfter.cases.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedIndex(idx);
                        setSplitPercent(52);
                      }}
                      className={`text-left p-4 rounded-2xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        active
                          ? "bg-accent text-accentInk shadow-sm"
                          : "bg-surface text-ink hover:bg-border/50"
                      }`}
                    >
                      <span
                        className={`block text-xs font-semibold ${
                          active ? "text-accentInk/85" : "text-accent"
                        }`}
                      >
                        Plate 0{idx + 1}
                      </span>
                      <span className="mt-1 block font-display text-base font-semibold line-clamp-2">
                        {item.category}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-3xl bg-surface/75 p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted">
                  <span>{activeCase.category}</span>
                  <span>{activeCase.duration}</span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-ink leading-snug">
                  {activeCase.title}
                </h3>

                <p className="text-base leading-relaxed text-muted">
                  {activeCase.notes}
                </p>

                <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-muted">
                      Lead Artisan
                    </p>
                    <p className="font-display text-lg font-medium text-ink">
                      {activeCase.stylistName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleBookSimilar}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accentInk text-sm font-semibold hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>Book This Ritual</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Large Rounded Editorial Gallery Grid with Lightbox */}
          <div className="mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                  Sanctuary &amp; Bridal Lookbook
                </h3>
                <p className="mt-1 text-base text-muted">
                  Select any plate to inspect in full detail.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {beforeAfter.gallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="group relative text-left rounded-3xl overflow-hidden bg-surface shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#151011]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-canvas/85 text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                    <div className="absolute bottom-4 left-5 right-5 text-[#FBF7F1]">
                      <p className="text-xs font-medium text-[#E6A84C]">
                        {item.category}
                      </p>
                      <p className="font-display text-xl font-semibold leading-snug mt-0.5">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      {activeGalleryItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeGalleryItem.title}
          className="fixed inset-0 z-50 bg-[#151011]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-card text-ink overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-canvas/90 text-ink flex items-center justify-center hover:bg-accent hover:text-accentInk transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative w-full aspect-[16/10] bg-surface">
              <Image
                src={activeGalleryItem.image}
                alt={activeGalleryItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain bg-[#151011]"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-accent">
                  {activeGalleryItem.category} · {lightboxIndex + 1} of{" "}
                  {beforeAfter.gallery.length}
                </p>
                <h4 className="font-display text-2xl font-semibold text-ink mt-1">
                  {activeGalleryItem.title}
                </h4>
                <p className="text-sm sm:text-base text-muted mt-1">
                  {activeGalleryItem.caption}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrevGallery}
                  aria-label="Previous gallery image"
                  className="w-10 h-10 rounded-full bg-surface text-ink flex items-center justify-center hover:bg-accent hover:text-accentInk transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNextGallery}
                  aria-label="Next gallery image"
                  className="w-10 h-10 rounded-full bg-surface text-ink flex items-center justify-center hover:bg-accent hover:text-accentInk transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
