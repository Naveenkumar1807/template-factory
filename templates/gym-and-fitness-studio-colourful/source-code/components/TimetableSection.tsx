"use client";

import React, { useState } from "react";
import { ArrowUpRight, MapPin, User } from "lucide-react";
import { siteConfig, type ClassSlot } from "@/site.config";
import { ACCENT_STYLES } from "@/lib/theme";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface TimetableSectionProps {
  selectedDiscipline: string;
  onSelectDiscipline: (disciplineId: string) => void;
}

export function TimetableSection({
  selectedDiscipline,
  onSelectDiscipline,
}: TimetableSectionProps) {
  const { timetable, disciplines } = siteConfig;
  const [selectedDay, setSelectedDay] = useState<(typeof timetable.days)[number]>("MON");

  const disciplineLookup = Object.fromEntries(
    disciplines.items.map((item) => [item.id, item])
  );

  const filteredSlots = timetable.slots.filter((slot) => {
    const matchesDay = slot.day === selectedDay;
    const matchesDiscipline =
      selectedDiscipline === "ALL" || slot.disciplineId === selectedDiscipline;
    return matchesDay && matchesDiscipline;
  });

  const buildBookingLink = (slot: ClassSlot) => {
    return buildWhatsAppUrl(
      `Hi PaceLab Athletic! I'd like to reserve a bay for ${slot.title} (${slot.day} at ${slot.time} with ${slot.coach}).`
    );
  };

  return (
    <section id="timetable" className="border-b border-border bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-vermilion">
              {timetable.sectionIndex} / LIVE FLOOR SCHEDULE
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl">
              {timetable.heading}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted lg:col-span-5">
            {timetable.subheading}
          </p>
        </div>

        {/* Day Tabs + Discipline Filter */}
        <div className="flex flex-col gap-4 border-y border-border py-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Select day of the week"
            className="flex flex-wrap gap-1.5"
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
                  className={`px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion ${
                    active
                      ? "bg-ink text-canvas"
                      : "border border-border bg-card text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" aria-label="Filter by discipline">
            <button
              type="button"
              aria-pressed={selectedDiscipline === "ALL"}
              onClick={() => onSelectDiscipline("ALL")}
              className={`px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
                selectedDiscipline === "ALL"
                  ? "bg-vermilion text-white"
                  : "border border-border bg-surface text-muted hover:text-ink"
              }`}
            >
              All Systems
            </button>
            {disciplines.items.map((disc) => {
              const active = selectedDiscipline === disc.id;
              const style = ACCENT_STYLES[disc.accent];
              return (
                <button
                  key={disc.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectDiscipline(disc.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? `${style.bg} ${style.textOnBg}`
                      : "border border-border bg-card text-muted hover:text-ink"
                  }`}
                >
                  <span className={`h-2 w-2 ${active ? "bg-current" : style.bg}`} />
                  <span>{disc.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Timetable Ledger Rows */}
        <div className="mt-6 divide-y divide-border border border-border bg-card">
          {filteredSlots.length === 0 ? (
            <div className="p-8 text-center">
              <p className="font-display text-lg font-bold uppercase text-ink">
                No sessions match this filter on {selectedDay}.
              </p>
              <button
                type="button"
                onClick={() => onSelectDiscipline("ALL")}
                className="mt-3 bg-vermilion px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white"
              >
                Show All {selectedDay} Sessions
              </button>
            </div>
          ) : (
            filteredSlots.map((slot) => {
              const disc = disciplineLookup[slot.disciplineId];
              const accent = ACCENT_STYLES[disc?.accent ?? "vermilion"];

              return (
                <div
                  key={slot.id}
                  className="grid grid-cols-1 gap-4 p-5 transition-colors hover:bg-surface/70 md:grid-cols-12 md:items-center md:gap-6"
                >
                  {/* Time & Discipline Tag */}
                  <div className="flex items-center justify-between gap-3 md:col-span-3 md:block">
                    <span className="font-mono text-lg font-bold text-ink">
                      {slot.time}
                    </span>
                    <div className="mt-1 flex items-center gap-2">
                      <span
                        className={`inline-block px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${accent.bg} ${accent.textOnBg}`}
                      >
                        {disc?.name ?? slot.disciplineId}
                      </span>
                    </div>
                  </div>

                  {/* Title & Coach / Zone */}
                  <div className="md:col-span-4">
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-ink">
                      {slot.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-4 font-mono text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5" />
                        {slot.coach}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {slot.zone}
                      </span>
                    </div>
                  </div>

                  {/* Intensity Meter & Spots */}
                  <div className="flex items-center justify-between gap-4 md:col-span-3">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                        Intensity
                      </span>
                      <div
                        className="mt-1 flex items-center gap-1"
                        aria-label={`Intensity ${slot.intensity} out of 5`}
                      >
                        {[1, 2, 3, 4, 5].map((level) => (
                          <span
                            key={level}
                            className={`h-2.5 w-4 ${
                              level <= slot.intensity ? accent.bg : "bg-border"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                        Availability
                      </span>
                      <span className="font-mono text-xs font-bold text-ink">
                        {slot.spotsLeft}/{slot.totalSpots} bays open
                      </span>
                    </div>
                  </div>

                  {/* Book CTA */}
                  <div className="md:col-span-2 md:text-right">
                    <a
                      href={buildBookingLink(slot)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 border border-ink bg-canvas px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-canvas md:w-auto"
                    >
                      <span>Reserve</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
