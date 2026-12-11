"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/site.config";

export function StoryChapters() {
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

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-b border-hairline bg-surface/45"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Storytelling Narrative Rail */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
                {story.sectionCode}
              </p>
              <h2
                id="story-heading"
                className="mt-4 font-display text-3xl font-normal leading-tight text-ink sm:text-4xl"
              >
                {story.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">
                {story.intro}
              </p>

              {/* Chapter Progress Switcher */}
              <div
                role="tablist"
                aria-label="Heritage story chapters"
                className="mt-8 border-t border-hairline pt-6"
              >
                <div className="flex flex-col gap-2">
                  {story.chapters.map((chapter, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={chapter.index}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => jumpToChapter(idx)}
                        className={`flex items-baseline justify-between border-l-2 px-4 py-2.5 text-left transition-colors ${
                          isActive
                            ? "border-sindoor bg-card text-ink"
                            : "border-hairline text-muted hover:border-brass hover:text-ink"
                        }`}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-xs text-brass">
                            {chapter.index}
                          </span>
                          <span className="font-display text-lg">
                            {chapter.label}
                          </span>
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest">
                          {isActive ? "Active" : "Read"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <blockquote className="mt-8 border-l-2 border-indigo pl-5">
                <p className="font-display text-lg italic leading-relaxed text-ink">
                  &ldquo;{story.quote}&rdquo;
                </p>
                <footer className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  — {story.quoteAuthor}
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Scrolling Vignette Plates */}
          <div className="flex flex-col gap-12 lg:col-span-7">
            {story.chapters.map((chapter, idx) => (
              <article
                key={chapter.index}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                data-chapter-idx={idx}
                className="border border-hairline bg-card"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-hairline bg-surface">
                  <Image
                    src={chapter.image}
                    alt={chapter.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-brass">
                      Chapter {chapter.index} · {chapter.label}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-normal text-ink sm:text-[1.7rem]">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {chapter.body}
                  </p>
                  <p className="mt-5 border-t border-hairline pt-4 font-mono text-xs text-indigo">
                    {chapter.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
