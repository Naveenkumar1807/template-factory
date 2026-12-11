"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, BookOpen, Globe2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { accentStyles } from "@/lib/theme";

interface InstructorLineageProps {
  onSelectInstructor: (label: string) => void;
}

export function InstructorLineage({ onSelectInstructor }: InstructorLineageProps) {
  const instructors = siteConfig.instructorsSection.instructors;
  const [activeId, setActiveId] = useState(instructors[0].id);

  const active = instructors.find((i) => i.id === activeId) ?? instructors[0];
  const styles = accentStyles(active.accent);

  return (
    <section id="acharyas" className="border-b border-border bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-peacock">
            {siteConfig.instructorsSection.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {siteConfig.instructorsSection.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {siteConfig.instructorsSection.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Active Acharya Dossier */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className={`h-2 w-full ${styles.bg}`} aria-hidden="true" />
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 bg-surface p-5 flex items-center justify-center">
                  <Image
                    src={active.portrait}
                    alt={active.portraitAlt}
                    width={220}
                    height={280}
                    className="h-64 w-full max-w-[220px] rounded-2xl object-contain sm:h-72"
                  />
                </div>
                <div className="p-6 sm:col-span-7 flex flex-col justify-between">
                  <div>
                    <span className={`font-mono text-xs font-semibold ${styles.text}`}>
                      {active.honorific}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
                      {active.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-muted">{active.role}</p>

                    <div className="mt-4 space-y-2 border-y border-border py-3 text-xs">
                      <p className="flex items-center gap-2 text-ink">
                        <Award className={`h-4 w-4 shrink-0 ${styles.text}`} />
                        <span>{active.lineage}</span>
                      </p>
                      <p className="flex items-center gap-2 text-muted">
                        <BookOpen className="h-4 w-4 shrink-0" />
                        <span>
                          {active.experienceYears} years · {active.teachingHours} taught
                        </span>
                      </p>
                      <p className="flex items-center gap-2 text-muted">
                        <Globe2 className="h-4 w-4 shrink-0" />
                        <span>{active.languages.join(", ")}</span>
                      </p>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted">{active.bio}</p>
                    <blockquote className={`mt-4 border-l-2 ${styles.border} pl-3 font-display text-sm italic text-ink`}>
                      &ldquo;{active.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-5">
                    <a
                      href="#visit"
                      onClick={() => onSelectInstructor(`Session with ${active.name}`)}
                      className={`inline-flex items-center gap-2 rounded-full ${styles.bg} px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5`}
                    >
                      Book with {active.name.split(" ")[0]}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Acharya Selector Stack */}
          <div className="space-y-4 lg:col-span-6">
            {instructors.map((inst, index) => {
              const itemStyles = accentStyles(inst.accent);
              const isSelected = inst.id === active.id;
              return (
                <button
                  key={inst.id}
                  type="button"
                  onClick={() => setActiveId(inst.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                    isSelected
                      ? `${itemStyles.border} ${itemStyles.softBg} shadow-sm`
                      : "border-border bg-card hover:border-saffron/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold ${
                          isSelected ? `${itemStyles.bg} text-white` : "bg-surface text-muted"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <div>
                        <h4 className="font-display text-xl font-semibold text-ink">
                          {inst.name}
                        </h4>
                        <p className={`text-xs font-medium ${itemStyles.text}`}>
                          {inst.honorific}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-muted">{inst.lineage}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {inst.specialties.map((spec) => (
                            <span
                              key={spec}
                              className="rounded-md border border-border bg-canvas px-2 py-0.5 text-[11px] text-muted"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted">
                      {inst.experienceYears} yrs
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
