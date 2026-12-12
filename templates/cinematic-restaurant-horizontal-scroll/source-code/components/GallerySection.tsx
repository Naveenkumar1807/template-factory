"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function GallerySection() {
  const { gallery } = siteConfig;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const photos = gallery.photos;
  const activePhoto = selectedIdx !== null ? photos[selectedIdx] : null;

  useEffect(() => {
    if (selectedIdx === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIdx(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx, photos.length]);

  return (
    <section
      id="gallery"
      className="border-b border-line bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-ink">
                {gallery.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
                {gallery.heading}
              </h2>
            </div>
            <p className="text-sm text-muted">{gallery.subheading}</p>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {photos.map((photo, idx) => {
            const spanClass =
              idx === 0 || idx === 5
                ? "lg:col-span-6 aspect-[16/10]"
                : "lg:col-span-3 aspect-[4/3] sm:aspect-[4/5]";

            return (
              <Reveal
                key={photo.id}
                delayMs={idx * 50}
                className={spanClass}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`Open gallery image: ${photo.caption}`}
                  className="group relative h-full min-h-[240px] w-full overflow-hidden rounded-2xl bg-card text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                >
                  <Image
                    src={photo.image}
                    alt={photo.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/85 via-transparent to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B0A09]/70 text-[#F5F0E8] opacity-0 backdrop-blur-md transition group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                  <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ember">
                        {photo.category}
                      </p>
                      <p className="mt-0.5 font-display text-lg font-medium text-[#F5F0E8]">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && selectedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setSelectedIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-[#0B0A09]">
              <Image
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line bg-surface px-6 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-ink">
                  {activePhoto.category} · {selectedIdx + 1} / {photos.length}
                </p>
                <p className="font-display text-xl font-semibold text-ink">
                  {activePhoto.caption}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx(
                      (selectedIdx - 1 + photos.length) % photos.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition hover:border-ember"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((selectedIdx + 1) % photos.length)
                  }
                  aria-label="Next photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition hover:border-ember"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ember text-ember-contrast transition hover:bg-ember-hover"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
