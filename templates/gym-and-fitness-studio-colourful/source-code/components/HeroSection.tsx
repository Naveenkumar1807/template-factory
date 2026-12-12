"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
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
        setScrollY(Math.min(window.scrollY, 700));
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
      className="relative flex min-h-[78vh] w-full items-end overflow-hidden border-b border-border bg-[#0D0F14] sm:min-h-[84vh]"
    >
      {/* Full-Width Atmospheric Parallax Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${Math.round(scrollY * 0.16)}px, 0) scale(1.06)`,
        }}
      >
        <Image
          src={hero.heroImage}
          alt={hero.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Atmospheric Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D0F14]/95 via-[#0D0F14]/65 to-[#0D0F14]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0D0F14]/85 via-[#0D0F14]/40 to-transparent"
      />

      {/* Asymmetric Swiss Typography Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#FAF8F4] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
              <span className="block">{hero.headlineLine1}</span>
              <span className="block">{hero.headlineLine2}</span>
              <span className="mt-1 inline-block text-accent">
                {hero.headlineAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E5E2DC] sm:text-lg">
              {hero.subcopy}
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-7 py-4 text-base font-semibold text-accentInk transition-all duration-200 hover:-translate-y-0.5 hover:bg-accentHover focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F4]"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#timetable"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FAF8F4]/35 bg-[#0D0F14]/55 px-7 py-4 text-base font-semibold text-[#FAF8F4] backdrop-blur-sm transition-colors hover:border-[#FAF8F4] hover:bg-[#0D0F14]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
