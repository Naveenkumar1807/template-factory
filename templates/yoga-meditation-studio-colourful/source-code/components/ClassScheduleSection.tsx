"use client";

import React, { useMemo, useState } from "react";
import { Calendar, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, ClassSession } from "@/site.config";
import { accentStyles, buildWhatsAppUrl, formatInr } from "@/lib/theme";

const DISCIPLINES = [
  "All",
  "Ashtanga & Hatha",
  "Pranayama & Breath",
  "Dhyana & Nada",
  "Restorative & Yin",
] as const;

const DAYS = ["All", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

interface ClassScheduleSectionProps {
  onReserveClass: (label: string) => void;
}

export function ClassScheduleSection({ onReserveClass }: ClassScheduleSectionProps) {
  const [selectedDiscipline, setSelectedDiscipline] = useState<(typeof DISCIPLINES)[number]>("All");
  const [selectedDay, setSelectedDay] = useState<(typeof DAYS)[number]>("All");

  const filteredSessions = useMemo(() => {
    return siteConfig.scheduleSection.sessions.filter((session) => {
      const matchDiscipline =
        selectedDiscipline === "All" || session.discipline === selectedDiscipline;
      const matchDay =
        selectedDay === "All" || (session.days as readonly string[]).includes(selectedDay);
      return matchDiscipline && matchDay;
    });
  }, [selectedDiscipline, selectedDay]);

  const handleBookClick = (session: ClassSession) => {
    onReserveClass(`${session.time} — ${session.title} (${session.instructor})`);
  };

  return (
    <section id="schedule" className="border-b border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Filter & INR Passes Rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-magenta">
                  {siteConfig.scheduleSection.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                  {siteConfig.scheduleSection.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {siteConfig.scheduleSection.description}
                </p>
              </div>

              {/* Discipline Filter */}
              <div className="rounded-2xl border border-border bg-card p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Filter by Discipline
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DISCIPLINES.map((disc) => {
                    const active = selectedDiscipline === disc;
                    return (
                      <button
                        key={disc}
                        type="button"
                        onClick={() => setSelectedDiscipline(disc)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                          active
                            ? "bg-ink text-canvas"
                            : "border border-border bg-surface text-muted hover:text-ink"
                        }`}
                      >
                        {disc}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-muted">
                  Filter by Day
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {DAYS.map((day) => {
                    const active = selectedDay === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedDay(day)}
                        className={`rounded-lg px-2.5 py-1 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                          active
                            ? "bg-saffron text-white font-semibold"
                            : "border border-border bg-surface text-muted hover:text-ink"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Studio Passes in INR */}
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-peacock">
                  {siteConfig.scheduleSection.passTitle}
                </p>
                <div className="mt-3 space-y-3">
                  {siteConfig.scheduleSection.passes.map((pass) => {
                    const styles = accentStyles(pass.accent);
                    return (
                      <div
                        key={pass.id}
                        className={`rounded-xl border ${styles.border} ${styles.softBg} p-3.5`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-ink">{pass.name}</span>
                          <span className={`font-mono text-base font-bold ${styles.text}`}>
                            {formatInr(pass.priceInr)}
                          </span>
                        </div>
                        <p className="mt-0.5 font-mono text-[11px] text-muted">{pass.validity}</p>
                        <p className="mt-1 text-xs text-ink/80">{pass.note}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Timetable Ledger */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs text-muted">
                Showing {filteredSessions.length} of {siteConfig.scheduleSection.sessions.length} weekly batches
              </span>
              {(selectedDiscipline !== "All" || selectedDay !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDiscipline("All");
                    setSelectedDay("All");
                  }}
                  className="font-mono text-xs text-saffron underline underline-offset-4"
                >
                  Reset filters
                </button>
              )}
            </div>

            {filteredSessions.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-10 text-center">
                <p className="font-display text-xl text-ink">No batches match this filter.</p>
                <p className="mt-2 text-sm text-muted">
                  Try switching the day or discipline to view all Indiranagar courtyard sessions.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredSessions.map((session) => {
                  const styles = accentStyles(session.accent);
                  const waMessage = `Namaste Prana Vihara! I would like to reserve a mat for ${session.title} at ${session.time} with ${session.instructor}.`;
                  return (
                    <div
                      key={session.id}
                      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all hover:border-saffron/60 sm:p-6"
                    >
                      <span
                        className={`absolute bottom-0 left-0 top-0 w-1.5 ${styles.bg}`}
                        aria-hidden="true"
                      />
                      <div className="flex flex-col justify-between gap-4 pl-2 sm:flex-row sm:items-center">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-base font-bold text-ink">
                              {session.time}
                            </span>
                            <span className="font-mono text-xs text-muted">· {session.duration}</span>
                            <span
                              className={`rounded-md ${styles.softBg} px-2.5 py-0.5 font-mono text-[11px] font-medium ${styles.text}`}
                            >
                              {session.discipline}
                            </span>
                            <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">
                              {session.level}
                            </span>
                          </div>

                          <h3 className="font-display text-xl font-semibold text-ink">
                            {session.title}
                          </h3>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                            <span>
                              Acharya: <strong className="font-medium text-ink">{session.instructor}</strong>
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              {session.room}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono">
                              <Calendar className="h-3.5 w-3.5" />
                              {session.days.join(" · ")}
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-row items-center justify-between gap-3 border-t border-border pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                          <div className="text-left sm:text-right">
                            <span className="block font-mono text-sm font-semibold text-ink">
                              {formatInr(session.dropInInr)} drop-in
                            </span>
                            <span className={`font-mono text-[11px] ${styles.text}`}>
                              {session.spotsLeft} mats open
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <a
                              href="#visit"
                              onClick={() => handleBookClick(session)}
                              className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-saffron hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                            >
                              Reserve Mat
                            </a>
                            <a
                              href={buildWhatsAppUrl(waMessage)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Book ${session.title} on WhatsApp`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-peacock hover:text-peacock"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
