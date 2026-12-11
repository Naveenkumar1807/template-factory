"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MoveHorizontal, Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";

export function BeforeAfterBay() {
  const { beforeAfter } = siteConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);

  const currentCase = beforeAfter.cases[activeIndex] ?? beforeAfter.cases[0];

  return (
    <section
      id="transformations"
      className="border-b border-line bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-coral">
              {beforeAfter.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {beforeAfter.heading}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted sm:text-base lg:col-span-5">
            {beforeAfter.subheading}
          </p>
        </div>

        {/* Case Switcher Pills */}
        <div className="mt-8 flex flex-wrap gap-3">
          {beforeAfter.cases.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setSliderPos(50);
                }}
                className={`rounded-2xl border px-4 py-2.5 text-left transition-all ${
                  isActive
                    ? "border-cobalt bg-cobalt text-white shadow-md shadow-cobalt/20"
                    : "border-line bg-card text-ink hover:border-cobalt/50"
                }`}
              >
                <span className="block text-[11px] font-medium opacity-80">
                  {item.vehicleLabel}
                </span>
                <span className="font-display text-sm font-semibold">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Split Interactive Studio Card */}
        <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-card shadow-lg lg:grid-cols-12">
          {/* Interactive Comparison Viewport */}
          <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-[#12151C] lg:col-span-8">
            <Image
              src={currentCase.afterImage}
              alt={`${currentCase.title} — ${currentCase.afterLabel}`}
              width={1200}
              height={900}
              className="h-full w-full object-cover"
              draggable={false}
            />

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src={currentCase.beforeImage}
                alt={`${currentCase.title} — ${currentCase.beforeLabel}`}
                width={1200}
                height={900}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>

            <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {currentCase.beforeLabel}
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#12151C] backdrop-blur-md">
              {currentCase.afterLabel}
            </span>

            {/* Divider Line & Circular Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/90 shadow-md"
              style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#12151C] shadow-xl ring-4 ring-black/15">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>

            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label={`Compare before and after photos for ${currentCase.title}`}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          {/* Right Spec Panel */}
          <div className="flex flex-col justify-between border-t border-line p-6 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-aqua/15 px-3 py-1 text-xs font-semibold text-aqua">
                <Sparkles className="h-3.5 w-3.5" />
                {currentCase.packageUsed}
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                {currentCase.title}
              </h3>

              <p className="mt-1 font-mono text-xs text-muted">
                {currentCase.turnaround}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {currentCase.summary}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-3 gap-2.5 border-t border-line pt-5">
                {currentCase.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-surface p-3 text-center"
                  >
                    <p className="text-[11px] font-medium text-muted">
                      {m.label}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-ink">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted">
                Drag the slider left or right (or use arrow keys) to compare.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
