"use client";

import { siteConfig } from "@/site.config";
import { ScrollReveal } from "@/components/ScrollReveal";

export function FacultyMethod() {
  const { facultySection } = siteConfig;

  return (
    <section
      id="faculty"
      aria-labelledby="faculty-heading"
      className="border-b border-rule bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {facultySection.index}
            </p>
            <h2
              id="faculty-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              {facultySection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {facultySection.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 3-Step Pedagogical Rhythm */}
        <ScrollReveal delayMs={60}>
          <div className="mt-10 grid grid-cols-1 border border-rule bg-canvas md:grid-cols-3">
            {facultySection.pedagogySteps.map((step, idx) => (
              <div
                key={step.index}
                className={`p-6 sm:p-8 ${
                  idx < facultySection.pedagogySteps.length - 1
                    ? "border-b border-rule md:border-b-0 md:border-r"
                    : ""
                }`}
              >
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-accent">
                  STEP {step.index}
                </span>
                <h3 className="mt-3 font-serif text-xl font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Senior Faculty Directory */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facultySection.members.map((member, idx) => (
            <ScrollReveal
              key={member.id}
              delayMs={idx * 60}
              className="flex flex-col justify-between border border-rule bg-canvas p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-rule pb-4">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center border border-ink bg-surface font-serif text-base font-medium text-ink"
                  >
                    {member.initials}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {member.experience}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-medium text-ink">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-accent">
                  {member.role}
                </p>
                <p className="mt-2 text-xs font-medium text-ink">
                  {member.credentials}
                </p>
              </div>

              <p className="mt-4 border-t border-rule pt-3 text-xs leading-relaxed text-muted">
                {member.focus}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
