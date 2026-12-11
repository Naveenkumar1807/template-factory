"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { siteConfig, type GalleryCategory, type GalleryItem } from "@/site.config";
import { LightboxModal } from "@/components/LightboxModal";

const aspectClassMap: Record<GalleryItem["aspect"], string> = {
  "3/4": "aspect-[3/4]",
  "4/3": "aspect-[4/3]",
  "2/3": "aspect-[2/3]",
  "16/9": "aspect-[16/9]",
  "1/1": "aspect-square",
};

interface MasonryGalleryProps {
  onSelectShootCategory: (category: string) => void;
}

export function MasonryGallery({ onSelectShootCategory }: MasonryGalleryProps) {
  const { gallerySection } = siteConfig;
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return gallerySection.items;
    return gallerySection.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, gallerySection.items]);

  const activeIndex = filteredItems.findIndex((item) => item.id === lightboxId);
  const activeItem = activeIndex >= 0 ? filteredItems[activeIndex] : null;

  const handlePrev = () => {
    if (filteredItems.length === 0 || activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxId(filteredItems[prevIdx].id);
  };

  const handleNext = () => {
    if (filteredItems.length === 0 || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % filteredItems.length;
    setLightboxId(filteredItems[nextIdx].id);
  };

  const handleEnquireFromLightbox = (item: GalleryItem) => {
    setLightboxId(null);
    onSelectShootCategory(item.category);
    const el = document.getElementById("booking");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="archive" className="border-b border-gallery-border py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Header + Category Filter */}
        <div className="grid grid-cols-1 gap-6 border-b border-gallery-border pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-amber">
              {gallerySection.indexLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-gallery-text sm:text-5xl">
              {gallerySection.heading}
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-gallery-muted sm:text-base">
              {gallerySection.subheading}
            </p>
            <div
              role="tablist"
              aria-label="Filter gallery by discipline"
              className="mt-5 flex flex-wrap gap-2"
            >
              {gallerySection.categories.map((cat) => {
                const count =
                  cat === "All"
                    ? gallerySection.items.length
                    : gallerySection.items.filter((i) => i.category === cat).length;
                const isActive = activeCategory === cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo ${
                      isActive
                        ? "bg-gradient-to-r from-gallery-indigo to-gallery-amber text-white"
                        : "border border-gallery-border bg-gallery-surface text-gallery-muted hover:border-gallery-indigo hover:text-gallery-text"
                    }`}
                  >
                    {cat} <span className="opacity-70">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* True CSS Multi-Column Masonry Grid */}
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="group break-inside-avoid border border-gallery-border bg-gallery-surface p-2.5 transition-colors hover:border-gallery-indigo"
            >
              <button
                type="button"
                onClick={() => setLightboxId(item.id)}
                className="relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
                aria-label={`Open ${item.title} in lightbox`}
              >
                <div className={`relative w-full overflow-hidden bg-gallery-elevated ${aspectClassMap[item.aspect]}`}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  {/* Hover Darkroom Gradient Overlay */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/85 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300">
                        PLATE {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center border border-white/30 bg-black/50 text-white">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-indigo-200">
                        {item.exif.camera} · {item.exif.settings}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Swiss Caption Strip */}
                <div className="flex items-baseline justify-between gap-3 pt-3">
                  <div>
                    <h3 className="font-display text-base font-semibold leading-snug text-gallery-text">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-gallery-muted">
                      {item.location}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-gallery-indigo">
                    {item.category}
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      <LightboxModal
        item={activeItem}
        onClose={() => setLightboxId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        onEnquire={handleEnquireFromLightbox}
      />
    </section>
  );
}
