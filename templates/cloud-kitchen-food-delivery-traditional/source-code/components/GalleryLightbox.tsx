"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Plus, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useCart } from "./CartContext";
import { useToast } from "./Toast";
import { Reveal } from "./Reveal";

export function GalleryLightbox() {
  const { addItem, openDrawer } = useCart();
  const { showToast } = useToast();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = siteConfig.gallerySection.items;
  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const linkedDish = activeItem?.dishId
    ? siteConfig.dishes.find((d) => d.id === activeItem.dishId)
    : undefined;

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  return (
    <section
      id="gallery"
      className="border-b border-hairline bg-surface/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-hairline pb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-crimson">
                {siteConfig.gallerySection.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.gallerySection.title}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted md:text-right">
              {siteConfig.gallerySection.description}
            </p>
          </div>
        </Reveal>

        {/* Editorial Large Rounded Photography Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const isFeature = idx === 0 || idx === 5;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl bg-card text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                  isFeature
                    ? "sm:col-span-2 aspect-[16/10]"
                    : "aspect-[4/3]"
                }`}
                aria-label={`Open photo lightbox for ${item.title}`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes={
                    isFeature
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 1024px) 50vw, 25vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#130F0D]/85 via-[#130F0D]/20 to-transparent opacity-80 transition group-hover:opacity-95"
                />
                <span className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-200">
                    {item.category}
                  </span>
                  <p className="mt-1 font-display text-lg font-bold leading-snug sm:text-xl">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery lightbox"
            className="fixed inset-0 cursor-default"
          />

          <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl bg-card text-ink shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-surface">
              <Image
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-crimson">
                  {activeItem.category} · {activeIndex + 1} of {items.length}
                </p>
                <h3
                  id="lightbox-title"
                  className="mt-1 font-display text-2xl font-bold text-ink"
                >
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 text-base text-muted">
                  {activeItem.caption}
                </p>
              </div>

              {linkedDish && (
                <button
                  type="button"
                  onClick={() => {
                    addItem(linkedDish);
                    showToast(`Added ${linkedDish.name} to basket`);
                    setActiveIndex(null);
                    openDrawer();
                  }}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-crimson px-5 py-3 text-sm font-semibold text-white transition hover:bg-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    Add Dish · {siteConfig.cart.currencySymbol}
                    {linkedDish.price}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
