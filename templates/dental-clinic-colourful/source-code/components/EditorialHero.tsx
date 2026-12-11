import React from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, PhoneCall } from "lucide-react";
import { siteConfig } from "@/site.config";
import { accentBarClasses } from "@/lib/theme";
import { RevealBlock } from "@/components/ScrollReveal";

export function EditorialHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-canvas">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pb-14">
        {/* Editorial Magazine Issue Rule */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span>{siteConfig.hero.kicker}</span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-teal" />
            <span className="inline-block h-2 w-2 rounded-full bg-coral" />
            <span className="inline-block h-2 w-2 rounded-full bg-amber" />
            <span className="inline-block h-2 w-2 rounded-full bg-cobalt" />
            <span className="ml-1">{siteConfig.brand.registrationNote}</span>
          </span>
        </div>

        {/* Asymmetric Editorial Cover Spread */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <RevealBlock>
              <h1 className="font-display text-4xl leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.65rem]">
                {siteConfig.hero.headlineStart}{" "}
                <em className="not-italic text-teal underline decoration-coral/60 decoration-[3px] underline-offset-[8px]">
                  {siteConfig.hero.headlineAccent}
                </em>{" "}
                {siteConfig.hero.headlineEnd}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {siteConfig.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#appointment"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-coral px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:opacity-95"
                >
                  {siteConfig.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#treatments"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
                >
                  {siteConfig.hero.secondaryCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={siteConfig.clinic.phoneHref}
                  className="inline-flex items-center gap-2 px-2 py-2 font-mono text-xs font-medium text-muted transition-colors hover:text-ink"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  {siteConfig.clinic.phoneDisplay}
                </a>
              </div>
            </RevealBlock>
          </div>

          <div className="lg:col-span-6">
            <RevealBlock delayMs={120}>
              <div className="relative">
                {/* Jaipur ceramic colour tabs */}
                <div
                  aria-hidden="true"
                  className="mb-2 grid grid-cols-4 gap-1.5"
                >
                  <div className="h-1.5 rounded-sm bg-teal" />
                  <div className="h-1.5 rounded-sm bg-coral" />
                  <div className="h-1.5 rounded-sm bg-amber" />
                  <div className="h-1.5 rounded-sm bg-cobalt" />
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden border border-border bg-surface">
                  <Image
                    src={siteConfig.hero.image}
                    alt={siteConfig.hero.imageAlt}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                <div className="border border-t-0 border-border bg-card px-4 py-3.5 sm:flex sm:items-center sm:justify-between sm:gap-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                    {siteConfig.hero.captionTag}
                  </span>
                  <p className="mt-1 text-xs leading-snug text-muted sm:mt-0 sm:text-right">
                    {siteConfig.hero.captionText}
                  </p>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <RevealBlock delayMs={200}>
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.hero.tickerItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 bg-card px-4 py-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-sm ${accentBarClasses[item.accent]}`}
                  />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {item.label}
                  </span>
                </div>
                <span className="text-xs font-semibold text-ink sm:text-sm">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
