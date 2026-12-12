"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HorizontalStorySection() {
  const { horizontalStory } = siteConfig;
  const chapters = horizontalStory.chapters;

  const outerRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const [isDesktopSticky, setIsDesktopSticky] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const checkMode = () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const wide = window.innerWidth >= 1024;
      setIsDesktopSticky(wide && !reduced);
    };

    checkMode();
    window.addEventListener("resize", checkMode);
    return () => window.removeEventListener("resize", checkMode);
  }, []);

  useEffect(() => {
    if (!isDesktopSticky) {
      setTranslateX(0);
      return;
    }

    let rafId = 0;

    const updateScroll = () => {
      const outer = outerRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!outer || !viewport || !track) return;

      const rect = outer.getBoundingClientRect();
      const scrollableDistance = Math.max(1, outer.offsetHeight - window.innerHeight);
      const rawProgress = Math.min(1, Math.max(0, -rect.top / scrollableDistance));

      const maxHorizontal = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setProgress(rawProgress);
      setTranslateX(rawProgress * maxHorizontal);

      const index = Math.min(
        chapters.length - 1,
        Math.round(rawProgress * (chapters.length - 1))
      );
      setActiveIndex(index);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [isDesktopSticky, chapters.length]);

  const jumpToChapter = (index: number) => {
    const clamped = Math.max(0, Math.min(chapters.length - 1, index));
    setActiveIndex(clamped);

    if (isDesktopSticky && outerRef.current) {
      const outerTop =
        outerRef.current.getBoundingClientRect().top + window.scrollY;
      const scrollableDistance = Math.max(
        0,
        outerRef.current.offsetHeight - window.innerHeight
      );
      const ratio = chapters.length > 1 ? clamped / (chapters.length - 1) : 0;
      window.scrollTo({
        top: outerTop + ratio * scrollableDistance,
        behavior: "smooth",
      });
      return;
    }

    const card = cardRefs.current[clamped];
    if (card) {
      card.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  };

  return (
    <section
      id="chapters"
      ref={outerRef}
      aria-label={horizontalStory.heading}
      className={`relative border-b border-line bg-canvas ${
        isDesktopSticky ? "lg:h-[260vh]" : "py-24 lg:py-32"
      }`}
    >
      <div
        ref={viewportRef}
        className={
          isDesktopSticky
            ? "sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden py-8"
            : ""
        }
      >
        {/* Header + Controls */}
        <div className="mx-auto mb-8 w-full max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-ink">
                {horizontalStory.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-5xl">
                {horizontalStory.heading}
              </h2>
              <p className="mt-3 text-base text-muted sm:text-lg">
                {horizontalStory.subheading}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Tasting chapters"
                className="flex items-center gap-1.5 rounded-full border border-line bg-surface p-1"
              >
                {chapters.map((chapter, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={chapter.number}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => jumpToChapter(idx)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                        active
                          ? "bg-ember text-ember-contrast"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {chapter.number}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpToChapter(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous tasting chapter"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-ember disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToChapter(activeIndex + 1)}
                  disabled={activeIndex === chapters.length - 1}
                  aria-label="Next tasting chapter"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-ember disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Progress Rail */}
          <div className="mt-6 h-0.5 w-full overflow-hidden rounded-full bg-line">
            <div
              className="h-full bg-ember transition-transform duration-150 ease-out"
              style={{
                width: `${
                  isDesktopSticky
                    ? Math.max(8, progress * 100)
                    : ((activeIndex + 1) / chapters.length) * 100
                }%`,
              }}
            />
          </div>
        </div>

        {/* Horizontal Chapter Track */}
        <div
          className={
            isDesktopSticky
              ? "overflow-hidden"
              : "no-scrollbar overflow-x-auto snap-x snap-mandatory"
          }
        >
          <div
            ref={trackRef}
            style={
              isDesktopSticky
                ? { transform: `translate3d(-${translateX}px, 0, 0)` }
                : undefined
            }
            className="flex flex-nowrap items-stretch gap-5 px-4 transition-transform duration-75 ease-out sm:gap-8 sm:px-8 lg:px-16"
          >
            {chapters.map((chapter, idx) => (
              <article
                key={chapter.number}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="group relative flex w-[88vw] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-lg sm:w-[76vw] lg:w-[66vw]"
              >
                <div className="relative aspect-[16/9] max-h-[44vh] w-full overflow-hidden bg-[#0B0A09]">
                  <Image
                    src={chapter.image}
                    alt={chapter.imageAlt}
                    fill
                    sizes="(max-width: 768px) 88vw, 66vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/85 via-[#0B0A09]/20 to-transparent"
                  />
                  <div className="absolute inset-x-5 top-5 flex items-center justify-between sm:inset-x-8 sm:top-6">
                    <span className="font-display text-5xl font-semibold leading-none text-[#F5F0E8]/90 sm:text-7xl">
                      {chapter.number}
                    </span>
                    <span className="rounded-full border border-[#F5F0E8]/25 bg-[#0B0A09]/75 px-3.5 py-1.5 text-xs font-semibold text-[#F5F0E8] backdrop-blur-md">
                      {chapter.temperature}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:flex-row sm:items-end sm:p-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-ink">
                      Chapter {chapter.number} · {chapter.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-semibold text-ink sm:text-5xl">
                      {chapter.title}
                    </h3>
                  </div>
                  <div className="max-w-md space-y-2 text-base leading-relaxed text-muted">
                    <p className="text-ink">{chapter.line1}</p>
                    <p>{chapter.line2}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
