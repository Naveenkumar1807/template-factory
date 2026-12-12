"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, BookOpen, Globe2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface InstructorLineageProps {
  onSelectInstructor: (label: string) => void;
}

export function InstructorLineage({ onSelectInstructor }: InstructorLineageProps) {
  const instructors = siteConfig.instructorsSection.instructors;
  const [activeId, setActiveId] = useState(instructors[0].id);

  const active = instructors.find((i) => i.id === activeId) ?? instructors[0];

  return (
    <section id="acharyas" className="border-b border-border bg-canvas py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-saffron">
            {siteConfig.instructorsSection.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {siteConfig.instructorsSection.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            {siteConfig.instructorsSection.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Active Acharya Editorial Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl bg-card shadow-sm lg:sticky lg:top-28">
              <div className="relative h-56 w-full bg-surface sm:h-64">
                <Image
                  src={active.sanctuaryImage}
                  alt={active.sanctuaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#120E1F]/80 via-[#120E1F]/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-saffron font-display text-xl font-semibold text-on-saffron shadow-lg">
                      {active.initials}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#FAF4EC]">
                        {active.name}
                      </h3>
                      <p className="text-sm text-[#EBE3F5]">{active.honorific}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-7 sm:p-8">
                <p className="text-sm font-semibold text-saffron">{active.role}</p>

                <div className="mt-4 space-y-2.5 border-y border-border py-4 text-sm">
                  <p className="flex items-center gap-2.5 text-ink">
                    <Award className="h-4 w-4 shrink-0 text-saffron" />
                    <span>{active.lineage}</span>
                  </p>
                  <p className="flex items-center gap-2.5 text-muted">
                    <BookOpen className="h-4 w-4 shrink-0 text-saffron" />
                    <span className="tabular-nums">
                      {active.experienceYears} years experience · {active.teachingHours} taught
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5 text-muted">
                    <Globe2 className="h-4 w-4 shrink-0 text-saffron" />
                    <span>{active.languages.join(", ")}</span>
                  </p>
                </div>

                <p className="mt-5 text-base leading-relaxed text-muted">{active.bio}</p>

                <blockquote className="mt-5 border-l-2 border-saffron pl-4 font-display text-base italic text-ink">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <div className="mt-6">
                  <a
                    href="#visit"
                    onClick={() => onSelectInstructor(`Session with ${active.name}`)}
                    className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-xs font-semibold text-on-saffron transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                  >
                    Book with {active.name.split(" ")[0]}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Acharya Selector Stack */}
          <div className="space-y-4 lg:col-span-6">
            {instructors.map((inst) => {
              const isSelected = inst.id === active.id;
              return (
                <button
                  key={inst.id}
                  type="button"
                  onClick={() => setActiveId(inst.id)}
                  className={`w-full rounded-3xl border p-6 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                    isSelected
                      ? "border-saffron/60 bg-surface shadow-sm"
                      : "border-border bg-card hover:border-saffron/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-base font-semibold transition-colors ${
                          isSelected
                            ? "bg-saffron text-on-saffron"
                            : "bg-surface text-ink"
                        }`}
                      >
                        {inst.initials}
                      </span>
                      <div>
                        <h4 className="font-display text-xl font-semibold text-ink">
                          {inst.name}
                        </h4>
                        <p className="text-sm font-medium text-saffron">{inst.honorific}</p>
                        <p className="mt-1 text-sm text-muted">{inst.lineage}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {inst.specialties.map((spec) => (
                            <span
                              key={spec}
                              className="rounded-full bg-canvas px-3 py-1 text-xs font-medium text-muted"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-muted">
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
