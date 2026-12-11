"use client";

import { useState } from "react";
import { Sparkles, UtensilsCrossed } from "lucide-react";
import { siteConfig, type DietaryType, type MenuCourse } from "@/site.config";
import { DietaryBadge, SpiceMeter } from "./DietaryBadge";

type DietaryFilter = "all" | DietaryType;
type CourseFilter = "All Courses" | MenuCourse;

const COURSES: CourseFilter[] = [
  "All Courses",
  "Small Plates",
  "Wood-Fire & Tandoor",
  "Regional Mains",
  "Desserts & Elixirs",
];

export default function MenuSection() {
  const { menuSection, menuItems } = siteConfig;
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>("all");
  const [courseFilter, setCourseFilter] = useState<CourseFilter>("All Courses");

  const filteredItems = menuItems.filter((item) => {
    const matchesDiet = dietaryFilter === "all" || item.dietary === dietaryFilter;
    const matchesCourse = courseFilter === "All Courses" || item.course === courseFilter;
    return matchesDiet && matchesCourse;
  });

  const vegCount = menuItems.filter((i) => i.dietary === "veg").length;
  const nonVegCount = menuItems.filter((i) => i.dietary === "non-veg").length;

  return (
    <section id="menu" className="border-b border-hairline bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Veg/Non-Veg Tabs */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 flex items-center gap-3">
              <span className="inline-block h-2 w-6 bg-saffron" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {menuSection.indexLabel}
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {menuSection.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {menuSection.subtitle}
            </p>
          </div>

          {/* Primary Veg / Non-Veg / All Dietary Tabs */}
          <div
            role="tablist"
            aria-label="Filter menu by dietary preference"
            className="inline-flex flex-wrap border border-hairline bg-surface p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={dietaryFilter === "all"}
              onClick={() => setDietaryFilter("all")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                dietaryFilter === "all"
                  ? "bg-ink font-semibold text-canvas"
                  : "text-muted hover:text-ink"
              }`}
            >
              <span>All Plates</span>
              <span className="opacity-75">({menuItems.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={dietaryFilter === "veg"}
              onClick={() => setDietaryFilter("veg")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                dietaryFilter === "veg"
                  ? "bg-jade font-semibold text-white"
                  : "text-muted hover:text-jade"
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border ${
                  dietaryFilter === "veg"
                    ? "border-white bg-white"
                    : "border-jade bg-jade"
                }`}
                aria-hidden="true"
              />
              <span>Veg</span>
              <span className="opacity-80">({vegCount})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={dietaryFilter === "non-veg"}
              onClick={() => setDietaryFilter("non-veg")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                dietaryFilter === "non-veg"
                  ? "bg-terracotta font-semibold text-white"
                  : "text-muted hover:text-terracotta"
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rotate-45 ${
                  dietaryFilter === "non-veg" ? "bg-white" : "bg-terracotta"
                }`}
                aria-hidden="true"
              />
              <span>Non-Veg</span>
              <span className="opacity-80">({nonVegCount})</span>
            </button>
          </div>
        </div>

        {/* Course Sub-Tabs */}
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
                className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors sm:text-sm ${
                  active
                    ? "border-cobalt bg-cobalt text-white"
                    : "border-hairline bg-card text-muted hover:border-cobalt hover:text-ink"
                }`}
              >
                {course}
              </button>
            );
          })}
        </div>

        {/* Asymmetric 8/4 Split: Menu Dishes + 7-Course Tasting Rail */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {filteredItems.length === 0 ? (
              <div className="border border-hairline bg-surface p-8 text-center">
                <UtensilsCrossed
                  className="mx-auto mb-3 h-7 w-7 text-muted"
                  aria-hidden="true"
                />
                <p className="font-display text-xl text-ink">
                  No plates match this combination.
                </p>
                <p className="mt-1 text-sm text-muted">
                  Try switching to All Courses or All Plates to view the complete menu.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDietaryFilter("all");
                    setCourseFilter("All Courses");
                  }}
                  className="mt-4 bg-terracotta px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="divide-y divide-hairline border border-hairline bg-card">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-surface/60 sm:flex-row sm:items-start sm:p-6"
                  >
                    <div className="flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <DietaryBadge dietary={item.dietary} showLabel={false} />
                        <span className="font-mono text-[11px] uppercase tracking-wider text-cobalt">
                          {item.course}
                        </span>
                        {item.highlight && (
                          <span className="bg-saffron/20 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
                            Chef Pick
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-semibold text-ink">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <SpiceMeter level={item.spiceLevel} />
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-hairline px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <span className="font-mono text-lg font-semibold text-ink">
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
            <div className="sticky top-24 border border-kokum bg-kokum p-6 text-white sm:p-8">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FAD47C]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{menuSection.tastingMenu.badge}</span>
              </div>

              <h3 className="font-display text-2xl font-semibold leading-snug sm:text-3xl">
                {menuSection.tastingMenu.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/90">
                {menuSection.tastingMenu.description}
              </p>

              <dl className="mt-6 space-y-3 border-y border-white/20 py-4 font-mono text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-white/85">Vegetarian Progression</dt>
                  <dd className="font-semibold text-[#FAD47C]">
                    ₹{menuSection.tastingMenu.vegPriceInr.toLocaleString("en-IN")}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-white/85">Coastal Non-Veg</dt>
                  <dd className="font-semibold text-[#FAD47C]">
                    ₹{menuSection.tastingMenu.nonVegPriceInr.toLocaleString("en-IN")}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-white/85">Zero-Proof Pairing</dt>
                  <dd className="font-semibold">
                    +₹{menuSection.tastingMenu.pairingAddOnInr.toLocaleString("en-IN")}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-white/80">
                {menuSection.tastingMenu.notes}
              </p>

              <a
                href="#reserve"
                className="mt-6 inline-flex h-11 w-full items-center justify-center bg-[#FAD47C] px-5 text-sm font-semibold text-[#1F1512] transition-colors hover:bg-white"
              >
                Book Chef&apos;s Counter Tasting
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
