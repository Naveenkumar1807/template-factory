"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import Reveal from "./Reveal";

export default function GalleryLightbox() {
  const { gallerySection } = siteConfig;
  const items = gallerySection.items;

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerIndex = useRef<number | null>(null);

  const openModal = (index: number) => {
    lastTriggerIndex.current = index;
    setActiveIndex(index);
  };

  const closeModal = useCallback(() => {
    setActiveIndex(null);
    const idx = lastTriggerIndex.current;
    if (idx !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[idx]?.focus();
      });
    }
  }, []);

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

    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section id="gallery" className="bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 grid grid-cols-1 gap-4 lg:mb-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {gallerySection.title}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-6">
              {gallerySection.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Asymmetric Swiss Gallery Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {items.map((item, idx) => {
            const colSpan =
              idx === 0
                ? "md:col-span-7 md:row-span-2"
                : idx === 1
                ? "md:col-span-5"
                : idx === 2
                ? "md:col-span-5"
                : "md:col-span-6";

            const aspectClass =
              idx === 0
                ? "aspect-[4/3] md:aspect-auto md:min-h-[480px] md:h-full"
                : "aspect-[16/10]";

            return (
              <Reveal key={item.id} delayMs={idx * 55} className={colSpan}>
                <button
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => openModal(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className={`group relative block w-full overflow-hidden rounded-3xl bg-card text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${aspectClass}`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes={
                      idx === 0
                        ? "(max-width: 768px) 100vw, 58vw"
                        : "(max-width: 768px) 100vw, 45vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors group-hover:bg-accent">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox Dialog */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-card text-ink shadow-2xl">
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {activeItem.category}
                </p>
                <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-medium tabular-nums text-muted">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Close gallery lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#120D0B]">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous gallery image"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next gallery image"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <p className="text-base text-muted">{activeItem.caption}</p>
              <span className="shrink-0 text-xs text-muted">
                Use arrow keys or Esc
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
