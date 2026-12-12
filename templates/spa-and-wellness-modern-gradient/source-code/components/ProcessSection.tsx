"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function ProcessSection() {
  const { process } = siteConfig;
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const elements = stepRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-index"));
            if (!Number.isNaN(idx)) {
              setActiveStep(idx);
            }
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      className="border-b hairline bg-[var(--color-surface-cream)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Storytelling Left Column */}
          <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                02 · {process.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.04] tracking-tight text-[var(--color-text)] sm:text-5xl">
                {process.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
                {process.description}
              </p>

              {/* Step Progress Dots */}
              <div
                aria-label="Process progress"
                className="mt-6 hidden items-center gap-2 lg:flex"
              >
                {process.steps.map((step, idx) => (
                  <span
                    key={step.stepNumber}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeStep === idx
                        ? "w-10 bg-[var(--color-primary)]"
                        : "w-3 bg-[var(--color-muted)]/30"
                    }`}
                  />
                ))}
                <span className="ml-2 text-xs font-medium text-[var(--color-muted)]">
                  {process.steps[activeStep]?.title}
                </span>
              </div>

              <figure className="relative mt-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[2.5rem] opacity-65 blur-2xl aurora-canvas"
                />
                <div className="relative overflow-hidden rounded-[2rem] bg-[var(--color-surface)] p-2.5 shadow-xl">
                  <div className="overflow-hidden rounded-[1.5rem]">
                    <Image
                      src={process.image}
                      alt={process.imageAlt}
                      width={800}
                      height={800}
                      className="aspect-square h-auto w-full object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  <span>{process.captionTitle}</span>
                  <span>{process.captionOrigin}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Scrolling Storytelling Chapters */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            {process.steps.map((step, idx) => {
              const isCurrent = activeStep === idx;
              return (
                <article
                  key={step.stepNumber}
                  data-step-index={idx}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className={`glass-card aurora-canvas rounded-[2rem] p-7 transition duration-300 sm:p-10 ${
                    isCurrent
                      ? "ring-1 ring-[var(--color-primary)] shadow-lg"
                      : "hover:border-[var(--color-primary)]"
                  }`}
                >
                  <div className="grid gap-4 sm:grid-cols-12 sm:items-start">
                    <div className="sm:col-span-3">
                      <span className="font-serif text-5xl leading-none text-[var(--color-primary)] sm:text-6xl">
                        {step.stepNumber}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                        {step.durationLabel}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl font-normal text-[var(--color-text)] sm:text-4xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
                        {step.description}
                      </p>
                      <p className="mt-3 border-t hairline pt-3 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                        {step.detail}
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
