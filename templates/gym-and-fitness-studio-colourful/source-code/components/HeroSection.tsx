"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Radio } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ACCENT_STYLES } from "@/lib/theme";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 640));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const { hero } = siteConfig;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-canvas"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Asymmetric 7/5 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-border">
          {/* Left 7 columns: Kinetic Typography & Live Floor Index */}
          <div className="flex flex-col justify-between py-10 sm:py-14 lg:col-span-7 lg:py-16 lg:pr-10">
            <div>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
                  {hero.indexLabel}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-vermilion">
                  <Radio className="h-3.5 w-3.5" />
                  {siteConfig.brand.openStatusText}
                </span>
              </div>

              <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-ink sm:text-6xl xl:text-7xl">
                <span className="block">{hero.headlineLine1}</span>
                <span className="block">{hero.headlineLine2}</span>
                <span className="mt-1 inline-block bg-volt px-3 py-0.5 text-voltInk">
                  {hero.headlineAccent}
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {hero.subcopy}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-vermilion px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  <span>{hero.primaryCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#timetable"
                  className="inline-flex items-center justify-center gap-2 border border-ink bg-card px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
                >
                  <span>{hero.secondaryCtaLabel}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Bottom Swiss Strip: Next Session Live Telemetry */}
            <div className="mt-12 grid grid-cols-1 border border-border bg-surface sm:grid-cols-12">
              <div className="border-b border-border bg-cobalt px-4 py-3 text-white sm:col-span-4 sm:border-b-0 sm:border-r">
                <span className="block font-mono text-[10px] uppercase tracking-widest opacity-85">
                  {hero.telemetryCard.label}
                </span>
                <span className="mt-1 block font-mono text-lg font-bold">
                  {hero.telemetryCard.time}
                </span>
              </div>
              <div className="flex flex-col justify-center px-4 py-3 sm:col-span-5 sm:border-r sm:border-border">
                <span className="font-display text-base font-bold uppercase text-ink">
                  {hero.telemetryCard.className}
                </span>
                <span className="font-mono text-xs text-muted">
                  {hero.telemetryCard.coach}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-border px-4 py-3 sm:col-span-3 sm:border-t-0">
                <span className="font-mono text-xs font-bold text-vermilion">
                  {hero.telemetryCard.spotsText}
                </span>
              </div>
            </div>
          </div>

          {/* Right 5 columns: Parallax Layered Studio Composition */}
          <div className="relative py-8 lg:col-span-5 lg:py-12 lg:pl-10">
            <div className="relative">
              {/* Parallax colour block behind image */}
              <div
                aria-hidden="true"
                className="absolute -right-2 -top-2 h-full w-full bg-vermilion transition-transform duration-75"
                style={{
                  transform: `translate3d(0, ${Math.round(scrollY * 0.06)}px, 0)`,
                }}
              />
              <div
                className="relative aspect-[3/4] w-full overflow-hidden border border-ink bg-surface transition-transform duration-75"
                style={{
                  transform: `translate3d(0, ${Math.round(scrollY * -0.04)}px, 0)`,
                }}
              >
                <Image
                  src={hero.heroImage}
                  alt={hero.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              {/* Sharp corner Swiss tag */}
              <div
                className="relative z-10 -mt-7 ml-4 inline-flex items-center gap-3 border border-ink bg-card px-4 py-2.5 shadow-sm transition-transform duration-75"
                style={{
                  transform: `translate3d(0, ${Math.round(scrollY * -0.08)}px, 0)`,
                }}
              >
                <span className="h-2.5 w-2.5 bg-volt ring-1 ring-ink" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  EST. {siteConfig.brand.foundedYear} · 14 ATHLETES MAX / SESSION
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-Colour Discipline Ribbon */}
      <div className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
          {hero.disciplineStrips.map((strip, idx) => {
            const style = ACCENT_STYLES[strip.accent];
            return (
              <a
                key={strip.label}
                href="#disciplines"
                className="group flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-surface sm:px-6"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`h-3 w-3 shrink-0 ${style.bg}`} />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    {strip.label}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted group-hover:text-ink">
                  0{idx + 1}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
