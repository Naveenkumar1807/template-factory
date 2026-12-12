"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function StorySection() {
  const { story } = siteConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-chapter-idx"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToChapter = (idx: number) => {
    setActiveIndex(idx);
    chapterRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const activeChapter = story.chapters[activeIndex] ?? story.chapters[0];

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-y border-hairline bg-surface/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="story-heading"
              className="font-display text-3xl font-normal leading-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              {story.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {story.intro}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Editorial Visual & Host Quote (Desktop) */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl bg-card shadow-sm">
                <Image
                  key={activeChapter.image}
                  src={activeChapter.image}
                  alt={activeChapter.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-opacity duration-500"
                />
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-4 px-1">
                <span className="text-sm font-semibold text-indigo">
                  {activeChapter.index} — {activeChapter.label}
                </span>
                <span className="text-sm text-muted">
                  {activeIndex + 1} of {story.chapters.length}
                </span>
              </div>

              <blockquote className="mt-7 border-l-2 border-indigo pl-5">
                <p className="font-display text-xl italic leading-relaxed text-ink">
                  &ldquo;{story.quote}&rdquo;
                </p>
                <footer className="mt-2 text-sm font-medium text-muted">
                  {story.quoteAuthor}
                </footer>
              </blockquote>
            </div>
          </div>

          {/* 4 Numbered Story Chapters */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {story.chapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={chapter.index}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  data-chapter-idx={idx}
                  onClick={() => jumpToChapter(idx)}
                  className={`cursor-pointer rounded-3xl border p-6 transition-all duration-300 sm:p-8 ${
                    isActive
                      ? "border-indigo bg-card shadow-md"
                      : "border-hairline bg-card/65 hover:border-indigo/50 hover:bg-card"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold tabular-nums ${
                          isActive
                            ? "bg-indigo text-white"
                            : "bg-surface text-ink"
                        }`}
                      >
                        {chapter.index}
                      </span>
                      <span className="text-sm font-semibold text-indigo">
                        {chapter.label}
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-normal text-ink">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {chapter.body}
                  </p>
                  <p className="mt-4 border-t border-hairline/80 pt-4 text-sm font-medium text-ink">
                    {chapter.detail}
                  </p>

                  {/* Mobile inline photo preview per chapter */}
                  <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface lg:hidden">
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
