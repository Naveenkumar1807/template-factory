"use client";

import { useState } from "react";
import { Sparkles, UtensilsCrossed } from "lucide-react";
import { siteConfig, type DietaryType, type MenuCourse } from "@/site.config";
import { DietaryBadge, SpiceMeter } from "./DietaryBadge";
import Reveal from "./Reveal";

type MenuViewTab = "all" | DietaryType | "tasting";
type CourseFilter = "All Courses" | MenuCourse;

const COURSES: CourseFilter[] = [
  "All Courses",
  "Small Plates",
  "Wood-Fire & Tandoor",
  "Regional Mains",
  "Desserts & Elixirs",
];

interface MenuSectionProps {
  onSelectTasting?: () => void;
}

export default function MenuSection({ onSelectTasting }: MenuSectionProps) {
  const { menuSection, menuItems } = siteConfig;
  const [activeTab, setActiveTab] = useState<MenuViewTab>("all");
  const [courseFilter, setCourseFilter] = useState<CourseFilter>("All Courses");
  const [tastingPreference, setTastingPreference] = useState<DietaryType>("veg");

  const filteredItems = menuItems.filter((item) => {
    if (activeTab === "tasting") return false;
    const matchesDiet = activeTab === "all" || item.dietary === activeTab;
    const matchesCourse = courseFilter === "All Courses" || item.course === courseFilter;
    return matchesDiet && matchesCourse;
  });

  const vegCount = menuItems.filter((i) => i.dietary === "veg").length;
  const nonVegCount = menuItems.filter((i) => i.dietary === "non-veg").length;

  return (
    <section id="menu" className="bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Primary Tabs */}
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {menuSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                {menuSection.subtitle}
              </p>
            </div>

            {/* Veg / Non-Veg / Chef's Tasting Tabs */}
            <div
              role="tablist"
              aria-label="Filter menu by dietary preference or tasting progression"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-hairline bg-card p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "all"}
                onClick={() => setActiveTab("all")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeTab === "all"
                    ? "bg-ink text-canvas"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span>All Plates</span>
                <span className="tabular-nums opacity-75">({menuItems.length})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "veg"}
                onClick={() => setActiveTab("veg")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeTab === "veg"
                    ? "bg-ink text-canvas"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-veg" aria-hidden="true" />
                <span>Veg</span>
                <span className="tabular-nums opacity-75">({vegCount})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "non-veg"}
                onClick={() => setActiveTab("non-veg")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeTab === "non-veg"
                    ? "bg-ink text-canvas"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                <span>Non-Veg</span>
                <span className="tabular-nums opacity-75">({nonVegCount})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "tasting"}
                onClick={() => setActiveTab("tasting")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeTab === "tasting"
                    ? "bg-accent text-white"
                    : "text-muted hover:text-accent"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chef&apos;s Tasting</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Course Sub-Tabs (shown when browsing a la carte) */}
        {activeTab !== "tasting" && (
          <div
            className="mb-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter menu by course"
          >
            {COURSES.map((course) => {
              const active = courseFilter === course;
              return (
                <button
                  key={course}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCourseFilter(course)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "border-accent bg-accent text-white"
                      : "border-hairline bg-card text-muted hover:border-accent hover:text-ink"
                  }`}
                >
                  {course}
                </button>
              );
            })}
          </div>
        )}

        {/* Asymmetric 8/4 Split: Menu Dishes + 7-Course Tasting Sidebar */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {activeTab === "tasting" ? (
              <div className="rounded-3xl bg-card p-6 sm:p-8">
                <div className="mb-6 flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                      {menuSection.tastingMenu.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Seven seasonal courses served nightly at 7:30 PM &amp; 9:00 PM
                    </p>
                  </div>

                  <div className="inline-flex rounded-full border border-hairline bg-surface p-1">
                    <button
                      type="button"
                      onClick={() => setTastingPreference("veg")}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        tastingPreference === "veg"
                          ? "bg-card text-ink shadow-sm"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-veg" aria-hidden="true" />
                      Vegetarian
                    </button>
                    <button
                      type="button"
                      onClick={() => setTastingPreference("non-veg")}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        tastingPreference === "non-veg"
                          ? "bg-card text-ink shadow-sm"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                      Coastal Non-Veg
                    </button>
                  </div>
                </div>

                <ol className="divide-y divide-hairline">
                  {menuSection.tastingMenu.courses.map((course) => (
                    <li
                      key={course.courseNumber}
                      className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-lg font-semibold tabular-nums text-accent">
                          0{course.courseNumber}
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                            {course.title}
                          </p>
                          <h4 className="mt-0.5 font-display text-xl font-semibold text-ink">
                            {tastingPreference === "veg" ? course.vegDish : course.nonVegDish}
                          </h4>
                          <p className="mt-1 text-sm text-muted">{course.note}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="rounded-3xl bg-card p-10 text-center">
                <UtensilsCrossed
                  className="mx-auto mb-3 h-7 w-7 text-muted"
                  aria-hidden="true"
                />
                <p className="font-display text-xl font-semibold text-ink">
                  No plates match this combination.
                </p>
                <p className="mt-1 text-base text-muted">
                  Try switching to All Courses or All Plates to view the complete menu.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("all");
                    setCourseFilter("All Courses");
                  }}
                  className="mt-5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="divide-y divide-hairline rounded-3xl bg-card px-6 sm:px-8">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-start"
                  >
                    <div className="flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <DietaryBadge dietary={item.dietary} showLabel={false} />
                        <span className="text-xs font-medium text-muted">
                          {item.course}
                        </span>
                        {item.highlight && (
                          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">
                            Chef Pick
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-semibold text-ink">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-base leading-relaxed text-muted">
                        {item.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <SpiceMeter level={item.spiceLevel} />
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-hairline px-2.5 py-0.5 text-xs text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <span className="font-display text-xl font-semibold tabular-nums text-ink">
                        ₹{item.priceInr.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 7-Course Tasting Menu Editorial Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-hairline bg-card p-6 shadow-sm sm:p-8">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>7-Course Chef&apos;s Table</span>
              </div>

              <h3 className="font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
                {menuSection.tastingMenu.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-muted">
                {menuSection.tastingMenu.description}
              </p>

              <dl className="mt-6 space-y-3 border-y border-hairline py-4 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Vegetarian Progression</dt>
                  <dd className="font-semibold tabular-nums text-ink">
                    ₹{menuSection.tastingMenu.vegPriceInr.toLocaleString("en-IN")}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Coastal Non-Veg</dt>
                  <dd className="font-semibold tabular-nums text-ink">
                    ₹{menuSection.tastingMenu.nonVegPriceInr.toLocaleString("en-IN")}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Zero-Proof Pairing</dt>
                  <dd className="font-semibold tabular-nums text-accent">
                    +₹{menuSection.tastingMenu.pairingAddOnInr.toLocaleString("en-IN")}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {menuSection.tastingMenu.notes}
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href="#reserve"
                  onClick={() => onSelectTasting?.()}
                  className="inline-flex h-12 w-full items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Book Chef&apos;s Counter Tasting
                </a>
                {activeTab !== "tasting" && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("tasting")}
                    className="inline-flex h-11 w-full items-center justify-center rounded-full border border-hairline bg-surface px-5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Preview All 7 Courses
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
