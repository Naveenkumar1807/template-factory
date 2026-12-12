"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Clock, Feather } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function StickyPracticeStory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    chapterRefs.current.forEach((el, index) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        { rootMargin: "-30% 0px -45% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const chapters = siteConfig.practiceStory.chapters;
  const activeChapter = chapters[activeIndex] ?? chapters[0];

  return (
    <section id="practice" className="border-b border-border bg-canvas py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Narrative Rail */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-7">
              <Reveal>
                <p className="text-sm font-semibold text-saffron">
                  {siteConfig.practiceStory.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-[2.6rem]">
                  {siteConfig.practiceStory.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {siteConfig.practiceStory.intro}
                </p>
              </Reveal>

              {/* Active Chapter Tracker (Desktop) */}
              <div className="hidden rounded-3xl bg-surface p-6 lg:block">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted">Active Pillar</span>
                  <span className="text-sm font-semibold tabular-nums text-saffron">
                    {activeChapter.number} / 0{chapters.length}
                  </span>
                </div>
                <p className="mt-2 font-display text-xl font-semibold text-ink">
                  {activeChapter.title}
                </p>
                <p className="mt-0.5 text-sm text-muted">{activeChapter.sanskrit}</p>

                <div className="mt-5 grid grid-cols-4 gap-2" aria-label="Practice chapter navigation">
                  {chapters.map((chapter, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <a
                        key={chapter.id}
                        href={`#${chapter.id}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`block rounded-xl px-3 py-2 text-center text-sm font-semibold tabular-nums transition-all ${
                          isActive
                            ? "bg-saffron text-on-saffron shadow-sm"
                            : "bg-card text-muted hover:text-ink"
                        }`}
                      >
                        {chapter.number}
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* 75-min Class Arc */}
              <div className="rounded-3xl bg-surface p-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Clock className="h-4 w-4 text-saffron" />
                  {siteConfig.practiceStory.stickyNoteTitle}
                </p>
                <ul className="mt-4 space-y-3">
                  {siteConfig.practiceStory.stickyNoteSteps.map((step) => (
                    <li key={step.label} className="flex items-start gap-3 text-sm sm:text-base">
                      <span className="shrink-0 rounded-lg bg-card px-2.5 py-0.5 text-sm font-semibold tabular-nums text-saffron">
                        {step.label}
                      </span>
                      <span className="text-muted">{step.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Mobile Horizontal Snap Slider */}
          <div className="md:hidden">
            <div className="mb-3 flex items-center justify-between text-sm text-muted">
              <span>Swipe practice pillars</span>
              <span className="font-semibold text-saffron tabular-nums">
                {chapters.length} pillars
              </span>
            </div>
            <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
              {chapters.map((chapter) => (
                <article
                  key={`mobile-${chapter.id}`}
                  className="w-[86vw] max-w-sm shrink-0 snap-center overflow-hidden rounded-3xl bg-card shadow-sm"
                >
                  <div className="relative aspect-[16/10] w-full bg-surface">
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="86vw"
                      className="object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-saffron px-3.5 py-1 text-xs font-semibold tabular-nums text-on-saffron shadow">
                      {chapter.number} · {chapter.duration}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-saffron">{chapter.sanskrit}</span>
                      <span className="text-muted">{chapter.intensity}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted">
                      {chapter.description}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-border pt-4">
                      {chapter.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
                          <Feather className="mt-1 h-4 w-4 shrink-0 text-saffron" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Desktop & Tablet Scrolling Story Chapters */}
          <div className="hidden space-y-10 md:block lg:col-span-7">
            {chapters.map((chapter, idx) => (
              <Reveal key={chapter.id} delayMs={idx * 60}>
                <article
                  id={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  className="group overflow-hidden rounded-3xl bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12">
                    <div className="relative min-h-[300px] bg-surface md:col-span-5">
                      <Image
                        src={chapter.image}
                        alt={chapter.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 45vw, 320px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-saffron px-3.5 py-1 text-xs font-semibold tabular-nums text-on-saffron shadow">
                        {chapter.number} · {chapter.duration}
                      </span>
                    </div>

                    <div className="flex flex-col justify-between p-7 sm:p-8 md:col-span-7">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="font-semibold text-saffron">{chapter.sanskrit}</span>
                          <span className="text-muted">{chapter.intensity}</span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                          {chapter.title}
                        </h3>
                        <p className="mt-1.5 text-base font-medium text-ink/85">{chapter.subtitle}</p>
                        <p className="mt-3 text-base leading-relaxed text-muted">
                          {chapter.description}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-border pt-4">
                          {chapter.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
                              <Feather className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="mt-5 rounded-xl bg-surface px-4 py-2.5 text-sm text-muted">
                        {chapter.rhythmNote}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
