"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  MapPin,
  User,
} from "lucide-react";
import { siteConfig, type ClassSlot } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

interface DisciplinesAndTimetableProps {
  selectedDiscipline: string;
  onSelectDiscipline: (disciplineId: string) => void;
}

export function DisciplinesAndTimetable({
  selectedDiscipline,
  onSelectDiscipline,
}: DisciplinesAndTimetableProps) {
  const { disciplines, timetable } = siteConfig;
  const [selectedDay, setSelectedDay] = useState<(typeof timetable.days)[number]>("MON");
  const [mobileSlide, setMobileSlide] = useState(0);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const disciplineLookup = Object.fromEntries(
    disciplines.items.map((item) => [item.id, item])
  );

  const filteredSlots = timetable.slots.filter((slot) => {
    const matchesDay = slot.day === selectedDay;
    const matchesDiscipline =
      selectedDiscipline === "ALL" || slot.disciplineId === selectedDiscipline;
    return matchesDay && matchesDiscipline;
  });

  const buildBookingLink = (slot: ClassSlot) =>
    buildWhatsAppUrl(
      `Hi PaceLab Athletic! I'd like to reserve a bay for ${slot.title} (${slot.day} at ${slot.time} with ${slot.coach}).`
    );

  const scrollToSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(disciplines.items.length - 1, nextIdx));
    setMobileSlide(clamped);
    const container = sliderRef.current;
    if (!container) return;
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    }
  };

  const handleMobileScroll = () => {
    const container = sliderRef.current;
    if (!container) return;
    const width = container.clientWidth * 0.85;
    if (width <= 0) return;
    const idx = Math.round(container.scrollLeft / width);
    setMobileSlide(Math.max(0, Math.min(disciplines.items.length - 1, idx)));
  };

  return (
    <section
      id="disciplines"
      className="border-b border-border bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Swiss Header */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                {disciplines.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {disciplines.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5">
              {disciplines.subheading}
            </p>
          </div>
        </Reveal>

        {/* Mobile Horizontal Slider Controls (< md) */}
        <div className="mt-8 flex items-center justify-between md:hidden">
          <span className="text-sm font-medium text-muted tabular-nums">
            {mobileSlide + 1} / {disciplines.items.length} Systems
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(mobileSlide - 1)}
              disabled={mobileSlide === 0}
              aria-label="Previous training discipline"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-ink disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(mobileSlide + 1)}
              disabled={mobileSlide === disciplines.items.length - 1}
              aria-label="Next training discipline"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-ink disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Disciplines: Mobile Horizontal Slider + Desktop Asymmetric Swiss Grid */}
        <div
          ref={sliderRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:mt-14 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0"
        >
          {disciplines.items.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={idx * 70}
              className={`w-[86%] shrink-0 snap-start md:w-auto ${
                idx % 2 === 1 ? "md:mt-10" : ""
              }`}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-ink/40">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 86vw, 48vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {item.code} · {item.shortTag}
                      </span>
                      <div className="flex items-center gap-4 text-sm text-muted tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-4 w-4" />
                          {item.durationMins} min
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Flame className="h-4 w-4 text-accent" />
                          {item.kcalRange}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                      {item.name}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                    <p className="text-sm text-muted">
                      {item.equipment.join(" · ")}
                    </p>
                    <a
                      href="#timetable"
                      onClick={() => onSelectDiscipline(item.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      <span>Filter Timetable</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Integrated Interactive Weekly Timetable */}
        <div id="timetable" className="mt-24 scroll-mt-24 border-t border-border pt-20 lg:mt-28">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                  {timetable.sectionLabel}
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                  {timetable.heading}
                </h2>
              </div>
              <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5">
                {timetable.subheading}
              </p>
            </div>
          </Reveal>

          {/* Day Tabs + Discipline Filter */}
          <div className="flex flex-col gap-4 border-y border-border py-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Select day of the week"
              className="flex flex-wrap gap-2"
            >
              {timetable.days.map((day) => {
                const active = selectedDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedDay(day)}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active
                        ? "bg-ink text-canvas"
                        : "bg-surface text-muted hover:bg-card hover:text-ink"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2" aria-label="Filter by discipline">
              <button
                type="button"
                aria-pressed={selectedDiscipline === "ALL"}
                onClick={() => onSelectDiscipline("ALL")}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  selectedDiscipline === "ALL"
                    ? "bg-accent text-accentInk"
                    : "bg-surface text-muted hover:text-ink"
                }`}
              >
                All Systems
              </button>
              {disciplines.items.map((disc) => {
                const active = selectedDiscipline === disc.id;
                return (
                  <button
                    key={disc.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectDiscipline(disc.id)}
                    className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active
                        ? "bg-accent text-accentInk"
                        : "bg-surface text-muted hover:text-ink"
                    }`}
                  >
                    {disc.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timetable Rows */}
          <div className="mt-8 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {filteredSlots.length === 0 ? (
              <div className="p-10 text-center">
                <p className="font-display text-xl font-bold text-ink">
                  No sessions match this filter on {selectedDay}.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectDiscipline("ALL")}
                  className="mt-4 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accentInk transition-colors hover:bg-accentHover"
                >
                  Show All {selectedDay} Sessions
                </button>
              </div>
            ) : (
              filteredSlots.map((slot) => {
                const disc = disciplineLookup[slot.disciplineId];
                return (
                  <div
                    key={slot.id}
                    className="grid grid-cols-1 gap-4 p-5 transition-colors hover:bg-surface/60 sm:p-6 md:grid-cols-12 md:items-center md:gap-6"
                  >
                    {/* Time & System */}
                    <div className="flex items-center justify-between gap-3 md:col-span-3 md:block">
                      <span className="font-display text-lg font-bold text-ink tabular-nums">
                        {slot.time}
                      </span>
                      <p className="mt-0.5 text-sm font-medium text-accent">
                        {disc?.name ?? slot.disciplineId}
                      </p>
                    </div>

                    {/* Class Name & Coach/Zone */}
                    <div className="md:col-span-4">
                      <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                        {slot.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-4 text-sm text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <User className="h-4 w-4" />
                          {slot.coach}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" />
                          {slot.zone}
                        </span>
                      </div>
                    </div>

                    {/* Intensity & Availability */}
                    <div className="flex items-center justify-between gap-4 md:col-span-3">
                      <div>
                        <span className="block text-xs font-medium text-muted">
                          Intensity
                        </span>
                        <div
                          className="mt-1.5 flex items-center gap-1"
                          aria-label={`Intensity ${slot.intensity} out of 5`}
                        >
                          {[1, 2, 3, 4, 5].map((level) => (
                            <span
                              key={level}
                              className={`h-2 w-4 rounded-sm ${
                                level <= slot.intensity ? "bg-accent" : "bg-border"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="text-right tabular-nums">
                        <span className="block text-xs font-medium text-muted">
                          Availability
                        </span>
                        <span className="text-sm font-semibold text-ink">
                          {slot.spotsLeft}/{slot.totalSpots} open
                        </span>
                      </div>
                    </div>

                    {/* Reserve CTA */}
                    <div className="md:col-span-2 md:text-right">
                      <a
                        href={buildBookingLink(slot)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-ink/25 bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:bg-accent hover:text-accentInk md:w-auto"
                      >
                        <span>Reserve</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
