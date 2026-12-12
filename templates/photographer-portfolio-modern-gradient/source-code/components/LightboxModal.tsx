"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Camera, MapPin } from "lucide-react";
import type { GalleryItem } from "@/site.config";

interface LightboxModalProps {
  item: GalleryItem | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onEnquire: (item: GalleryItem) => void;
}

export function LightboxModal({
  item,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
  onEnquire,
}: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} archival plate view`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-6xl grid-cols-1 overflow-y-auto rounded-3xl border border-white/15 bg-[#0e1016] text-[#f4f2ee] shadow-2xl lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Image Stage */}
        <div className="relative flex min-h-[320px] items-center justify-center bg-black p-4 sm:min-h-[480px] lg:col-span-8 lg:min-h-[600px]">
          <div className="relative h-[55vh] w-full lg:h-[75vh]">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/65 p-3 text-white transition hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/65 p-3 text-white transition hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Metadata Sidebar */}
        <div className="flex flex-col justify-between border-t border-white/10 p-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-8">
          <div>
            <div className="flex items-center justify-between gap-2 pr-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#818CF8]">
                {item.category} · {item.year}
              </p>
              <p className="text-xs font-medium text-white/60">
                {currentIndex + 1} / {totalCount}
              </p>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white">
              {item.title}
            </h3>

            <p className="mt-2 flex items-center gap-1.5 text-sm text-white/75">
              <MapPin className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
              <span>{item.location}</span>
            </p>

            <p className="mt-5 text-base leading-relaxed text-white/80">
              {item.caption}
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                <Camera className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                <span>Camera & Medium</span>
              </p>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-white/55">Camera</dt>
                  <dd className="text-right font-medium text-white">
                    {item.details.camera}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-white/55">Optic</dt>
                  <dd className="text-right font-medium text-white">
                    {item.details.lens}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-white/55">Exposure</dt>
                  <dd className="text-right font-medium text-white">
                    {item.details.exposure}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/55">Medium</dt>
                  <dd className="text-right font-medium text-[#A5B4FC]">
                    {item.details.medium}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onEnquire(item)}
            className="mt-8 w-full rounded-full bg-[#818CF8] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0B0E] transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Enquire Similar Commission
          </button>
        </div>
      </div>
    </div>
  );
}
