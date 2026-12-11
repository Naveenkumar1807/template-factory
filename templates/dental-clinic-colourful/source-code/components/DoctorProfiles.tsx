"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CalendarPlus, Languages, Award, Clock } from "lucide-react";
import { DoctorProfile, siteConfig } from "@/site.config";
import {
  accentBadgeClasses,
  accentBarClasses,
  accentTextClasses,
} from "@/lib/theme";
import { RevealBlock } from "@/components/ScrollReveal";

interface DoctorProfilesProps {
  onSelectDoctor: (doctorName: string) => void;
}

export function DoctorProfiles({ onSelectDoctor }: DoctorProfilesProps) {
  const doctors = siteConfig.doctors.list;
  const [selectedId, setSelectedId] = useState<string>(doctors[0]?.id ?? "");

  const activeDoctor: DoctorProfile =
    doctors.find((d) => d.id === selectedId) ?? doctors[0];

  const handleBookDoctor = (name: string) => {
    onSelectDoctor(name);
    const el = document.getElementById("appointment");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="doctors"
      className="border-b border-border bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                Section {siteConfig.doctors.sectionIndex} · Clinical Team
              </span>
              <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
                {siteConfig.doctors.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {siteConfig.doctors.subheading}
            </p>
          </div>
        </RevealBlock>

        {/* Active Specialist Editorial Spotlight */}
        {activeDoctor && (
          <RevealBlock delayMs={80}>
            <div className="mt-10 grid grid-cols-1 overflow-hidden border border-border bg-card lg:grid-cols-12">
              <div className="relative flex flex-col justify-between border-b border-border bg-surface/60 p-6 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${accentBadgeClasses[activeDoctor.accent]}`}
                  >
                    Specialist Spotlight
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {activeDoctor.dciNumber}
                  </span>
                </div>

                <div className="relative mx-auto my-6 aspect-[4/4] w-full max-w-[280px] overflow-hidden border border-border bg-card">
                  <Image
                    src={activeDoctor.avatar}
                    alt={activeDoctor.avatarAlt}
                    fill
                    className="object-cover"
                    sizes="280px"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeDoctor.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="border border-border bg-card px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <p
                    className={`font-mono text-xs font-semibold uppercase tracking-wider ${accentTextClasses[activeDoctor.accent]}`}
                  >
                    {activeDoctor.role}
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
                    {activeDoctor.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs text-muted sm:text-sm">
                    {activeDoctor.qualification}
                  </p>

                  <p className="mt-6 text-sm leading-relaxed text-muted sm:text-base">
                    {activeDoctor.bio}
                  </p>

                  <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-border py-5 sm:grid-cols-3">
                    <div>
                      <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                        <Award className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                        Experience
                      </dt>
                      <dd className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                        {activeDoctor.experience}
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                        <Languages className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                        Languages
                      </dt>
                      <dd className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                        {activeDoctor.languages}
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                        <Clock className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                        Consultation
                      </dt>
                      <dd className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                        {activeDoctor.availability}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => handleBookDoctor(activeDoctor.name)}
                    className="inline-flex items-center gap-2 rounded-lg bg-teal px-5 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                  >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    Book with {activeDoctor.name}
                  </button>
                  <span className="font-mono text-xs text-muted">
                    Walk-ins &amp; scheduled consultations available
                  </span>
                </div>
              </div>
            </div>
          </RevealBlock>
        )}

        {/* Specialist Selector Roster */}
        <div
          role="tablist"
          aria-label="Choose a doctor profile"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {doctors.map((doctor) => {
            const isSelected = doctor.id === activeDoctor?.id;
            return (
              <button
                key={doctor.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setSelectedId(doctor.id)}
                className={`group relative flex flex-col justify-between border p-5 text-left transition-all ${
                  isSelected
                    ? "border-ink bg-card shadow-sm"
                    : "border-border bg-card/70 hover:border-teal/50 hover:bg-card"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 ${
                    isSelected ? accentBarClasses[doctor.accent] : "bg-transparent"
                  }`}
                />
                <div>
                  <span className="font-mono text-[11px] text-muted">
                    {doctor.dciNumber}
                  </span>
                  <h4 className="mt-1.5 font-display text-lg text-ink">
                    {doctor.name}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-muted">
                    {doctor.role}
                  </p>
                </div>
                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-teal">
                  {isSelected ? "Viewing Profile" : "Inspect Profile →"}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
