"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Square, Wind } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSlider() {
  const testimonials = siteConfig.testimonialsSection.testimonials;
  const presets = siteConfig.testimonialsSection.breathPresets;

  const [slideIdx, setSlideIdx] = useState(0);
  const [presetIdx, setPresetIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<"Inhale" | "Hold" | "Exhale">("Inhale");
  const [secondsLeft, setSecondsLeft] = useState<number>(presets[0].inhaleSec);

  const activeTestimonial = testimonials[slideIdx] ?? testimonials[0];
  const activePreset = presets[presetIdx];

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhase((currentPhase) => {
          if (currentPhase === "Inhale") {
            setSecondsLeft(activePreset.holdSec);
            return "Hold";
          }
          if (currentPhase === "Hold") {
            setSecondsLeft(activePreset.exhaleSec);
            return "Exhale";
          }
          setSecondsLeft(activePreset.inhaleSec);
          return "Inhale";
        });
        return 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running, activePreset]);

  const handleSelectPreset = (idx: number) => {
    setRunning(false);
    setPresetIdx(idx);
    setPhase("Inhale");
    setSecondsLeft(presets[idx].inhaleSec);
  };

  const toggleBreath = () => {
    if (running) {
      setRunning(false);
      setPhase("Inhale");
      setSecondsLeft(activePreset.inhaleSec);
    } else {
      setPhase("Inhale");
      setSecondsLeft(activePreset.inhaleSec);
      setRunning(true);
    }
  };

  const prevSlide = () => {
    setSlideIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="sangha" className="border-b border-border bg-surface py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Header + Interactive Breath Pacer */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-7">
              <Reveal>
                <p className="text-sm font-semibold text-saffron">
                  {siteConfig.testimonialsSection.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                  {siteConfig.testimonialsSection.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {siteConfig.testimonialsSection.intro}
                </p>
              </Reveal>

              {/* Interactive Pranayama Breath Pacer */}
              <div className="rounded-3xl bg-card p-6 shadow-sm sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                    <Wind className="h-4 w-4 text-saffron" />
                    60-Second Pranayama Pacer
                  </span>
                  <span className="text-sm font-semibold tabular-nums text-saffron">
                    {activePreset.inhaleSec}:{activePreset.holdSec}:{activePreset.exhaleSec}s
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {presets.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPreset(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                        idx === presetIdx
                          ? "bg-saffron text-on-saffron"
                          : "bg-surface text-muted hover:text-ink"
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-5">
                  <div
                    className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-2 border-saffron/50 bg-saffron/10 transition-transform duration-700 ${
                      running && phase === "Inhale"
                        ? "scale-110"
                        : running && phase === "Exhale"
                        ? "scale-95"
                        : "scale-100"
                    }`}
                  >
                    <span className="font-display text-2xl font-bold tabular-nums text-saffron">
                      {secondsLeft}s
                    </span>
                    <span className="text-xs font-semibold text-ink">
                      {running ? phase : "Ready"}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-display text-lg font-semibold text-ink">
                      {activePreset.sanskrit}
                    </p>
                    <p className="text-sm leading-relaxed text-muted">{activePreset.benefit}</p>
                    <button
                      type="button"
                      onClick={toggleBreath}
                      className="inline-flex items-center gap-2 rounded-full bg-saffron px-4 py-2 text-xs font-semibold text-on-saffron transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    >
                      {running ? (
                        <>
                          <Square className="h-3.5 w-3.5" /> Stop Pacer
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" /> Begin Breath
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Sangha Testimonials Slider */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="rounded-3xl bg-card p-8 shadow-sm sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-saffron/10 px-3.5 py-1 text-xs font-semibold text-saffron">
                  {activeTestimonial.practiceTag}
                </span>
                <span className="text-sm font-medium text-muted">
                  {activeTestimonial.monthsPracticing}
                </span>
              </div>

              <blockquote
                aria-live="polite"
                className="mt-7 font-display text-2xl leading-relaxed text-ink sm:text-[1.75rem]"
              >
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-col justify-between gap-6 border-t border-border pt-6 sm:flex-row sm:items-center">
                <div className="border-l-2 border-saffron pl-4">
                  <p className="text-base font-semibold text-ink">{activeTestimonial.name}</p>
                  <p className="text-sm text-muted">{activeTestimonial.city}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous testimonial"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-saffron hover:text-saffron focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-sm font-medium tabular-nums text-muted">
                    {slideIdx + 1} / {testimonials.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next testimonial"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-saffron hover:text-saffron focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Direct Slide Selector Pills */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {testimonials.map((item, idx) => {
                const isActive = idx === slideIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className={`rounded-2xl border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                      isActive
                        ? "border-saffron bg-card shadow-sm"
                        : "border-border/70 bg-card/50 text-muted hover:bg-card"
                    }`}
                  >
                    <span className="block text-sm font-semibold text-ink truncate">
                      {item.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted truncate">
                      {item.practiceTag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
