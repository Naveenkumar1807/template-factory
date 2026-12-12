"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, Clock } from "lucide-react";
import { siteConfig, TreatmentItem } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface TreatmentDirectoryProps {
  onSelectTreatment: (treatmentTitle: string) => void;
}

export function TreatmentDirectory({
  onSelectTreatment,
}: TreatmentDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredItems: TreatmentItem[] =
    activeCategory === "All"
      ? siteConfig.treatments.items
      : siteConfig.treatments.items.filter(
          (item) => item.category === activeCategory
        );

  const handleBookTreatment = (title: string) => {
    onSelectTreatment(title);
    const el = document.getElementById("appointment");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="treatments"
      className="bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.treatments.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {siteConfig.treatments.subheading}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter treatments by specialty"
              className="flex flex-wrap gap-2"
            >
              {siteConfig.treatments.categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-accent text-accent-ink shadow-sm"
                        : "bg-surface text-muted hover:text-ink"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Horizontal slider on mobile, editorial grid on tablet/desktop */}
        <div className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={Math.min(idx * 60, 240)}
              className="w-[84vw] shrink-0 snap-start sm:w-[68vw] md:w-auto"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 84vw, (max-width: 1024px) 48vw, 32vw"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl leading-snug text-ink">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-base leading-relaxed text-muted">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-muted">
                      {item.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-border/70 pt-5">
                    <div>
                      <span className="block text-xs font-medium text-muted">
                        Transparent Fee
                      </span>
                      <span className="text-lg font-bold text-ink">
                        {item.startingFee}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookTreatment(item.title)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors group-hover:bg-accent group-hover:text-accent-ink"
                    >
                      Book Visit
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-3 text-center text-sm text-muted md:hidden">
          Swipe horizontally to explore all treatments
        </p>
      </div>
    </section>
  );
}
