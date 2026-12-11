"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Flame, Clock } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ACCENT_STYLES } from "@/lib/theme";

interface DisciplinesSectionProps {
  onSelectDiscipline: (disciplineId: string) => void;
}

export function DisciplinesSection({ onSelectDiscipline }: DisciplinesSectionProps) {
  const { disciplines } = siteConfig;
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = document.getElementById("disciplines");
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const clamped = Math.max(-80, Math.min(80, rect.top * 0.08));
        setOffset(clamped);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="disciplines" className="border-b border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
              {disciplines.sectionIndex} / TRAINING SYSTEMS
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl">
              {disciplines.heading}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted lg:col-span-5">
            {disciplines.subheading}
          </p>
        </div>

        {/* Asymmetric 5/7 Swiss Split: Parallax Turf Showcase + Staggered Discipline Strips */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -left-2 -top-2 h-full w-full bg-cobalt"
                  style={{ transform: `translate3d(0, ${Math.round(offset * 0.35)}px, 0)` }}
                />
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden border border-ink bg-card"
                  style={{ transform: `translate3d(0, ${Math.round(offset * -0.25)}px, 0)` }}
                >
                  <Image
                    src={disciplines.zoneImage}
                    alt={disciplines.zoneImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-4 border-l-4 border-cobalt bg-card px-4 py-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                  {disciplines.zoneCaption}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            {disciplines.items.map((item, index) => {
              const accent = ACCENT_STYLES[item.accent];
              const isShifted = index % 2 === 1;
              return (
                <article
                  key={item.id}
                  className={`border border-border bg-card transition-colors hover:border-ink ${
                    isShifted ? "lg:ml-8" : "lg:mr-8"
                  }`}
                >
                  <div className={`h-2 w-full ${accent.bg}`} />
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${accent.bg} ${accent.textOnBg}`}
                        >
                          {item.code}
                        </span>
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-muted">
                          {item.shortTag}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 font-mono text-xs text-muted">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {item.durationMins}m
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Flame className="h-3.5 w-3.5 text-vermilion" />
                          {item.kcalRange}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      {item.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                      <div className="flex flex-wrap gap-2">
                        {item.equipment.map((eq) => (
                          <span
                            key={eq}
                            className="border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink"
                          >
                            {eq}
                          </span>
                        ))}
                      </div>

                      <a
                        href="#timetable"
                        onClick={() => onSelectDiscipline(item.id)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:text-vermilion"
                      >
                        <span>Filter Timetable</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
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
