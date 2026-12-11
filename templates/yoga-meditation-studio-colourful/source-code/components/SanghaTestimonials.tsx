"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, Play, Square, Wind } from "lucide-react";
import { siteConfig } from "@/site.config";
import { accentStyles } from "@/lib/theme";

export function SanghaTestimonials() {
  const presets = siteConfig.sanghaSection.breathPresets;
  const [presetIdx, setPresetIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<"Inhale" | "Hold" | "Exhale">("Inhale");
  const [secondsLeft, setSecondsLeft] = useState<number>(presets[0].inhaleSec);
  const [openFaqId, setOpenFaqId] = useState<string | null>(siteConfig.sanghaSection.faqs[0].id);

  const activePreset = presets[presetIdx];
  const presetStyle = accentStyles(activePreset.accent);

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

  return (
    <section id="sangha" className="border-b border-border bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Interactive Pranayama Breath Pacer + FAQs */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-turmeric">
                  {siteConfig.sanghaSection.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                  {siteConfig.sanghaSection.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {siteConfig.sanghaSection.intro}
                </p>
              </div>

              {/* Interactive Pranayama Breath Pacer */}
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
                    <Wind className={`h-4 w-4 ${presetStyle.text}`} />
                    Pranayama Pacer
                  </span>
                  <span className={`font-mono text-xs font-semibold ${presetStyle.text}`}>
                    {activePreset.inhaleSec}:{activePreset.holdSec}:{activePreset.exhaleSec}s
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {presets.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPreset(idx)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        idx === presetIdx
                          ? "bg-ink text-canvas"
                          : "border border-border bg-surface text-muted hover:text-ink"
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-5">
                  <div
                    className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-2 ${presetStyle.border} ${presetStyle.softBg} transition-transform duration-700 ${
                      running && phase === "Inhale"
                        ? "scale-110"
                        : running && phase === "Exhale"
                        ? "scale-95"
                        : "scale-100"
                    }`}
                  >
                    <span className={`font-mono text-2xl font-bold ${presetStyle.text}`}>
                      {secondsLeft}s
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink">
                      {running ? phase : "Ready"}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="font-display text-lg font-semibold text-ink">
                      {activePreset.sanskrit}
                    </p>
                    <p className="text-xs leading-relaxed text-muted">{activePreset.benefit}</p>
                    <button
                      type="button"
                      onClick={toggleBreath}
                      className={`inline-flex items-center gap-1.5 rounded-full ${presetStyle.bg} px-4 py-1.5 text-xs font-semibold text-white`}
                    >
                      {running ? (
                        <>
                          <Square className="h-3 w-3" /> Stop Pacer
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" /> Begin Breath
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Staggered Testimonials + FAQ Accordion */}
          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-5">
              {siteConfig.sanghaSection.testimonials.map((item, idx) => {
                const tStyle = accentStyles(item.accent);
                return (
                  <figure
                    key={item.id}
                    className={`rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-sm ${
                      idx % 2 === 1 ? "sm:ml-8" : "sm:mr-8"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-md ${tStyle.softBg} px-2.5 py-0.5 font-mono text-[11px] font-medium ${tStyle.text}`}
                      >
                        {item.practiceTag}
                      </span>
                      <span className="font-mono text-xs text-muted">{item.monthsPracticing}</span>
                    </div>

                    <blockquote className="mt-4 font-display text-lg leading-relaxed text-ink">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>

                    <figcaption className={`mt-4 border-l-2 ${tStyle.border} pl-3`}>
                      <span className="block text-sm font-semibold text-ink">{item.name}</span>
                      <span className="block text-xs text-muted">{item.city}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            {/* Studio FAQs */}
            <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-magenta">
                Before Your First Mat
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                Frequently Asked Questions
              </h3>

              <div className="mt-5 divide-y divide-border">
                {siteConfig.sanghaSection.faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="py-3.5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-ink hover:text-saffron focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-muted transition-transform ${
                            isOpen ? "rotate-180 text-saffron" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-sm leading-relaxed text-muted">{faq.answer}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
