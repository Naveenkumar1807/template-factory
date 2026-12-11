import React from "react";
import Image from "next/image";
import { ArrowUpRight, Award, Languages } from "lucide-react";
import { siteConfig, type TrainerProfile } from "@/site.config";
import { ACCENT_STYLES } from "@/lib/theme";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function coachWhatsAppUrl(coach: TrainerProfile) {
  return buildWhatsAppUrl(
    `Hi PaceLab Athletic! I'd like to book an intro assessment or class with Coach ${coach.name}.`
  );
}

export function TrainersSection() {
  const { coaches } = siteConfig;
  const featuredCoach = coaches.roster.find((c) => c.featured) ?? coaches.roster[0];
  const otherCoaches = coaches.roster.filter((c) => c.id !== featuredCoach.id);
  const featuredAccent = ACCENT_STYLES[featuredCoach.accent];

  return (
    <section id="coaches" className="border-b border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-violet">
              {coaches.sectionIndex} / COACHING ROSTER
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl">
              {coaches.heading}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted lg:col-span-5">
            {coaches.subheading}
          </p>
        </div>

        {/* Featured Head Coach Horizontal Asymmetric Spotlight */}
        <article className="mt-12 grid grid-cols-1 border border-ink bg-card lg:grid-cols-12">
          <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-ink bg-surface sm:aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[440px] lg:border-b-0 lg:border-r">
            <Image
              src={featuredCoach.image}
              alt={featuredCoach.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-top"
            />
            <div
              className={`absolute left-4 top-4 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${featuredAccent.bg} ${featuredAccent.textOnBg}`}
            >
              HEAD COACH · {featuredCoach.experienceYears} YRS EXP
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-vermilion">
                  {featuredCoach.specialtyTag}
                </span>
                <span className="font-mono text-xs font-bold text-ink">
                  {featuredCoach.signatureStatLabel}: {featuredCoach.signatureStatValue}
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
                {featuredCoach.name}
              </h3>
              <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-muted">
                {featuredCoach.role}
              </p>

              <p className="mt-5 text-base leading-relaxed text-muted">
                {featuredCoach.bio}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-border bg-surface p-4">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                    <Award className="h-3.5 w-3.5 text-vermilion" />
                    Credentials
                  </span>
                  <ul className="mt-2 space-y-1 font-mono text-xs text-muted">
                    {featuredCoach.certifications.map((cert) => (
                      <li key={cert}>• {cert}</li>
                    ))}
                  </ul>
                </div>

                <div className="border border-border bg-surface p-4">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                    <Languages className="h-3.5 w-3.5 text-cobalt" />
                    Languages
                  </span>
                  <p className="mt-2 font-mono text-xs text-muted">
                    {featuredCoach.languages.join(" · ")}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <span className="font-mono text-xs text-muted">
                1-on-1 & group coaching slots available
              </span>
              <a
                href={coachWhatsAppUrl(featuredCoach)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-canvas transition-colors hover:bg-vermilion hover:text-white"
              >
                <span>Train with {featuredCoach.name.split(" ")[0]}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </article>

        {/* Secondary Specialist Coaches: Asymmetric 2-Column Stagger */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {otherCoaches.map((coach, idx) => {
            const accent = ACCENT_STYLES[coach.accent];
            return (
              <article
                key={coach.id}
                className={`flex flex-col border border-border bg-card transition-colors hover:border-ink ${
                  idx === 1 ? "md:mt-6" : ""
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <div className="relative aspect-[3/4] overflow-hidden border-b border-border bg-surface sm:col-span-5 sm:border-b-0 sm:border-r">
                    <Image
                      src={coach.image}
                      alt={coach.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 24vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-7">
                    <div>
                      <span
                        className={`inline-block px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${accent.bg} ${accent.textOnBg}`}
                      >
                        {coach.experienceYears} YRS · {coach.signatureStatValue}
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                        {coach.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs font-bold text-muted">
                        {coach.role}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {coach.bio}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-border pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {coach.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-ink"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="font-mono text-[11px] text-muted">
                          {coach.languages.join(" · ")}
                        </span>
                        <a
                          href={coachWhatsAppUrl(coach)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:text-vermilion"
                        >
                          <span>Book</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
