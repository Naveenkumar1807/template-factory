"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Clock, Feather } from "lucide-react";
import { siteConfig } from "@/site.config";
import { accentStyles } from "@/lib/theme";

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
  const activeAccent = accentStyles(activeChapter.accent);

  return (
    <section id="practice" className="border-b border-border bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Narrative Rail */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-saffron">
                  {siteConfig.practiceStory.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                  {siteConfig.practiceStory.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {siteConfig.practiceStory.intro}
                </p>
              </div>

              {/* Sticky Chapter Progress Indicator */}
              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    Active Pillar
                  </span>
                  <span className={`font-mono text-sm font-semibold ${activeAccent.text}`}>
                    {activeChapter.number} / 0{chapters.length}
                  </span>
                </div>
                <p className="mt-2 font-display text-xl font-semibold text-ink">
                  {activeChapter.title}
                </p>
                <p className="mt-0.5 text-xs text-muted">{activeChapter.sanskrit}</p>

                <div className="mt-4 grid grid-cols-4 gap-2" aria-label="Practice chapter indicator">
                  {chapters.map((chapter, idx) => {
                    const styles = accentStyles(chapter.accent);
                    const isActive = idx === activeIndex;
                    return (
                      <a
                        key={chapter.id}
                        href={`#${chapter.id}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`block rounded-lg border px-2.5 py-2 text-center font-mono text-xs transition-all ${
                          isActive
                            ? `${styles.border} ${styles.softBg} font-semibold text-ink`
                            : "border-border bg-card text-muted hover:text-ink"
                        }`}
                      >
                        {chapter.number}
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* 75-min Class Arc */}
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
                  <Clock className="h-3.5 w-3.5 text-magenta" />
                  {siteConfig.practiceStory.stickyNoteTitle}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {siteConfig.practiceStory.stickyNoteSteps.map((step) => (
                    <li key={step.label} className="flex items-start gap-3 text-xs sm:text-sm">
                      <span className="shrink-0 rounded bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold text-ink">
                        {step.label}
                      </span>
                      <span className="text-muted">{step.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Scrolling Colourful Chapters */}
          <div className="space-y-10 lg:col-span-7">
            {chapters.map((chapter, idx) => {
              const styles = accentStyles(chapter.accent);
              return (
                <article
                  key={chapter.id}
                  id={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className={`h-2 w-full ${styles.bg}`} aria-hidden="true" />
                  <div className="grid grid-cols-1 md:grid-cols-12">
                    <div className="md:col-span-5 relative min-h-[260px] bg-surface">
                      <Image
                        src={chapter.image}
                        alt={chapter.imageAlt}
                        fill
                        className="object-cover"
                      />
                      <span
                        className={`absolute left-4 top-4 rounded-full ${styles.bg} px-3 py-1 font-mono text-xs font-semibold text-white shadow`}
                      >
                        {chapter.number} · {chapter.duration}
                      </span>
                    </div>

                    <div className="flex flex-col justify-between p-6 md:col-span-7 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`font-mono text-xs font-semibold ${styles.text}`}>
                            {chapter.sanskrit}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                            {chapter.intensity}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                          {chapter.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-ink/85">{chapter.subtitle}</p>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {chapter.description}
                        </p>

                        <ul className="mt-4 space-y-1.5 border-t border-border pt-4">
                          {chapter.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-ink/90">
                              <Feather className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${styles.text}`} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="mt-5 rounded-xl bg-surface px-3.5 py-2 font-mono text-[11px] text-muted">
                        {chapter.rhythmNote}
                      </p>
                    </div>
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
