"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowLeftRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface BeforeAfterGalleryProps {
  onSelectRitual: (ritualName: string) => void;
}

export function BeforeAfterGallery({ onSelectRitual }: BeforeAfterGalleryProps) {
  const { beforeAfter } = siteConfig;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [splitPercent, setSplitPercent] = useState(52);

  const activeCase = beforeAfter.cases[selectedIndex] ?? beforeAfter.cases[0];

  const handleBookSimilar = () => {
    onSelectRitual(activeCase.title);
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="transformations"
      aria-labelledby="transformations-title"
      className="border-b border-border bg-surface/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        <Reveal>
          <div className="flex items-center gap-4 mb-5">
            <span className="font-mono text-xs tracking-[0.2em] text-accent">
              {beforeAfter.sectionIndex}
            </span>
            <span className="h-[1px] w-10 bg-border" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
              {beforeAfter.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-8 border-b border-border">
            <div className="lg:col-span-6">
              <h2
                id="transformations-title"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-ink"
              >
                {beforeAfter.title}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {beforeAfter.subtitle}
              </p>
            </div>
          </div>

          {/* Lookbook Selector + Interactive Split Plate */}
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 7 cols: Interactive Before/After Slider */}
            <div className="lg:col-span-7">
              <div className="border border-border bg-card p-3 sm:p-4">
                <div className="relative w-full aspect-[10/7] overflow-hidden select-none bg-surface">
                  {/* After Image (Full background) */}
                  <Image
                    src={activeCase.afterImage}
                    alt={activeCase.afterAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                    draggable={false}
                  />

                  {/* Before Image (Clipped by splitPercent) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                  >
                    <Image
                      src={activeCase.beforeImage}
                      alt={activeCase.beforeAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                      draggable={false}
                    />
                  </div>

                  {/* Brass Divider Line */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 w-[2px] bg-secondary pointer-events-none"
                    style={{ left: `${splitPercent}%` }}
                  >
                    <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card border-2 border-secondary text-ink flex items-center justify-center shadow-md">
                      <ArrowLeftRight className="w-4 h-4 text-accent" />
                    </div>
                  </div>

                  {/* Corner Plate Labels */}
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-canvas/90 border border-border font-mono text-[10px] uppercase tracking-[0.14em] text-ink pointer-events-none">
                    {activeCase.beforeLabel}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-accent text-accentInk font-mono text-[10px] uppercase tracking-[0.14em] pointer-events-none">
                    {activeCase.afterLabel}
                  </span>

                  {/* Invisible full-area accessible range input for pointer & keyboard */}
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={splitPercent}
                    onChange={(e) => setSplitPercent(Number(e.target.value))}
                    aria-label={`Before and after comparison slider for ${activeCase.title}`}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                  />
                </div>

                {/* Keyboard-visible scrub bar */}
                <div className="pt-3 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.14em] text-muted">
                  <span>{activeCase.beforeLabel}</span>
                  <span className="text-ink">
                    Drag or use arrow keys ({splitPercent}%)
                  </span>
                  <span>{activeCase.afterLabel}</span>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Editorial Case Sheet & Plate Switcher */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {/* Plate Switcher */}
              <div className="grid grid-cols-2 gap-2.5">
                {beforeAfter.cases.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedIndex(idx);
                        setSplitPercent(52);
                      }}
                      className={`text-left p-3 border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        active
                          ? "border-accent bg-card"
                          : "border-border bg-canvas/60 hover:border-ink/40"
                      }`}
                    >
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                        Plate 0{idx + 1}
                      </span>
                      <span className="mt-1 block font-display text-sm font-semibold text-ink line-clamp-2">
                        {item.category}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Case Notes */}
              <div className="border border-border bg-card p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span>{activeCase.category}</span>
                  <span>{activeCase.duration}</span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-ink leading-snug">
                  {activeCase.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted">
                  {activeCase.notes}
                </p>

                <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Lead Artisan
                    </p>
                    <p className="font-display text-base font-medium text-ink">
                      {activeCase.stylistName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleBookSimilar}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-accent text-accentInk font-mono text-[11px] uppercase tracking-[0.14em] hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>Book This Ritual</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
