"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Camera, MapPin } from "lucide-react";
import type { GalleryItem } from "@/site.config";

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onEnquire: (item: GalleryItem) => void;
}

export function LightboxModal({
  item,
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
        className="relative grid max-h-[92vh] w-full max-w-6xl grid-cols-1 overflow-y-auto border border-white/15 bg-[#0e1016] text-[#f4f2ee] lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center border border-white/20 bg-black/70 text-white transition-colors hover:border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
        >
          <X className="h-4 w-4" />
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
            className="absolute left-3 top-1/2 -translate-y-1/2 border border-white/20 bg-black/60 p-2.5 text-white transition-colors hover:bg-black"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 -translate-y-1/2 border border-white/20 bg-black/60 p-2.5 text-white transition-colors hover:bg-black"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Plate Metadata Sidebar */}
        <div className="flex flex-col justify-between border-t border-white/10 p-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-indigo-300">
              {item.category} · {item.year}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-white">
              {item.title}
            </h3>

            <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-white/70">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              <span>{item.location}</span>
            </p>

            <p className="mt-5 text-sm leading-relaxed text-white/80">
              {item.caption}
            </p>

            {/* Technical EXIF Table */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                <Camera className="h-3.5 w-3.5 text-indigo-400" />
                <span>Technical Plate EXIF</span>
              </p>
              <dl className="space-y-2.5 font-mono text-xs">
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-white/50">CAMERA</dt>
                  <dd className="text-right text-white">{item.exif.camera}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-white/50">OPTIC</dt>
                  <dd className="text-right text-white">{item.exif.lens}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-white/50">EXPOSURE</dt>
                  <dd className="text-right text-white">{item.exif.settings}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/50">MEDIUM</dt>
                  <dd className="text-right text-amber-300">{item.exif.stock}</dd>
                </div>
              </dl>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onEnquire(item)}
            className="mt-8 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-amber-500 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-95"
          >
            Enquire Similar Commission
          </button>
        </div>
      </div>
    </div>
  );
}
