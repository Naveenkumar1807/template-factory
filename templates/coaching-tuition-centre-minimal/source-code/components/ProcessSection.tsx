"use client";

import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  const { processSection } = siteConfig;

  return (
    <section
      id="method"
      aria-labelledby="method-heading"
      className="bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              {processSection.eyebrow}
            </p>
            <h2
              id="method-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
            >
              {processSection.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {processSection.subtitle}
            </p>
          </div>
        </Reveal>

        {/* 4 Numbered Pedagogy Steps */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSection.steps.map((step, idx) => (
            <Reveal
              key={step.stepNumber}
              delayMs={idx * 70}
              className="flex flex-col justify-between rounded-3xl bg-surface p-7 ring-1 ring-rule/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-canvas font-serif text-base font-medium tabular-nums text-accent ring-1 ring-rule/70">
                  {step.stepNumber}
                </span>
                <h3 className="mt-6 font-serif text-xl font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Senior Faculty Roster */}
        <div className="mt-20 border-t border-rule/60 pt-14">
          <Reveal>
            <h3 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              {processSection.facultyHeading}
            </h3>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSection.members.map((member, idx) => (
              <Reveal
                key={member.id}
                delayMs={idx * 60}
                className="flex flex-col justify-between rounded-2xl bg-surface/70 p-6 ring-1 ring-rule/60 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-canvas font-serif text-base font-medium text-ink ring-1 ring-rule/70"
                    >
                      {member.initials}
                    </span>
                    <span className="text-xs font-medium text-muted">
                      {member.experience}
                    </span>
                  </div>

                  <h4 className="mt-5 font-serif text-xl font-medium text-ink">
                    {member.name}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {member.role}
                  </p>
                  <p className="mt-2 text-sm text-ink">{member.credentials}</p>
                </div>

                <p className="mt-4 border-t border-rule/60 pt-3 text-sm leading-relaxed text-muted">
                  {member.focus}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
