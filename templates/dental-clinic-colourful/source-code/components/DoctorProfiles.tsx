"use client";

import React from "react";
import { Award, CalendarPlus, Clock, Languages } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface DoctorProfilesProps {
  onSelectDoctor: (doctorName: string) => void;
}

export function DoctorProfiles({ onSelectDoctor }: DoctorProfilesProps) {
  const handleBookDoctor = (name: string) => {
    onSelectDoctor(name);
    const el = document.getElementById("appointment");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="doctors" className="bg-canvas py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.doctors.heading}
              </h2>
            </div>
            <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.doctors.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {siteConfig.doctors.list.map((doctor, idx) => (
            <Reveal key={doctor.id} delayMs={idx * 70}>
              <article className="flex h-full flex-col justify-between rounded-3xl bg-card p-7 shadow-sm ring-1 ring-border/70 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-9">
                <div>
                  {/* Typographic Initials Emblem + Registration */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-soft font-display text-2xl tracking-tight text-accent ring-1 ring-accent/25"
                      >
                        {doctor.initials}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-accent">
                          {doctor.role}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl text-ink sm:text-3xl">
                          {doctor.name}
                        </h3>
                      </div>
                    </div>

                    <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">
                      {doctor.dciNumber}
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-medium text-ink">
                    {doctor.qualification}
                  </p>

                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {doctor.bio}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {doctor.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full bg-surface px-3.5 py-1 text-xs font-medium text-ink"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-border/70 pt-6">
                  <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
                        <Award
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        Experience
                      </dt>
                      <dd className="mt-1 font-medium text-ink">
                        {doctor.experience}
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
                        <Languages
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        Languages
                      </dt>
                      <dd className="mt-1 font-medium text-ink">
                        {doctor.languages}
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs font-medium text-muted">
                        <Clock
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        Clinic Hours
                      </dt>
                      <dd className="mt-1 font-medium text-ink">
                        {doctor.availability}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => handleBookDoctor(doctor.name)}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                    >
                      <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                      Book with {doctor.name}
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
