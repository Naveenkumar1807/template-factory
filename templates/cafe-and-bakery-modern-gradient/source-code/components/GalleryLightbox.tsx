"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Instagram,
  X,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function GalleryLightbox() {
  const { eyebrow, title, subtitle, ctaLabel, posts } =
    siteConfig.gallerySection;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + posts.length) % posts.length,
    );
  }, [posts.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % posts.length));
  }, [posts.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? posts[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="border-t border-border/70 bg-surface/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-jaggery">{eyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {subtitle}
              </p>
            </div>

            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-jaggery md:self-auto"
            >
              <Instagram className="h-4 w-4 text-jaggery" aria-hidden="true" />
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Asymmetric Rounded Photo Bento */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {posts.map((post, idx) => {
            const spanClass =
              idx === 0
                ? "sm:col-span-2 lg:col-span-5 lg:row-span-2 min-h-[340px] lg:min-h-[480px]"
                : idx === 1
                  ? "lg:col-span-4 min-h-[230px]"
                  : idx === 2
                    ? "lg:col-span-3 min-h-[230px]"
                    : idx === 3
                      ? "lg:col-span-3 min-h-[230px]"
                      : "lg:col-span-4 min-h-[230px]";

            return (
              <button
                key={post.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open ${post.tag} photograph in lightbox`}
                className={`group relative overflow-hidden rounded-[2rem] bg-surface text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery ${spanClass}`}
              >
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>

                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                      {post.tag}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90">
                      <Heart className="h-3.5 w-3.5 fill-white/80" aria-hidden="true" />
                      {post.likes}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-white/95 sm:text-base">
                    {post.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePhoto.tag} photo viewer`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] bg-card shadow-2xl"
          >
            <div className="relative h-[55vh] max-h-[540px] w-full bg-[#120C09]">
              <Image
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-jaggery">
                  {activePhoto.tag} · {activeIndex + 1} of {posts.length}
                </p>
                <p className="mt-1 text-base text-ink">{activePhoto.caption}</p>
              </div>
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink hover:border-jaggery"
              >
                <Instagram className="h-4 w-4 text-jaggery" aria-hidden="true" />
                <span>View on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
