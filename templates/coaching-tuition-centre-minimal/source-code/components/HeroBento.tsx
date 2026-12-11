"use client";

import Image from "next/image";
import { ArrowRight, Calendar, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ScrollReveal } from "@/components/ScrollReveal";

export function HeroBento() {
  const { hero, contact } = siteConfig;

  return (
    <section
      aria-label="Academy Overview"
      className="border-b border-rule bg-canvas"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 border border-rule lg:grid-cols-12">
          {/* Left Main Typographic Cell */}
          <div className="flex flex-col justify-between border-b border-rule bg-canvas p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-12">
            <div>
              <div className="mb-8 flex items-center justify-between border-b border-rule pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {hero.folioCode}
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-accent sm:inline">
                  24-SEAT CAP
                </span>
              </div>

              <h1 className="font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
                {hero.headline}
                <span className="mt-1 block text-accent italic font-normal">
                  {hero.headlineAccent}
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {hero.subheadline}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2.5 bg-accent px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 border border-rule bg-surface px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Calendar className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  <span>{hero.secondaryCta.label}</span>
                </a>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-rule pt-6 text-xs text-muted sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-medium text-ink">{contact.addressLine1}</p>
                  <p>{contact.addressLine2} · {contact.landmark}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <a
                    href={contact.phoneHref}
                    className="font-mono font-medium text-ink hover:text-accent"
                  >
                    {contact.phoneDisplay}
                  </a>
                  <p>{contact.officeHours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Bento Visual & Academic Pulse Column */}
          <div className="flex flex-col lg:col-span-5">
            <ScrollReveal className="border-b border-rule bg-surface">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                <Image
                  src={hero.studioImage.src}
                  alt={hero.studioImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t border-rule px-5 py-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {hero.studioImage.caption}
                </span>
              </div>
            </ScrollReveal>

            <div className="grid flex-1 grid-cols-1 sm:grid-cols-2">
              <ScrollReveal
                delayMs={80}
                className="flex flex-col justify-between border-b border-rule bg-canvas p-5 sm:border-b-0 sm:border-r"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {hero.bentoNotice.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-highlight">
                      {hero.bentoNotice.label}
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif text-xl font-medium text-ink leading-snug">
                    {hero.bentoNotice.title}
                  </h2>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  {hero.bentoNotice.detail}
                </p>
              </ScrollReveal>

              <ScrollReveal
                delayMs={150}
                className="flex flex-col justify-between bg-surface p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {hero.bentoScholarship.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                      {hero.bentoScholarship.label}
                    </span>
                  </div>
                  <p className="mt-3 font-serif text-xl font-medium text-ink leading-snug">
                    {hero.bentoScholarship.date}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {hero.bentoScholarship.detail}
                  </p>
                </div>
                <a
                  href="#demo-booking"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>{hero.bentoScholarship.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
