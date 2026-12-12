"use client";

import React from "react";
import { siteConfig } from "@/site.config";
import { getPastelToneClasses } from "@/lib/format";

export function TravelStylesStrip() {
  const { approachSection } = siteConfig;

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {approachSection.kicker}
        </p>
        <h2
          id="approach-heading"
          className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          {approachSection.title}
        </h2>
        <p className="mt-2.5 text-base text-muted">{approachSection.subtitle}</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {approachSection.tiles.map((tile) => {
          const toneCls = getPastelToneClasses(tile.tone);
          const isWide = tile.span === "wide";
          return (
            <div
              key={tile.id}
              className={`bento-card flex flex-col justify-between p-6 ${toneCls.surface} ${
                isWide ? "md:col-span-2" : ""
              }`}
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest opacity-75">
                  {tile.code}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold sm:text-2xl">
                  {tile.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed opacity-90">{tile.subtitle}</p>
              </div>
              <p className="mt-5 border-t border-current/15 pt-3 text-xs opacity-80">
                {tile.detail}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
