"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Users,
} from "lucide-react";
import { siteConfig, type CourseCategory } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface CoursesSectionProps {
  onSelectCourse: (courseId: string) => void;
}

export function CoursesSection({ onSelectCourse }: CoursesSectionProps) {
  const { coursesSection } = siteConfig;
  const [activeCategory, setActiveCategory] = useState<"All" | CourseCategory>(
    "All"
  );
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    activeCategory === "All"
      ? coursesSection.items
      : coursesSection.items.filter((c) => c.category === activeCategory);

  const scrollSlider = (direction: "prev" | "next") => {
    const el = sliderRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.85;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {coursesSection.eyebrow}
              </p>
              <h2
                id="courses-heading"
                className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
              >
                {coursesSection.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {coursesSection.subtitle}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter courses by exam track"
              className="flex flex-wrap gap-2"
            >
              {coursesSection.categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? "bg-accent text-accent-ink"
                        : "bg-surface text-muted ring-1 ring-rule/70 hover:text-ink"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Mobile slider controls */}
        <div className="mt-8 flex items-center justify-between md:hidden">
          <span className="text-sm text-muted">
            Swipe or tap to browse tracks ({filtered.length})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollSlider("prev")}
              aria-label="Previous course track"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-rule/70"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider("next")}
              aria-label="Next course track"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-rule/70"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile horizontal slider + Desktop architectural bento grid */}
        <div
          ref={sliderRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:mt-12 md:grid md:grid-cols-12 md:gap-7 md:overflow-visible md:pb-0"
        >
          {filtered.map((course, idx) => {
            const isFeaturedWide = course.featured && activeCategory === "All";
            return (
              <Reveal
                key={course.id}
                delayMs={Math.min(idx * 70, 240)}
                className={`flex w-[86vw] shrink-0 snap-start flex-col justify-between rounded-3xl bg-surface p-6 ring-1 ring-rule/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[70vw] sm:p-8 md:w-auto ${
                  isFeaturedWide
                    ? "md:col-span-6"
                    : "md:col-span-6 lg:col-span-4"
                }`}
              >
                <div>
                  <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-surface-alt">
                    <Image
                      src={course.imageSrc}
                      alt={course.imageAlt}
                      fill
                      sizes="(max-width: 768px) 85vw, (max-width: 1200px) 50vw, 40vw"
                      className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-accent ring-1 ring-rule/60">
                      {course.category}
                    </span>
                    <span className="text-sm text-muted">
                      {course.eligibility}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-ink">
                    {course.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {course.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-y border-rule/60 py-4 text-sm">
                    <div className="flex items-center gap-2 text-ink">
                      <Clock
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-ink">
                      <Users
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>Max {course.batchCap} seats</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-2 text-muted">
                      <BookOpen
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>
                        {course.mode} · Next batch: {course.nextStart}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-muted">
                    {course.syllabusHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col justify-between gap-4 border-t border-rule/60 pt-5 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-serif text-2xl font-medium tabular-nums text-ink">
                      {course.feeInr}
                    </p>
                    <p className="mt-1 text-xs text-muted">{course.feeNote}</p>
                  </div>

                  <a
                    href="#demo-booking"
                    onClick={() => onSelectCourse(course.id)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-canvas px-5 py-2.5 text-sm font-medium text-ink ring-1 ring-rule/80 transition-colors hover:bg-accent hover:text-accent-ink hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>Reserve Demo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
