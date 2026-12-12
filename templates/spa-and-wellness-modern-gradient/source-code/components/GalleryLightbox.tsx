"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function GalleryLightbox() {
  const { gallery } = siteConfig;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openFrame = (idx: number, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setSelectedIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + gallery.frames.length) % gallery.frames.length
    );
  }, [gallery.frames.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % gallery.frames.length
    );
  }, [gallery.frames.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeFrame =
    selectedIndex !== null ? gallery.frames[selectedIndex] ?? null : null;

  const spanClasses: Record<
    (typeof gallery.frames)[number]["span"],
    string
  > = {
    lead: "md:col-span-7 md:row-span-2 min-h-[300px] sm:min-h-[380px] lg:min-h-[500px]",
    tall: "md:col-span-5 md:row-span-2 min-h-[300px] sm:min-h-[380px] lg:min-h-[500px]",
    wide: "md:col-span-6 min-h-[260px] sm:min-h-[320px]",
    square: "md:col-span-3 min-h-[240px] sm:min-h-[280px]",
  };

  return (
    <section
      id="gallery"
      className="border-b hairline bg-[var(--color-surface)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                03 · {gallery.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-[3.5rem]">
                {gallery.title}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-[var(--color-muted)]">
              {gallery.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {gallery.frames.map((frame, idx) => (
            <button
              key={frame.id}
              type="button"
              onClick={(e) => openFrame(idx, e.currentTarget)}
              aria-label={`Open ${frame.title} in gallery lightbox`}
              className={`group relative overflow-hidden rounded-[2rem] bg-[var(--color-surface-alt)] text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${spanClasses[frame.span]}`}
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95"
              />
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="font-serif text-2xl font-normal leading-tight sm:text-[1.75rem]">
                  {frame.title}
                </p>
                <p className="mt-1 text-sm text-white/85">{frame.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeFrame && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Sanctuary gallery image: ${activeFrame.title}`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] bg-[#16110F] text-[#F7F0E8] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E99B87]">
                {selectedIndex + 1} / {gallery.frames.length} ·{" "}
                {activeFrame.title}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E99B87]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black/40 sm:aspect-[16/9]">
              <Image
                src={activeFrame.src}
                alt={activeFrame.alt}
                fill
                sizes="(max-width: 1200px) 100vw, 1024px"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <p className="text-sm leading-relaxed text-[#D7CCC4] sm:text-base">
                {activeFrame.caption}
              </p>
              <div className="flex shrink-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous gallery image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#E99B87] hover:text-[#E99B87] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E99B87]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next gallery image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#E99B87] hover:text-[#E99B87] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E99B87]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
