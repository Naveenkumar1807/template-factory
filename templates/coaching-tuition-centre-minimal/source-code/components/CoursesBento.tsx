"use client";

import { useState } from "react";
import { ArrowRight, Users, Clock, BookOpen } from "lucide-react";
import { siteConfig, type CourseCategory } from "@/site.config";
import { ScrollReveal } from "@/components/ScrollReveal";

interface CoursesBentoProps {
  onSelectCourse: (courseId: string) => void;
}

export function CoursesBento({ onSelectCourse }: CoursesBentoProps) {
  const { coursesSection } = siteConfig;
  const [activeCategory, setActiveCategory] = useState<"All" | CourseCategory>("All");

  const filtered =
    activeCategory === "All"
      ? coursesSection.items
      : coursesSection.items.filter((c) => c.category === activeCategory);

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="border-b border-rule bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {coursesSection.index}
              </p>
              <h2
                id="courses-heading"
                className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
              >
                {coursesSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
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
                    className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-rule bg-surface text-muted hover:border-ink hover:text-ink"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filtered.map((course, idx) => {
            const isFeaturedWide = course.featured && activeCategory === "All";
            return (
              <ScrollReveal
                key={course.id}
                delayMs={Math.min(idx * 60, 240)}
                className={`flex flex-col justify-between border border-rule bg-surface p-6 sm:p-8 ${
                  isFeaturedWide ? "lg:col-span-6" : "lg:col-span-4"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                      {course.code} · {course.category}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {course.eligibility}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium text-ink leading-snug">
                    {course.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {course.summary}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-y border-rule py-4 text-xs">
                    <div className="flex items-center gap-2 text-ink">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-ink">
                      <Users className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                      <span>Max {course.batchCap} students</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-2 text-muted">
                      <BookOpen className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                      <span>
                        {course.mode} · Next cohort: {course.nextStart}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 text-sm text-ink">
                    {course.syllabusHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-accent"
                        />
                        <span className="leading-relaxed text-muted">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col justify-between gap-4 border-t border-rule pt-5 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-mono text-xl font-bold text-ink">
                      {course.feeInr}
                    </p>
                    <p className="mt-1 text-xs text-muted">{course.feeNote}</p>
                  </div>

                  <a
                    href="#demo-booking"
                    onClick={() => onSelectCourse(course.id)}
                    className="inline-flex items-center justify-center gap-2 border border-ink bg-canvas px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-ink transition-colors hover:bg-accent hover:border-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>Reserve Demo</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
