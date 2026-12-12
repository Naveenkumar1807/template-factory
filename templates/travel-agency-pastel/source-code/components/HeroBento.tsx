"use client";

import React from "react";
import { ArrowRight, Calendar, MapPin, Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";
import { formatInr, getPastelToneClasses } from "@/lib/format";

interface HeroBentoProps {
  onSelectPackage: (packageId: string) => void;
}

export function HeroBento({ onSelectPackage }: HeroBentoProps) {
  const { hero, brand } = siteConfig;

  return (
    <section aria-labelledby="hero-heading" className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-10 lg:px-8">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Primary Typographic Bento Tile (7 cols) */}
        <div className="bento-card flex flex-col justify-between bg-card p-6 sm:p-10 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 font-mono text-[11px] uppercase tracking-widest text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {brand.coordinatesLabel}
              </span>
              <span>{hero.kicker}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-7 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
            >
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* Quick Jump Route Shelf inside Hero Bento */}
          <div className="mt-10 border-t border-border pt-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Jump to a Signature Circuit
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {siteConfig.packages.map((pkg) => (
                <a
                  key={pkg.id}
                  href="#packages"
                  onClick={() => onSelectPackage(pkg.id)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-border bg-bg px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="font-mono text-[10px] text-muted">{pkg.days}D</span>
                  <span>{pkg.name.split(" ")[0]}</span>
                  <span className="font-mono text-[11px] text-accent">
                    {formatInr(pkg.pricePerPersonInr)}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Asymmetric Bento Stack (5 cols) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
          {/* Illustrated Postcard Tile */}
          <div className="bento-card relative overflow-hidden bg-pastel-sky p-4 sm:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/70">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={hero.heroArt.image}
                alt={hero.heroArt.alt}
                className="h-52 w-full object-cover sm:h-56"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 px-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-pastel-sky-ink">
                {hero.heroArt.caption}
              </span>
              <Sparkles className="h-4 w-4 text-pastel-sky-ink" aria-hidden="true" />
            </div>
          </div>

          {/* Featured Next Departure Tile */}
          <a
            href={hero.featuredDeparture.href}
            onClick={() => onSelectPackage("spiti-postcard")}
            className="bento-card group flex flex-col justify-between bg-pastel-butter p-5 sm:col-span-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-pastel-butter-ink">
                {hero.featuredDeparture.tag}
              </span>
              <Calendar className="h-4 w-4 text-pastel-butter-ink" aria-hidden="true" />
            </div>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-semibold text-pastel-butter-ink">
                  {hero.featuredDeparture.title}
                </h2>
                <p className="mt-1 text-xs text-pastel-butter-ink/80">
                  {hero.featuredDeparture.dates}
                </p>
              </div>
              <div className="text-right">
                <span className="block font-mono text-[10px] uppercase text-pastel-butter-ink/75">
                  Per Person
                </span>
                <span className="font-mono text-lg font-semibold text-pastel-butter-ink">
                  {formatInr(hero.featuredDeparture.priceInr)}
                </span>
              </div>
            </div>
          </a>

          {/* 3 Compact Mood Tiles */}
          <div className="grid grid-cols-3 gap-3 sm:col-span-2">
            {hero.moodTiles.map((tile) => {
              const toneCls = getPastelToneClasses(tile.tone);
              return (
                <div
                  key={tile.label}
                  className={`bento-card flex flex-col justify-between p-3.5 ${toneCls.surface}`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-80">
                    {tile.label}
                  </span>
                  <span className="mt-2 font-display text-sm font-semibold leading-snug sm:text-base">
                    {tile.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
