"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Award, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ResultsAndGallery() {
  const { resultsSection } = siteConfig;
  const [selectedYear, setSelectedYear] = useState(
    resultsSection.years[0]?.year ?? "2026"
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const activeData =
    resultsSection.years.find((y) => y.year === selectedYear) ??
    resultsSection.years[0];

  const gallery = resultsSection.gallery;
  const activePlate =
    lightboxIndex !== null ? gallery[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % gallery.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [lightboxIndex, gallery.length]);

  if (!activeData) return null;

  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {resultsSection.eyebrow}
              </p>
              <h2
                id="results-heading"
                className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
              >
                {resultsSection.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {resultsSection.subtitle}
              </p>
            </div>

            <div
              role="group"
              aria-label="Select exam year"
              className="flex items-center gap-2"
            >
              {resultsSection.years.map((item) => {
                const isActive = item.year === activeData.year;
                return (
                  <button
                    key={item.year}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedYear(item.year)}
                    className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? "bg-accent text-accent-ink"
                        : "bg-canvas text-muted ring-1 ring-rule/70 hover:text-ink"
                    }`}
                  >
                    {item.year} Cohort
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Cohort Audit Ledger */}
          <Reveal className="lg:col-span-4">
            <div className="rounded-3xl bg-canvas p-7 ring-1 ring-rule/60">
              <div className="flex items-center justify-between border-b border-rule/60 pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                  {activeData.headline}
                </span>
                <Award className="h-4 w-4 text-accent" aria-hidden="true" />
              </div>

              <dl className="divide-y divide-rule/60">
                {activeData.ledger.map((metric) => (
                  <div key={metric.label} className="py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-sm font-medium text-ink">
                        {metric.label}
                      </dt>
                      <dd className="font-serif text-2xl font-medium tabular-nums text-ink">
                        {metric.value}
                      </dd>
                    </div>
                    <p className="mt-1 text-xs text-muted">{metric.detail}</p>
                  </div>
                ))}
              </dl>

              <p className="mt-4 border-t border-rule/60 pt-4 text-xs leading-relaxed text-muted">
                {resultsSection.disclaimer}
              </p>
            </div>
          </Reveal>

          {/* Toppers Honour Roll */}
          <div className="space-y-5 lg:col-span-8">
            {activeData.toppers.map((topper, idx) => (
              <Reveal
                key={topper.id}
                delayMs={idx * 70}
                className="rounded-3xl bg-canvas p-6 ring-1 ring-rule/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-rule/60 pb-5 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface font-serif text-lg font-medium text-ink ring-1 ring-rule/70"
                    >
                      {topper.initials}
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {topper.name}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-accent">
                        {topper.exam}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        {topper.previousSchool} →{" "}
                        <span className="font-medium text-ink">
                          {topper.destination}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <p className="font-serif text-2xl font-medium tabular-nums text-ink">
                      {topper.score}
                    </p>
                    <p className="mt-0.5 text-sm font-medium tabular-nums text-accent">
                      {topper.rankOrPercentile}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <blockquote className="text-base italic leading-relaxed text-muted">
                    “{topper.quote}”
                  </blockquote>
                  <span className="shrink-0 rounded-full bg-surface px-3.5 py-1.5 text-xs font-medium tabular-nums text-ink ring-1 ring-rule/60">
                    {topper.subjectBreakdown}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Campus Classroom & Study Gallery with Keyboard Lightbox */}
        <div className="mt-20 border-t border-rule/60 pt-16">
          <Reveal>
            <div className="max-w-2xl">
              <h3 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
                {resultsSection.galleryHeading}
              </h3>
              <p className="mt-2 text-base text-muted">
                {resultsSection.gallerySubtitle}
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
            {gallery.map((plate, index) => (
              <Reveal key={plate.id} delayMs={index * 80}>
                <button
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setLightboxIndex(index);
                  }}
                  aria-label={`Inspect ${plate.title} photograph`}
                  className="group block w-full overflow-hidden rounded-3xl bg-canvas text-left ring-1 ring-rule/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                    <Image
                      src={plate.src}
                      alt={plate.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-canvas/90 px-3.5 py-1.5 text-xs font-medium text-ink shadow-sm backdrop-blur-sm">
                      <Expand className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>Inspect Room</span>
                    </span>
                  </div>
                  <div className="p-6 sm:p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                      {plate.roomLabel}
                    </p>
                    <h4 className="mt-2 font-serif text-xl font-medium text-ink">
                      {plate.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {plate.caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Keyboard-Accessible Gallery Lightbox */}
      {activePlate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePlate.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-canvas text-ink shadow-2xl ring-1 ring-rule/60"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-rule/60 px-6 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                  {activePlate.roomLabel}
                </p>
                <h4 className="font-serif text-lg font-medium text-ink">
                  {activePlate.title}
                </h4>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-rule/70 transition-colors hover:bg-surface-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-surface-alt">
              <Image
                src={activePlate.src}
                alt={activePlate.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
              <p className="max-w-xl text-sm leading-relaxed text-muted">
                {activePlate.caption}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + gallery.length) % gallery.length
                    )
                  }
                  aria-label="Previous photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-rule/70 transition-colors hover:bg-surface-alt"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % gallery.length
                    )
                  }
                  aria-label="Next photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-rule/70 transition-colors hover:bg-surface-alt"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
