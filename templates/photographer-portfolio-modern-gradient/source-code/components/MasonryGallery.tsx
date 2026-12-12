"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { siteConfig, type GalleryCategory, type GalleryItem } from "@/site.config";
import { LightboxModal } from "@/components/LightboxModal";
import { Reveal } from "@/components/Reveal";

const aspectClassMap: Record<GalleryItem["aspect"], string> = {
  "3/4": "aspect-[3/4]",
  "4/3": "aspect-[4/3]",
  "2/3": "aspect-[2/3]",
  "16/9": "aspect-[16/9]",
  "1/1": "aspect-square",
};

interface MasonryGalleryProps {
  activeCategory: GalleryCategory;
  onCategoryChange: (category: GalleryCategory) => void;
  onSelectShootCategory: (category: string) => void;
}

export function MasonryGallery({
  activeCategory,
  onCategoryChange,
  onSelectShootCategory,
}: MasonryGalleryProps) {
  const { gallerySection } = siteConfig;
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return gallerySection.items;
    return gallerySection.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, gallerySection.items]);

  const activeIndex = filteredItems.findIndex((item) => item.id === lightboxId);
  const activeItem = activeIndex >= 0 ? filteredItems[activeIndex] : null;

  const handlePrev = () => {
    if (filteredItems.length === 0 || activeIndex < 0) return;
    const prevIdx =
      (activeIndex - 1 + filteredItems.length) % filteredItems.length;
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
    <section id="archive" className="py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-gallery-border pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold tracking-tight text-gallery-text sm:text-5xl">
                {gallerySection.heading}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-gallery-muted sm:text-lg">
                {gallerySection.subheading}
              </p>

              <div
                role="tablist"
                aria-label="Filter gallery by discipline"
                className="mt-6 flex flex-wrap gap-2"
              >
                {gallerySection.categories.map((cat) => {
                  const count =
                    cat === "All"
                      ? gallerySection.items.length
                      : gallerySection.items.filter((i) => i.category === cat)
                          .length;
                  const isActive = activeCategory === cat;

                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onCategoryChange(cat)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo ${
                        isActive
                          ? "indigo-btn shadow-md"
                          : "border border-gallery-border bg-gallery-surface text-gallery-muted hover:border-gallery-indigo hover:text-gallery-text"
                      }`}
                    >
                      {cat} <span className="opacity-75">({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* True CSS Multi-Column Masonry Grid */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group break-inside-avoid overflow-hidden rounded-3xl bg-gallery-surface/65 p-3 transition-transform duration-300 hover:-translate-y-1"
            >
              <button
                type="button"
                onClick={() => setLightboxId(item.id)}
                className="relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
                aria-label={`Open ${item.title} in lightbox`}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-2xl bg-gallery-elevated ${aspectClassMap[item.aspect]}`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/80 via-black/15 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <div className="flex items-center justify-end">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-md">
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-white/90">
                        {item.details.medium}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-3 px-1.5 pt-3.5 pb-1">
                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug text-gallery-text">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-gallery-muted">
                      {item.location}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-gallery-indigo">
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
        currentIndex={activeIndex}
        totalCount={filteredItems.length}
        onClose={() => setLightboxId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        onEnquire={handleEnquireFromLightbox}
      />
    </section>
  );
}
